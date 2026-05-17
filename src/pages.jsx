// Serviços, Cases, Sobre, Contato pages + ROI calculator

// ============ SERVIÇOS ============
function ServicosPage() {
  const services = [
    { slug: 'agentes', icon: Ic.agent, title: 'Automação de processos com IA', tag: 'Agentes & workflows', desc: 'Agentes autônomos que executam processos ponta-a-ponta. Triagem, roteamento, decisões com regras — e handoff limpo para humanos quando necessário.', features: ['Orquestração multi-etapas', 'Guardrails & auditoria', 'Integração via API/RPA', 'Painel de controle'] },
    { slug: 'chatbots', icon: Ic.chat, title: 'Chatbots e atendentes virtuais inteligentes', tag: 'Atendimento', desc: 'Atendimento que resolve. Compreende intenção, consulta sistemas, executa ações e transfere para humano quando faz sentido.', features: ['WhatsApp, site, WebChat', 'Integração com CRM', 'Fluxos híbridos (IA + humano)', 'Métricas de resolução'] },
    { slug: 'rag', icon: Ic.search, title: 'Chat com Base de Documentos (RAG)', tag: 'Conhecimento', desc: 'Converse com contratos, manuais, SOPs e normativas. Respostas sempre com citação da fonte e trecho original.', features: ['Ingestão de PDF/DOCX/planilhas', 'Citação de fonte obrigatória', 'Controle de permissões', 'Atualização incremental'] },
    { slug: 'integracoes', icon: Ic.integrate, title: 'Integração de IA a sistemas existentes', tag: 'ERP · CRM · Legado', desc: 'Conectamos IA ao que sua empresa já usa. SAP, Totvs, Bling, HubSpot, Salesforce, ferramentas próprias. Sem rasgar o que funciona.', features: ['APIs & webhooks', 'Integração com legado', 'SSO & permissões', 'Sandbox antes de produção'] },
    { slug: 'analise', icon: Ic.chart, title: 'Análise de dados e insights com IA', tag: 'Analytics', desc: 'Relatórios que escrevem sozinhos a interpretação dos números. Anomalias detectadas, tendências destacadas, próximo passo sugerido.', features: ['Narrativa automática', 'Detecção de anomalia', 'Alertas proativos', 'Dashboards conectados'] },
    { slug: 'documentos', icon: Ic.doc, title: 'Automação de documentos', tag: 'OCR · Extração · Classificação', desc: 'NFs, contratos, boletos, cadastros, comprovantes. Extração com confiança medida e fila de exceção para revisão humana.', features: ['OCR para PDF e imagens', 'Extração estruturada', 'Classificação automática', 'Validação cruzada'] },
    { slug: 'aiops', icon: Ic.aiops, title: 'AIOps em ambientes de desenvolvimento', tag: 'DevOps · Observabilidade · IA', desc: 'Implementação de AIOps para times de Dev: IA que analisa logs, prevê falhas, correlaciona alertas e sugere remediação. Menos ruído no Slack, mais estabilidade nos ambientes.', features: ['Análise inteligente de logs & traces', 'Detecção de anomalias em CI/CD', 'Correlação automática de alertas', 'Remediação sugerida por agente'] },
    { slug: 'consultoria', icon: Ic.compass, title: 'Consultoria e diagnóstico de IA', tag: 'Estratégia', desc: 'Onde IA gera valor real na sua operação — e onde não gera. Roadmap priorizado por retorno, risco e esforço.', features: ['Mapeamento de processos', 'Matriz esforço × retorno', 'Roadmap trimestral', 'POC orçada e com prazo'] },
  ];

  useEffect(() => {
    const slug = sessionStorage.getItem('scrollToService');
    if (!slug) return;
    sessionStorage.removeItem('scrollToService');
    setTimeout(() => {
      const el = document.getElementById('svc-' + slug);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top: y, behavior: 'smooth' });
        el.classList.add('svc-highlight');
        setTimeout(() => el.classList.remove('svc-highlight'), 2000);
      }
    }, 300);
  }, []);

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container-xl">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Serviços</div>
          <h1>Tudo que entregamos<br/>em IA aplicada.</h1>
          <p className="lead">Sete frentes focadas em resultado mensurável. Comece por uma, expanda conforme o valor aparece.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-xl">
          <div style={{ display: 'grid', gap: 24 }}>
            {services.map((s, i) => (
              <Reveal key={i} delay={i * 40}>
                <div id={'svc-' + s.slug} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 1.2fr', gap: 32, padding: '40px 0', borderTop: '1px solid var(--cegait-gray-200)', scrollMarginTop: 100, transition: 'background 400ms' }} className="svc-row">
                  <div style={{ color: 'var(--cegait-blue-700)', width: 64, height: 64 }}>{s.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--cegait-gray-500)', marginBottom: 10, fontFamily: 'var(--font-mono)' }}>
                      {String(i + 1).padStart(2, '0')} · {s.tag}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3vw,40px)', color: 'var(--cegait-blue-700)', margin: '0 0 16px', lineHeight: 1.05 }}>{s.title}</h3>
                    <p style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--cegait-gray-700)', margin: 0, maxWidth: '50ch' }}>{s.desc}</p>
                  </div>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--cegait-gray-500)', marginBottom: 16, fontFamily: 'var(--font-mono)' }}>Entregáveis</div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                      {s.features.map((f, j) => (
                        <li key={j} style={{ display: 'flex', gap: 12, fontSize: 15, color: 'var(--cegait-gray-700)' }}>
                          <span style={{ color: 'var(--cegait-blue-700)', fontWeight: 700 }}>→</span>{f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy services — discrete section */}
      <section className="section-tight legacy-section">
        <div className="container-xl">
          <Reveal>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 32, marginBottom: 32, alignItems: 'end' }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 16 }}>Serviços legados de T.I.</div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 3vw, 40px)', color: 'var(--cegait-blue-700)', margin: 0, lineHeight: 1.05 }}>A base de T.I. que sempre mantivemos.</h2>
              </div>
              <p style={{ fontSize: 15, color: 'var(--cegait-gray-500)', margin: 0, maxWidth: '50ch', justifySelf: 'end', lineHeight: 1.55 }}>
                Continuamos entregando os serviços de infraestrutura que são a origem da CEGA Agentics — agora, para muitos clientes, como camada sobre a qual rodam as automações com IA.
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div className="legacy-grid">
              <div className="legacy-item"><h4>Infraestrutura de rede</h4><p>Projeto, implantação, monitoramento e evolução contínua da rede corporativa com foco em segurança.</p></div>
              <div className="legacy-item"><h4>Servidores</h4><p>Implantação e gestão de servidores, políticas de acesso, backup e recuperação de desastres.</p></div>
              <div className="legacy-item"><h4>Suporte técnico</h4><p>Atendimento ágil, gestão de ativos e redução de custos com informática no dia-a-dia.</p></div>
              <div className="legacy-item"><h4>Cloud & migração</h4><p>Configuração e migração de infraestrutura para nuvem com escalabilidade e cobrança por uso.</p></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Model engineering — differentiator strip */}
      <section className="section model-eng-section">
        <div className="container-xl">
          <Reveal>
            <div className="model-eng">
              <div className="model-eng-head">
                <div className="eyebrow on-dark" style={{ marginBottom: 20 }}>Engenharia de Modelo</div>
                <h2 className="section-title" style={{ color: 'white', marginBottom: 20, fontSize: 'clamp(32px, 4vw, 56px)' }}>
                  O modelo certo.<br/>No custo certo.
                </h2>
                <p className="model-eng-lead">
                  Todo agente que desenvolvemos passa por <strong>engenharia de modelo</strong>: testamos GPT, Claude, Gemini, Llama, modelos abertos e especializados — em cada etapa do pipeline — para escolher a melhor combinação de <strong>qualidade × latência × custo</strong> para aquela tarefa específica.
                </p>
                <p className="model-eng-lead">
                  O resultado: agentes 3–10× mais baratos que implementações ingênuas, sem sacrifício de qualidade. E arquitetura preparada pra trocar o modelo amanhã, quando sair algo melhor.
                </p>
              </div>
              <div className="model-eng-pills">
                <div className="model-pill">
                  <div className="model-pill-cap">Etapa 1</div>
                  <div className="model-pill-title">Benchmark</div>
                  <div className="model-pill-desc">Testamos 5-8 modelos no seu dataset real com métricas objetivas (precisão, custo por tarefa, p95 de latência).</div>
                </div>
                <div className="model-pill">
                  <div className="model-pill-cap">Etapa 2</div>
                  <div className="model-pill-title">Roteamento</div>
                  <div className="model-pill-desc">Tarefas simples vão para modelos pequenos; decisões críticas para modelos frontier. Economia sem perda.</div>
                </div>
                <div className="model-pill">
                  <div className="model-pill-cap">Etapa 3</div>
                  <div className="model-pill-title">Observabilidade</div>
                  <div className="model-pill-desc">Painel de custo por chamada, por cliente e por fluxo. Alertas de anomalia de consumo em tempo real.</div>
                </div>
                <div className="model-pill">
                  <div className="model-pill-cap">Etapa 4</div>
                  <div className="model-pill-title">Fallback</div>
                  <div className="model-pill-desc">Se o modelo primário cair ou degradar, troca automática. Sem vendor lock-in por arquitetura.</div>
                </div>
              </div>
              <div className="model-eng-stats">
                <div><div className="v">3–10×</div><div className="l">Redução de custo vs. implementação ingênua</div></div>
                <div><div className="v">&lt; 48h</div><div className="l">Para trocar modelo em produção</div></div>
                <div><div className="v">100%</div><div className="l">Dos agentes com roteamento multimodal</div></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ROICalculator/>
      <CTABand/>
    </div>
  );
}

