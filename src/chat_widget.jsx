// Lead-capture chat widget — conducts a natural conversation to collect
// lead information, then submits it for analysis.
//
// ============================================================
// INTEGRATION SURFACE (set these BEFORE the widget mounts, or at any time)
// ============================================================
//
// 1) CONVERSATION ENGINE — which LLM / agent answers the user
//
//    window.cegaitChat = {
//      // Required: given {messages, systemPrompt}, return assistant text.
//      // messages is an array of {role: 'user'|'assistant', content: string}.
//      // You can plug in: your own agent API, OpenAI, Anthropic, a webhook, etc.
//      async complete({ messages, systemPrompt }) {
//        const res = await fetch('https://seu-agente.exemplo/chat', {
//          method: 'POST',
//          headers: { 'content-type': 'application/json' },
//          body: JSON.stringify({ messages, systemPrompt })
//        });
//        const { text } = await res.json();
//        return text;
//      }
//    };
//
//    If not set, the widget falls back to window.claude.complete (built-in).
//
// 2) LEAD SUBMISSION — where the captured lead goes
//
//    window.cegaitChat = window.cegaitChat || {};
//    window.cegaitChat.onLead = async (lead) => {
//      // lead = { nome, empresa, email, processo, volume, capturedAt, source, conversation }
//      await fetch('https://seu-crm.exemplo/leads', {
//        method: 'POST',
//        headers: { 'content-type': 'application/json' },
//        body: JSON.stringify(lead)
//      });
//    };
//
//    If not set, leads are logged to console + localStorage only.
//
// 3) FIELDS — override the questions asked (optional)
//
//    window.cegaitChat = window.cegaitChat || {};
//    window.cegaitChat.fields = [
//      { key: 'nome',    label: 'seu nome',       prompt: '...' },
//      ...
//    ];

const DEFAULT_LEAD_FIELDS = [
  { key: 'nome',     label: 'seu nome',                              prompt: 'Primeiro, como posso te chamar?' },
  { key: 'empresa',  label: 'nome da empresa',                       prompt: 'Legal! E qual o nome da sua empresa?' },
  { key: 'email',    label: 'email corporativo',                     prompt: 'Me passa um email de contato, por favor?' },
  { key: 'processo', label: 'processo que quer automatizar',         prompt: 'Perfeito. Qual processo ou área consome mais tempo hoje e você quer automatizar com IA?' },
  { key: 'volume',   label: 'volume aproximado (por mês)',           prompt: 'Pra eu calibrar melhor: qual o volume aproximado mensal desse processo? (ex: 200 tickets/mês, 1.800 NFs/mês, etc.)' },
];

const DEFAULT_SYSTEM_PROMPT = `Você é um atendente virtual simpático da CEGA Agentics (consultoria brasileira de IA aplicada). Responda de forma curta, natural e em português brasileiro. Tom profissional mas acessível.`;

// Resolve the integration surface. Reads from window.cegaitChat at call-time
// so the user can set it before OR after the widget mounts.
function _cegaitChat() {
  return (typeof window !== 'undefined' && window.cegaitChat) || {};
}

async function _complete({ messages, systemPrompt }) {
  const cfg = _cegaitChat();
  if (typeof cfg.complete === 'function') {
    return await cfg.complete({ messages, systemPrompt });
  }
  // Fallback to built-in claude
  const last = messages[messages.length - 1]?.content || '';
  return await window.claude.complete({
    messages: [{ role: 'user', content: `${systemPrompt}\n\n${last}` }]
  });
}

async function _submitLead(lead) {
  const cfg = _cegaitChat();
  if (typeof cfg.onLead === 'function') {
    try { await cfg.onLead(lead); } catch (e) { console.error('[cegaitChat.onLead] error:', e); }
  }
  // Always log + persist locally as a safety net
  try {
    console.info('[CEGA Agentics — lead captured]', lead);
    const stored = JSON.parse(localStorage.getItem('cegait:leads') || '[]');
    stored.push(lead);
    localStorage.setItem('cegait:leads', JSON.stringify(stored));
  } catch (e) { /* swallow */ }
}

function _fields() {
  const cfg = _cegaitChat();
  return Array.isArray(cfg.fields) && cfg.fields.length ? cfg.fields : DEFAULT_LEAD_FIELDS;
}

