// Home page

function HomeHero() {
  const { nav } = useRouter();
  return (
    <section className="hero">
      <div className="container-xl">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">IA aplicada à sua operação</div>
            <h1 className="display-xxl">
              Menos tarefa.<br/>
              <em>Mais operação.</em>
            </h1>
            <p className="lead">
              Projetamos agentes, automações e integrações com IA que tiram da sua equipe o trabalho repetitivo —
              e devolvem horas, previsibilidade e margem para o negócio.
            </p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="https://wa.me/5521969358719?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20CEGA%20Agentics%20e%20gostaria%20de%20conversar." target="_blank" rel="noopener noreferrer">
                {Ic.wa}<span>Entre em contato</span>
              </a>
              <a className="btn btn-ghost" onClick={(e) => { e.preventDefault(); nav('servicos'); }}>
                <span>Ver serviços</span>{Ic.arrow}
              </a>
            </div>
            <AgentTicker/>
          </div>
          <NeuralHero/>
        </div>
      </div>
    </section>
  );
}

function MetricsStrip() {
  return (
    <section className="metrics-strip">
      <div className="container-xl">
        <div className="metrics-grid">
          <Reveal className="metric"><div className="val"><Counter to={1240} suffix="+"/></div><div className="label">Horas por mês devolvidas aos times dos clientes</div></Reveal>
          <Reveal delay={80} className="metric"><div className="val"><Counter to={38}/><span className="unit">%</span></div><div className="label">Redução média em custos operacionais por processo</div></Reveal>
          <Reveal delay={160} className="metric"><div className="val"><Counter to={72}/><span className="unit">h</span></div><div className="label">Da descoberta ao primeiro agente em produção</div></Reveal>
          <Reveal delay={240} className="metric"><div className="val"><Counter to={26}/></div><div className="label">Processos ativos automatizados em clientes atuais</div></Reveal>
        </div>
      </div>
    </section>
  );
}