// ============ ROI CALCULATOR ============
function ROICalculator() {
  const [people, setPeople] = useState(5);
  const [hoursWeek, setHoursWeek] = useState(12);
  const [salary, setSalary] = useState(4500);
  const [automation, setAutomation] = useState(65);

  // Compute:
  // people * hoursWeek = total weekly hours on repetitive task
  // automation% => saved hours
  // convert salary to hourly: salary / 160 (avg monthly hours)
  // savings per month = saved_hours_week * 4.33 * hourly_rate
  const hourlyRate = salary / 160;
  const savedHoursWeek = people * hoursWeek * (automation / 100);
  const savedHoursMonth = savedHoursWeek * 4.33;
  const savingsMonthly = savedHoursMonth * hourlyRate;
  const savingsYearly = savingsMonthly * 12;

  const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });

  return (
    <section className="section" style={{ background: 'white' }}>
      <div className="container-xl">
        <Reveal>
          <div style={{ maxWidth: 640, marginBottom: 40 }}>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Calculadora</div>
            <h2 className="section-title">Quanto você deixaria de gastar com automação?</h2>
            <p className="lead" style={{ margin: 0 }}>Arraste os controles para o seu cenário. Os cálculos usam médias de mercado e não substituem um diagnóstico — mas já dão a ordem de grandeza.</p>
          </div>
        </Reveal>

        <Reveal>
          <div className="roi-wrap">
            <div>
              <div className="roi-control">
                <label><span>Pessoas no processo</span><span className="v">{people}</span></label>
                <input type="range" min="1" max="50" value={people} onChange={e => setPeople(+e.target.value)}/>
              </div>
              <div className="roi-control">
                <label><span>Horas/semana por pessoa em tarefa repetitiva</span><span className="v">{hoursWeek}h</span></label>
                <input type="range" min="1" max="40" value={hoursWeek} onChange={e => setHoursWeek(+e.target.value)}/>
              </div>
              <div className="roi-control">
                <label><span>Salário médio mensal (R$)</span><span className="v">R$ {fmt(salary)}</span></label>
                <input type="range" min="2000" max="20000" step="500" value={salary} onChange={e => setSalary(+e.target.value)}/>
              </div>
              <div className="roi-control" style={{ marginBottom: 0 }}>
                <label><span>% automatizável com IA</span><span className="v">{automation}%</span></label>
                <input type="range" min="20" max="95" value={automation} onChange={e => setAutomation(+e.target.value)}/>
                <div style={{ fontSize: 12, color: 'var(--cegait-gray-500)', marginTop: 6 }}>Em projetos típicos vemos 40–80% dependendo da complexidade das exceções.</div>
              </div>
            </div>

            <div className="roi-result">
              <div className="cap">Economia estimada anual</div>
              <div className="big"><span className="currency">R$</span>{fmt(savingsYearly)}</div>
              <div className="cap" style={{ marginTop: 4 }}>~ R$ {fmt(savingsMonthly)}/mês</div>
              <div className="roi-secondary">
                <div>
                  <div className="val">{fmt(savedHoursMonth)}h</div>
                  <div className="lbl">Horas devolvidas ao time/mês</div>
                </div>
                <div>
                  <div className="val">{fmt(savedHoursWeek)}h</div>
                  <div className="lbl">Horas/semana</div>
                </div>
              </div>
              <a
                 href={`https://wa.me/5521969358719?text=${encodeURIComponent(`Olá! Rodei a calculadora de ROI no site e deu R$ ${fmt(savingsYearly)}/ano. Quero conversar.`)}`}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="btn btn-primary" style={{ marginTop: 28, width: '100%', justifyContent: 'center' }}>
                {Ic.wa}<span>Entre em contato sobre esse cenário</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ============ CASES ============
function CasesPage() {
  const cases = [
    { sector: 'VAREJO / E-COMMERCE', title: 'Agente de atendimento reduz fila em 63% em 8 semanas.', summary: 'Para uma rede de 14 lojas, desenhamos um agente integrado ao WhatsApp + CRM que responde 24/7 sobre estoque, troca e segunda via. Humanos só entram em casos de exceção.',
      metrics: [{ v: '63%', l: 'Redução na fila' }, { v: '4.7/5', l: 'CSAT após 3 meses' }, { v: 'R$ 38k', l: 'Economia mensal' }, { v: '24/7', l: 'Sem plantão humano' }],
      visualKind: 'chat' },
    { sector: 'SERVIÇOS JURÍDICOS', title: 'RAG sobre 12.000 contratos: 9 min → 12 segundos.', summary: 'Escritório de médio porte queria que advogados consultassem a base de contratos em linguagem natural. Implementamos um chat com base de documentos com citação obrigatória da fonte.',
      metrics: [{ v: '45×', l: 'Aceleração na consulta' }, { v: '98%', l: 'Respostas com fonte correta' }, { v: '320h', l: 'Horas/mês liberadas' }, { v: '12k', l: 'Documentos indexados' }],
      visualKind: 'rag' },
    { sector: 'INDÚSTRIA / FINANCEIRO', title: 'Automação de NF: de 3 dias para 4 minutos.', summary: 'Área fiscal recebia ~1.800 notas/mês em PDF. OCR + validação cruzada com o ERP + fila de exceção resolveu 92% sem intervenção humana.',
      metrics: [{ v: '92%', l: 'NFs automáticas' }, { v: '4min', l: 'Tempo por nota (era 3 dias)' }, { v: '1.8k', l: 'Notas/mês processadas' }, { v: '0,2%', l: 'Taxa de erro' }],
      visualKind: 'doc' },
    { sector: 'SAÚDE / CLÍNICA', title: 'Agente de agendamento: 71% das marcações sem humano.', summary: 'Rede de clínicas com 6 unidades. Agente entende sintoma, sugere especialidade, consulta agenda e confirma. Encaminha para recepcionista apenas casos ambíguos.',
      metrics: [{ v: '71%', l: 'Marcações 100% IA' }, { v: '−45%', l: 'Custo de call center' }, { v: '2.3×', l: 'Volume atendido' }, { v: '< 90s', l: 'Tempo médio' }],
      visualKind: 'agenda' },
  ];

  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container-xl">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Cases</div>
          <h1>Resultado, não<br/>demonstração.</h1>
          <p className="lead">Quatro processos em produção, em clientes reais, com números auditados. Valores de referência — detalhes sob NDA.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-xl" style={{ display: 'grid', gap: 24 }}>
          {cases.map((c, i) => (
            <Reveal key={i} delay={i * 60}><CaseCard c={c}/></Reveal>
          ))}
        </div>
      </section>

      <CTABand/>
    </div>
  );
}