function ChatWidget() {
  const LEAD_FIELDS = _fields();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: 'bot', text: 'Oi! Sou o atendente virtual da CEGA Agentics 👋' },
    { role: 'bot', text: `Vou te fazer ${LEAD_FIELDS.length} perguntas rápidas pra entender seu cenário e encaminhar pra um especialista. Leva menos de 2 minutos.` },
    { role: 'bot', text: LEAD_FIELDS[0].prompt },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [streamText, setStreamText] = useState('');
  const [lead, setLead] = useState({});
  const [step, setStep] = useState(0); // index into LEAD_FIELDS, or LEAD_FIELDS.length = done
  const [done, setDone] = useState(false);
  const msgsRef = useRef(null);

  useEffect(() => {
    if (msgsRef.current) msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
  }, [msgs, streamText]);

  useEffect(() => {
    const openHandler = (e) => {
      setOpen(true);
      if (e && e.detail && e.detail.prefill) {
        setInput(e.detail.prefill);
      }
    };
    window.addEventListener('cegait:open-chat', openHandler);
    return () => window.removeEventListener('cegait:open-chat', openHandler);
  }, []);

  const typeBot = async (text) => {
    const words = text.split(/(\s+)/);
    let built = '';
    for (let i = 0; i < words.length; i++) {
      built += words[i];
      setStreamText(built);
      await new Promise(r => setTimeout(r, 22 + Math.random() * 30));
    }
    setMsgs(m => [...m, { role: 'bot', text: built }]);
    setStreamText('');
  };

  const submitLead = async (finalLead, conversation) => {
    const payload = {
      ...finalLead,
      capturedAt: new Date().toISOString(),
      source: 'site-chat-widget',
      conversation, // full transcript for context
    };
    await _submitLead(payload);
  };

  const validate = (field, value) => {
    const v = value.trim();
    if (!v) return 'Pode me dizer ' + field.label + '?';
    if (field.key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      return 'Esse email parece incompleto. Pode conferir?';
    }
    if (field.key === 'nome' && v.length < 2) {
      return 'Pode me dizer seu nome completo?';
    }
    return null;
  };

  const ask = async (text) => {
    if (!text.trim() || busy || done) return;
    const userMsg = { role: 'user', text };
    setMsgs(m => [...m, userMsg]);
    setInput('');
    setBusy(true);
    setStreamText('');

    const currentField = LEAD_FIELDS[step];

    // Validate
    const err = validate(currentField, text);
    if (err) {
      await new Promise(r => setTimeout(r, 300));
      await typeBot(err);
      setBusy(false);
      return;
    }

    // Save value
    const updated = { ...lead, [currentField.key]: text.trim() };
    setLead(updated);
    const nextStep = step + 1;
    setStep(nextStep);

    await new Promise(r => setTimeout(r, 400));

    if (nextStep < LEAD_FIELDS.length) {
      // Ack + next question — try the configured engine, fall back to a canned ack
      let ack = '';
      try {
        ack = await _complete({
          systemPrompt: DEFAULT_SYSTEM_PROMPT,
          messages: [{
            role: 'user',
            content: `O visitante acabou de informar "${currentField.label}": "${text.trim()}". Escreva UMA frase curta (máx 12 palavras) de reconhecimento, sem fazer pergunta. Não use emoji. Não repita o valor literal se não for natural.`
          }]
        });
        ack = (ack || '').trim().replace(/^["']|["']$/g, '');
      } catch (e) { /* swallow, use canned */ }

      if (ack) await typeBot(ack);
      await new Promise(r => setTimeout(r, 250));
      await typeBot(LEAD_FIELDS[nextStep].prompt);
    } else {
      // All fields collected — summarize, submit, close
      await typeBot('Perfeito, ' + updated.nome.split(' ')[0] + '! Anotei tudo aqui.');
      await new Promise(r => setTimeout(r, 300));
      const lines = ['📋 Resumo do seu contato:'];
      for (const f of LEAD_FIELDS) {
        lines.push(`• ${f.label[0].toUpperCase() + f.label.slice(1)}: ${updated[f.key]}`);
      }
      const summary = lines.join('\n');
      setMsgs(m => [...m, { role: 'bot', text: summary, isSummary: true }]);
      await new Promise(r => setTimeout(r, 400));
      await typeBot('Encaminhei para nosso time de especialistas. Você deve receber um retorno em até 1 dia útil no email informado. Obrigado!');
      // Build conversation transcript (user turns only, paired with field keys)
      const conversation = LEAD_FIELDS.map(f => ({ field: f.key, value: updated[f.key] }));
      submitLead(updated, conversation);
      setDone(true);
    }

    setBusy(false);
  };

  const restart = () => {
    setMsgs([
      { role: 'bot', text: 'Oi! Sou o atendente virtual da CEGA Agentics 👋' },
      { role: 'bot', text: 'Vou te fazer 5 perguntas rápidas pra entender seu cenário e encaminhar pra um especialista. Leva menos de 2 minutos.' },
      { role: 'bot', text: LEAD_FIELDS[0].prompt },
    ]);
    setLead({});
    setStep(0);
    setDone(false);
    setInput('');
  };

  if (!open) {
    return (
      <button className="chat-fab" onClick={() => setOpen(true)} aria-label="Abrir chat">
        {Ic.chat}
        <span className="notify-dot"></span>
      </button>
    );
  }

  const progress = Math.min(step, LEAD_FIELDS.length) / LEAD_FIELDS.length;

  return (
    <div className="chat-widget">
      <div className="chat-widget-head">
        <div className="avatar">{Ic.agent}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="name">Atendente CEGA Agentics</div>
          <div className="status">{done ? 'contato enviado' : `${step}/${LEAD_FIELDS.length} etapas`}</div>
        </div>
        <button className="close" onClick={() => setOpen(false)} aria-label="Fechar">×</button>
      </div>
      <div className="chat-widget-progress">
        <div className="chat-widget-progress-fill" style={{ width: `${progress * 100}%` }}></div>
      </div>
      <div className="chat-widget-msgs" ref={msgsRef}>
        {msgs.map((m, i) => (
          <div key={i} className={`m ${m.role} ${m.isSummary ? 'summary' : ''}`}>{m.text}</div>
        ))}
        {streamText && (
          <div className="m bot">{streamText}<span className="cursor"></span></div>
        )}
        {busy && !streamText && (
          <div className="m bot"><div className="chat-typing"><span></span><span></span><span></span></div></div>
        )}
        {done && (
          <div className="chat-widget-done-actions">
            <button onClick={restart}>Iniciar novo contato</button>
            <a href="mailto:contato@cegait.com.br">Enviar mais detalhes por email</a>
          </div>
        )}
      </div>
      {!done && (
        <form className="chat-widget-form" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={busy ? 'Aguarde…' : (LEAD_FIELDS[step] ? `Informe ${LEAD_FIELDS[step].label}…` : 'Escreva sua mensagem…')}
            disabled={busy}
            autoFocus
          />
          <button type="submit" disabled={busy || !input.trim()} aria-label="Enviar">→</button>
        </form>
      )}
    </div>
  );
}

Object.assign(window, { ChatWidget });