function ServicesPreview() {
  const { nav } = useRouter();
  const goToService = (slug) => {
    sessionStorage.setItem('scrollToService', slug);
    nav('servicos');
  };
  const items = [
    { slug: 'agentes', icon: Ic.agent, title: 'Agentes & workflows', desc: 'Agentes autônomos que executam processos ponta-a-ponta — com guardrails, auditoria e handoff para humanos.', span: 'span-4' },
    { slug: 'chatbots', icon: Ic.chat, title: 'Chatbots & atendentes virtuais', desc: 'Atendimento que resolve, não só responde. WhatsApp, site e canais internos.', span: 'span-4' },
    { slug: 'rag', icon: Ic.search, title: 'Chat com Base de Docs (RAG)', desc: 'Converse com contratos, manuais e SOPs — respostas citando a fonte.', span: 'span-4' },
    { slug: 'integracoes', icon: Ic.integrate, title: 'Integrações com ERP & CRM', desc: 'Conectamos IA aos sistemas que sua empresa já usa, sem rasgar o que funciona.', span: 'span-4' },
    { slug: 'documentos', icon: Ic.doc, title: 'Automação de documentos', desc: 'OCR, extração e classificação. NFs, contratos, boletos, cadastros.', span: 'span-4' },
    { slug: 'analise', icon: Ic.chart, title: 'Análise & insights', desc: 'Dashboards e relatórios que escrevem sozinhos a interpretação dos números.', span: 'span-4' },
    { slug: 'aiops', icon: Ic.aiops, title: 'AIOps para Dev', desc: 'IA em ambientes de desenvolvimento: análise de logs, detecção de anomalias e remediação assistida.', span: 'span-4' },
  ];
  return (
    <section className="section">
      <div className="container-xl">
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 20 }}>Serviços</div>
              <h2 className="section-title">Onde entregamos IA</h2>
              <p className="lead" style={{ margin: 0 }}>Seis frentes, um padrão: diagnóstico honesto, entrega rápida, resultado mensurável.</p>
            </div>
            <a className="btn btn-ghost" onClick={(e) => { e.preventDefault(); nav('servicos'); }}>
              <span>Ver todos os serviços</span>{Ic.arrow}
            </a>
          </div>
        </Reveal>

        <div className="services-ai-grid">
          {items.map((it, i) => (
            <Reveal
              key={i}
              delay={i * 60}
              className={`service-tile ${it.span}`}
              onClick={() => goToService(it.slug)}
              role="button"
              tabIndex={0}
              style={{ cursor: 'pointer' }}
            >
              <div className="tile-icon" style={{ width: 56, height: 56 }}>{it.icon}</div>
              <div className="tile-num">0{i + 1}</div>
              <h3>{it.title}</h3>
              <p>{it.desc}</p>
              <div className="tile-foot">
                <span>Saiba mais</span>{Ic.arrow}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  const steps = [
    { n: '01', t: 'Diagnóstico', d: 'Mapeamos seus processos e identificamos onde IA gera valor real — e onde não gera.' },
    { n: '02', t: 'Prova rápida', d: 'Em 2-4 semanas entregamos um piloto funcional que você pode testar com gente de verdade.' },
    { n: '03', t: 'Escala', d: 'Integramos aos seus sistemas (ERP, CRM, bancos de docs) e colocamos em produção com guardrails.' },
    { n: '04', t: 'Evolução', d: 'Monitoramos, ajustamos e expandimos. Seu agente fica melhor a cada semana.' },
  ];
  return (
    <section className="section" style={{ background: 'var(--cegait-off-white)', borderTop: '1px solid var(--cegait-gray-200)', borderBottom: '1px solid var(--cegait-gray-200)' }}>
      <div className="container-xl">
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 20 }}>Como trabalhamos</div>
          <h2 className="section-title" style={{ marginBottom: 56, maxWidth: 20 + 'ch' }}>Do diagnóstico ao resultado em semanas, não em anos.</h2>
        </Reveal>
        <Reveal>
          <div className="process-grid" style={{ background: 'white', border: '1px solid var(--cegait-gray-200)' }}>
            {steps.map((s, i) => (
              <div className="process-step" key={i}>
                <div className="num">{s.n}</div>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ChatRAGDemo() {
  const script = [
    { who: 'user', text: 'Qual o prazo de entrega do contrato padrão de PJ?' },
    { who: 'bot', text: '15 dias corridos a partir da assinatura, conforme cláusula 4.2 do Contrato Padrão PJ v3.', src: 'contrato-pj-v3.pdf · p. 4' },
    { who: 'user', text: 'E se precisar de prorrogação?' },
    { who: 'bot', text: 'Permitida uma única prorrogação de até 10 dias, mediante aviso prévio de 48h (cláusula 4.3).', src: 'contrato-pj-v3.pdf · p. 4' },
  ];
  const [shown, setShown] = useState([]);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let i = 0;
    const run = async () => {
      while (!cancelled) {
        if (i >= script.length) {
          await new Promise(r => setTimeout(r, 3200));
          if (cancelled) return;
          setShown([]); i = 0;
          continue;
        }
        await new Promise(r => setTimeout(r, 900));
        if (cancelled) return;
        const cur = script[i];
        if (cur.who === 'bot') { setTyping(true); await new Promise(r => setTimeout(r, 1100)); setTyping(false); }
        if (cancelled) return;
        setShown(prev => [...prev, cur]);
        i++;
      }
    };
    run();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="chat-demo">
      <div className="head"><div className="dot"></div><span>agente.rag · base de documentos · online</span></div>
      <div className="msgs">
        {shown.map((m, i) => (
          <React.Fragment key={i}>
            <div className={`msg ${m.who}`}>{m.text}</div>
            {m.src && <div className="msg source">↳ fonte: {m.src}</div>}
          </React.Fragment>
        ))}
        {typing && <div className="msg bot"><div className="chat-typing"><span></span><span></span><span></span></div></div>}
      </div>
    </div>
  );
}

function BentoHighlight() {
  return (
    <section className="section">
      <div className="container-xl">
        <Reveal>
          <div className="eyebrow" style={{ marginBottom: 20 }}>Em ação</div>
          <h2 className="section-title" style={{ marginBottom: 48, maxWidth: '22ch' }}>IA que conversa com tudo que sua empresa já tem.</h2>
        </Reveal>
        <div className="bento-grid">
          <Reveal className="bento-cell dark" style={{ gridColumn: 'span 3', gridRow: 'span 2' }}>
            <div>
              <div className="cap">Chat com base de documentos</div>
              <h4 style={{ fontSize: 32 }}>Respostas com fonte</h4>
              <p style={{ color: 'rgba(255,255,255,0.85)' }}>Seu time pergunta em linguagem natural. O agente responde citando o trecho exato do documento.</p>
            </div>
            <div style={{ height: 240 }}><ChatRAGDemo/></div>
          </Reveal>
          <Reveal className="bento-cell" style={{ gridColumn: 'span 3' }}>
            <div className="cap">Integrações</div>
            <h4>ERP · CRM · planilhas · e-mail</h4>
            <p>Conectamos na infraestrutura que você já tem. SAP, Totvs, Bling, HubSpot, Salesforce, Google Workspace, Microsoft 365.</p>
          </Reveal>
          <Reveal delay={80} className="bento-cell" style={{ gridColumn: 'span 3' }}>
            <div className="cap">Monitoramento</div>
            <h4>Visibilidade em tempo real</h4>
            <p>Cada ação do agente auditável. Métricas de acurácia, tempo economizado e volume — no seu painel.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function IntegrationsMarquee() {
  const items = ['SAP', 'Totvs', 'Salesforce', 'HubSpot', 'Google Workspace', 'Microsoft 365', 'Bling', 'Omie', 'Pipedrive', 'Slack', 'WhatsApp Business', 'Zapier', 'N8N', 'AWS', 'Azure', 'OpenAI', 'Anthropic'];
  const doubled = [...items, ...items];
  return (
    <section className="integrations">
      <div className="container-xl" style={{ overflow: 'hidden' }}>
        <div className="eyebrow" style={{ marginBottom: 24, color: 'var(--cegait-gray-500)' }}>Integra com o que você já usa</div>
      </div>
      <div className="integration-track">
        {doubled.map((it, i) => (<div className="integration-item" key={i}>// {it}</div>))}
      </div>
    </section>
  );
}

function CasesPreview() {
  const { nav } = useRouter();
  return (
    <section className="section">
      <div className="container-xl">
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow" style={{ marginBottom: 20 }}>Resultados</div>
              <h2 className="section-title">IA já pagando a conta.</h2>
            </div>
            <a className="btn btn-ghost" onClick={(e) => { e.preventDefault(); nav('cases'); }}>
              <span>Todos os cases</span>{Ic.arrow}
            </a>
          </div>
        </Reveal>
        <Reveal>
          <CaseCard c={{
            sector: 'VAREJO / E-COMMERCE',
            title: 'Agente de atendimento reduz fila em 63% em 8 semanas.',
            summary: 'Para uma rede de 14 lojas, desenhamos um agente integrado ao WhatsApp + CRM que responde 24/7 sobre estoque, troca e segunda via. Humanos só entram em casos de exceção.',
            metrics: [
              { v: '63%', l: 'Redução na fila de atendimento' },
              { v: '4.7/5', l: 'CSAT após 3 meses' },
              { v: 'R$ 38k', l: 'Economia mensal estimada' },
              { v: '24/7', l: 'Cobertura sem plantão humano' },
            ],
            visualKind: 'chat',
          }}/>
        </Reveal>
      </div>
    </section>
  );
}

function CaseCard({ c }) {
  // Pick the headline metric: the first one is always the most impactful
  const headline = c.metrics[0];
  return (
    <div className="case-card">
      <div className="case-visual">
        <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-mono)' }}>Resultado principal</div>
        <div className="case-headline">
          <div className="case-headline-v">{headline.v}</div>
          <div className="case-headline-l">{headline.l}</div>
        </div>
        <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-mono)' }}>{c.sector} · em produção</div>
      </div>
      <div className="case-body">
        <div className="sector">{c.sector}</div>
        <h3>{c.title}</h3>
        <p className="summary">{c.summary}</p>
        <div className="case-metrics">
          {c.metrics.slice(1).map((m, i) => (
            <div className="case-metric" key={i}>
              <div className="v">{m.v}</div>
              <div className="l">{m.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CaseVisual({ kind }) {
  // Stylized mini-visual for each case
  if (kind === 'chat') {
    return (
      <svg viewBox="0 0 360 200" style={{ width: '100%', maxWidth: 360 }}>
        <rect x="20" y="30" width="200" height="34" rx="3" fill="rgba(255,255,255,0.15)"/>
        <rect x="28" y="42" width="140" height="4" fill="rgba(255,255,255,0.5)"/>
        <rect x="28" y="52" width="90" height="4" fill="rgba(255,255,255,0.3)"/>
        <rect x="140" y="80" width="200" height="34" rx="3" fill="white"/>
        <rect x="148" y="92" width="160" height="4" fill="#0A3C64"/>
        <rect x="148" y="102" width="110" height="4" fill="rgba(10,60,100,0.5)"/>
        <rect x="20" y="130" width="220" height="34" rx="3" fill="rgba(255,255,255,0.15)"/>
        <rect x="28" y="142" width="180" height="4" fill="rgba(255,255,255,0.5)"/>
        <rect x="28" y="152" width="130" height="4" fill="rgba(255,255,255,0.3)"/>
      </svg>
    );
  }
  return null;
}

function CTABand() {
  return (
    <section style={{ background: 'var(--cegait-blue-700)', padding: '100px 0', color: 'white', position: 'relative', overflow: 'hidden' }}>
      <div className="container-xl" style={{ position: 'relative', zIndex: 2 }}>
        <Reveal>
          <div style={{ maxWidth: 760 }}>
            <div className="eyebrow on-dark" style={{ marginBottom: 24 }}>Próximo passo</div>
            <h2 className="section-title" style={{ color: 'white', fontSize: 'clamp(40px, 5.5vw, 80px)', marginBottom: 24 }}>
              Conte qual processo consome mais tempo do seu time.
            </h2>
            <p style={{ fontSize: 20, color: 'rgba(255,255,255,0.85)', maxWidth: '55ch', marginBottom: 36 }}>
              Em uma conversa de 20 minutos sugerimos, sem compromisso, onde IA pode devolver horas já na primeira semana.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a className="btn btn-primary on-dark" href="https://wa.me/5521969358719?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20CEGA%20Agentics%20e%20gostaria%20de%20conversar." target="_blank" rel="noopener noreferrer">
                {Ic.wa}<span>Entre em contato</span>
              </a>
              <a className="btn btn-ghost on-dark" href="mailto:contato@cegait.com.br?subject=Quero%20conversar%20sobre%20automa%C3%A7%C3%A3o%20com%20IA">
                {Ic.mail}<span>Enviar email</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <div className="page-enter">
      <HomeHero/>
      <MetricsStrip/>
      <ServicesPreview/>
      <ProcessSection/>
      <BentoHighlight/>
      <IntegrationsMarquee/>
      <CasesPreview/>
      <CTABand/>
    </div>
  );
}

Object.assign(window, { HomePage, CaseCard, CTABand });