// ============ SOBRE ============
function SobrePage() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container-xl">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Sobre a CEGA Agentics</div>
          <h1>De consultoria<br/>de T.I. a parceira<br/>em IA aplicada.</h1>
          <p className="lead">Nossa origem é infraestrutura e gestão de T.I. Hoje somos a ponte entre os sistemas que sua empresa já opera e o que a IA pode fazer por ela.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-xl">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80 }} className="sobre-grid">
            <Reveal>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Nossa história</div>
              <h2 className="section-title" style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}>Continuidade, não pivotagem.</h2>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--cegait-gray-700)' }}>A CEGA Agentics nasceu como CEGA I.T., entregando infraestrutura de rede, servidores, suporte e migração para nuvem. A base de clientes que construímos nessa jornada nos deu algo raro: conhecimento profundo de como empresas reais operam — quais processos travam, onde o trabalho repetitivo mora, o que dá dor no dia-a-dia.</p>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'var(--cegait-gray-700)' }}>Com a maturidade da IA generativa e dos agentes, chegou a hora de usar esse conhecimento para entregar uma nova categoria de valor: <strong style={{ color: 'var(--cegait-blue-700)' }}>IA aplicada à operação</strong>. Não é pivotagem — é evolução natural da mesma promessa original: tecnologia atualizada, gestão ativa, processos eficientes.</p>
            </Reveal>

            <Reveal delay={100}>
              <div style={{ display: 'grid', gap: 24 }}>
                <div className="vmv-card vmv-visao">
                  <div className="vmv-eyebrow">Visão</div>
                  <p>Manter empresas com tecnologia atualizada, agora também com IA — para agregar o maior valor possível à operação.</p>
                </div>
                <div className="vmv-card vmv-missao">
                  <div className="vmv-eyebrow">Missão</div>
                  <p>Prover soluções técnicas e de IA com agilidade e competência, através de gestão ativa e processos eficientes.</p>
                </div>
                <div className="vmv-card vmv-valores">
                  <div className="vmv-eyebrow">Valores</div>
                  <p>Comprometimento, credibilidade, confiança, ética, honestidade e atendimento de qualidade.</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--cegait-off-white)', borderTop: '1px solid var(--cegait-gray-200)' }}>
        <div className="container-xl">
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 20 }}>Como pensamos</div>
            <h2 className="section-title" style={{ marginBottom: 56, maxWidth: '22ch' }}>Princípios que norteiam cada projeto.</h2>
          </Reveal>
          <div className="process-grid" style={{ background: 'white', border: '1px solid var(--cegait-gray-200)' }}>
            <div className="process-step"><div className="num">•</div><h4>Resultado antes de ferramenta</h4><p>IA sem métrica é experimento. Todo projeto começa com o resultado que a gente vai provar.</p></div>
            <div className="process-step"><div className="num">•</div><h4>Humano no loop</h4><p>Onde o risco é alto, o humano decide. Onde o volume é alto, a IA executa. Nunca ao contrário.</p></div>
            <div className="process-step"><div className="num">•</div><h4>Integração é a feature</h4><p>IA isolada não serve. A feature real é conversar com o ERP, o CRM, os docs e os canais que você já usa.</p></div>
            <div className="process-step"><div className="num">•</div><h4>Entrega rápida, evolução contínua</h4><p>Pilotos em semanas, não meses. E depois, melhorias mensuráveis semana a semana.</p></div>
          </div>
        </div>
      </section>

      <CTABand/>
    </div>
  );
}

// ============ POLÍTICA DE PRIVACIDADE ============
function PrivacyPolicyPage() {
  const updated = '17 de maio de 2026';
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container-xl">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Política</div>
          <h1>Política de Privacidade</h1>
          <p className="lead">Última atualização: {updated}</p>
        </div>
      </section>

      <section className="section">
        <div className="container-xl" style={{ display: 'grid', gap: 28, fontSize: 16, lineHeight: 1.7, color: 'var(--cegait-gray-700)' }}>
          <p>
            Esta Política de Privacidade aplica-se aos serviços prestados pela <strong>C.E.G.A IT SOLUCOES TELECOMUNICACOES LTDA</strong>, inscrita no CNPJ sob o nº <strong>33.333.256/0001-70</strong>, doravante denominada <strong>CEGA I.T.</strong>
          </p>
          <p>
            Esta política descreve as práticas de tratamento de dados pessoais realizadas nos canais digitais, website, serviços e integrações operadas pela CEGA I.T., incluindo integrações comerciais e técnicas com <strong>Instagram</strong>, <strong>Meta</strong> e <strong>WhatsApp / WhatsApp Business</strong>.
          </p>

          <div>
            <h2>1. Dados que coletamos</h2>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 10 }}>
              <li>Nome, e-mail e telefone para contato.</li>
              <li>@ de Instagram, identificadores de perfil e histórico de interações em integrações autorizadas.</li>
              <li>Número do WhatsApp e mensagens trocadas em canais de atendimento e automação.</li>
              <li>Metadados técnicos de acesso, navegação e performance do site.</li>
              <li>Registros de atendimento, consentimento e preferências.</li>
              <li>Dados necessários para automação operacional, integrações e prestação de serviços contratados.</li>
            </ul>
          </div>

          <div>
            <h2>2. Finalidades</h2>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 10 }}>
              <li>Atender contatos e solicitações nos canais de comunicação da CEGA I.T.</li>
              <li>Executar integrações autorizadas com Meta, Instagram, WhatsApp e plataformas conectadas.</li>
              <li>Atendimento comercial, operação de onboarding, suporte e prestação de serviços.</li>
              <li>Registro de histórico para controle, segurança, qualidade e melhoria de operação.</li>
              <li>Prevenção de fraude, abuso e incidentes de segurança.</li>
            </ul>
          </div>

          <div>
            <h2>3. Papéis de tratamento</h2>
            <p>A CEGA I.T. pode atuar como <strong>controladora</strong> quando define finalidades e meios do tratamento de dados em seus próprios serviços e canais.</p>
            <p>Pode atuar como <strong>operadora</strong> quando processa dados em nome de clientes ou controladores, respeitando instruções contratuais, limites de finalidade e LGPD.</p>
          </div>

          <div>
            <h2>4. Compartilhamento e suboperação</h2>
            <p>Dados podem ser compartilhados com fornecedores de infraestrutura, CRM, automação, atendimento, analytics, provedores de e-mail, segurança e plataformas de terceiros necessárias à prestação do serviço.</p>
          </div>

          <div>
            <h2>5. Cookies e tecnologias semelhantes</h2>
            <p>Podem ser utilizados cookies, logs e recursos similares para funcionamento, segurança e melhoria da experiência.</p>
          </div>

          <div>
            <h2>6. Transferência internacional de dados</h2>
            <p>Alguns serviços e plataformas podem envolver processamento em outros países. Sempre adotamos cuidados para que as transferências observem a legislação aplicável.</p>
          </div>

          <div>
            <h2>7. Retenção</h2>
            <p>Dados são mantidos pelo prazo necessário às finalidades informadas, obrigações legais e contratos, ou até atendimento das regras de exclusão e retenção interna.</p>
          </div>

          <div>
            <h2>8. Uso de automação e IA</h2>
            <p>Podem ser utilizadas ferramentas de automação, sistemas operacionais e inteligência artificial para triagem, organização de atendimento, classificação de mensagens e apoio à operação. Em casos de necessidade operacional, o processo pode envolver armazenamento de histórico e dados de conversa.</p>
          </div>

          <div>
            <h2>9. Seus direitos</h2>
            <p>Nos termos da LGPD, o titular pode solicitar confirmação, acesso, correção, bloqueio, oposição e, quando aplicável, eliminação de dados.</p>
          </div>

          <div>
            <h2>10. Contato de privacidade</h2>
            <p><strong>CEGA I.T.</strong></p>
            <p>CNPJ: 33.333.256/0001-70</p>
            <p>E-mail: <a href="mailto:carlos.araujo@cegait.com.br">carlos.araujo@cegait.com.br</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}

function DataDeletionPage() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container-xl">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Exclusão de dados</div>
          <h1>Instruções para exclusão de dados pessoais</h1>
          <p className="lead">Última atualização: 17 de maio de 2026</p>
        </div>
      </section>

      <section className="section">
        <div className="container-xl" style={{ display: 'grid', gap: 20, fontSize: 16, lineHeight: 1.7, color: 'var(--cegait-gray-700)' }}>
          <p>
            A CEGA I.T. respeita os direitos dos titulares e permite a solicitação de exclusão de dados pessoais tratados nos serviços, integrações e automações sob sua responsabilidade.
          </p>
          <div>
            <h2>Como solicitar</h2>
            <p>Envie solicitação para <a href="mailto:carlos.araujo@cegait.com.br">carlos.araujo@cegait.com.br</a> com o assunto:</p>
            <p style={{ fontWeight: 700 }}>Exclusão de dados - Instagram/WhatsApp</p>
            <p>Informe, sempre que possível:</p>
            <ul style={{ paddingLeft: 20, display: 'grid', gap: 10 }}>
              <li>nome completo;</li>
              <li>e-mail de contato;</li>
              <li>@ de Instagram utilizado;</li>
              <li>número de WhatsApp;</li>
              <li>canal pelo qual houve a interação;</li>
              <li>descrição objetiva da solicitação.</li>
            </ul>
          </div>

          <div>
            <h2>Prazo de resposta</h2>
            <p>Respondemos em até <strong>15 dias úteis</strong> após a validação da solicitação.</p>
          </div>

          <div>
            <h2>Limitações</h2>
            <p>Podemos negar ou postergar a exclusão quando houver obrigação legal, execução contratual, exercício regular de direitos, prevenção de fraude, segurança da informação ou manutenção de registros técnicos indispensáveis.</p>
            <p>
              Quando a exclusão integral não for possível, comunicamos a justificativa e as medidas técnicas adotadas.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============ CONTATO ============
function ContatoPage() {
  return (
    <div className="page-enter">
      <section className="page-hero">
        <div className="container-xl">
          <div className="eyebrow" style={{ marginBottom: 20 }}>Contato</div>
          <h1>Bora conversar<br/>sobre seu processo?</h1>
          <p className="lead">Em 20 minutos, sem compromisso, a gente entende seu cenário e indica onde IA pode devolver horas já na primeira semana.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-xl">
          <div className="contact-grid">
            <a className="contact-card" href="https://wa.me/5521969358719?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20CEGA%20Agentics%20e%20gostaria%20de%20conversar." target="_blank" rel="noopener noreferrer">
              <div className="ic">{Ic.wa}</div>
              <div className="cap">Canal preferido</div>
              <div className="v">WhatsApp</div>
              <div style={{ fontSize: 14, color: 'var(--cegait-gray-500)' }}>Fale direto com a gente: (21) 96935-8719 — respondemos em horário comercial</div>
              <div style={{ marginTop: 'auto', fontSize: 12, fontWeight: 700, color: 'var(--cegait-blue-700)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 8 }}>Abrir WhatsApp {Ic.arrow}</div>
            </a>
            <a className="contact-card" href="mailto:contato@cegait.com.br">
              <div className="ic">{Ic.mail}</div>
              <div className="cap">E-mail</div>
              <div className="v">contato@cegait.com.br</div>
              <div style={{ fontSize: 14, color: 'var(--cegait-gray-500)' }}>Para propostas, RFPs e conversas mais longas</div>
              <div style={{ marginTop: 'auto', fontSize: 12, fontWeight: 700, color: 'var(--cegait-blue-700)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: 8 }}>Enviar e-mail {Ic.arrow}</div>
            </a>
          </div>
        </div>
      </section>

      <ContactForm/>
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ nome: '', empresa: '', processo: '', volume: '20-100' });
  const [sent, setSent] = useState(false);
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const ctx = `Olá, sou ${form.nome} da ${form.empresa}. Processo que quero automatizar: ${form.processo}. Volume aproximado: ${form.volume}.`;
    window.open(`https://wa.me/5521969358719?text=${encodeURIComponent(ctx)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  };
  return (
    <section className="section" style={{ background: 'var(--cegait-blue-700)' }}>
      <div className="container-xl">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }} className="form-grid">
          <div>
            <div className="eyebrow on-dark" style={{ marginBottom: 20 }}>Prefere preencher?</div>
            <h2 className="section-title" style={{ color: 'white', marginBottom: 24 }}>Conte seu cenário em 4 campos.</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, lineHeight: 1.5, maxWidth: '40ch' }}>Ao enviar, abrimos o WhatsApp já com o contexto preenchido. Ou envie por email para <a href="mailto:contato@cegait.com.br" style={{ color: 'white', textDecoration: 'underline' }}>contato@cegait.com.br</a>.</p>
          </div>
          <form onSubmit={submit} style={{ background: 'white', padding: 36, display: 'grid', gap: 20 }}>
            {['nome', 'empresa'].map(k => (
              <div key={k}>
                <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--cegait-gray-500)', display: 'block', marginBottom: 8 }}>{k === 'nome' ? 'Seu nome' : 'Empresa'}</label>
                <input required value={form[k]} onChange={upd(k)}
                  style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--cegait-gray-200)', background: 'white', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--cegait-blue-700)' }}/>
              </div>
            ))}
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--cegait-gray-500)', display: 'block', marginBottom: 8 }}>Qual processo consome mais tempo?</label>
              <textarea required rows={3} value={form.processo} onChange={upd('processo')}
                placeholder="ex: conciliação de notas, atendimento de 1º nível, triagem de e-mails..."
                style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--cegait-gray-200)', background: 'white', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--cegait-blue-700)', resize: 'vertical' }}/>
            </div>
            <div>
              <label style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--cegait-gray-500)', display: 'block', marginBottom: 8 }}>Volume mensal aproximado</label>
              <select value={form.volume} onChange={upd('volume')}
                style={{ width: '100%', padding: '12px 14px', border: '1px solid var(--cegait-gray-200)', background: 'white', fontFamily: 'var(--font-body)', fontSize: 15, color: 'var(--cegait-blue-700)' }}>
                <option>até 20</option>
                <option>20-100</option>
                <option>100-500</option>
                <option>500-2000</option>
                <option>2000+</option>
              </select>
            </div>
            <button type="submit" className="btn btn-ghost" style={{ justifyContent: 'center', marginTop: 8 }}>
              {Ic.wa}<span>{sent ? 'Abrindo WhatsApp…' : 'Entre em contato'}</span>
            </button>
            <a
              href={`mailto:contato@cegait.com.br?subject=Automa%C3%A7%C3%A3o%20com%20IA&body=${encodeURIComponent(`Olá, sou ${form.nome} da ${form.empresa}.\n\nProcesso que quero automatizar: ${form.processo}\nVolume aproximado: ${form.volume}`)}`}
              className="btn btn-ghost"
              style={{ justifyContent: 'center' }}
            >
              {Ic.mail}<span>Preferir enviar por email</span>
            </a>
          </form>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { ServicosPage, CasesPage, SobrePage, ContatoPage, PrivacyPolicyPage, DataDeletionPage, ROICalculator });
