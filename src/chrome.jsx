// Navbar + Footer

function Navbar() {
  const { route, nav } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (r) => (e) => { e.preventDefault(); nav(r); setMobileOpen(false); };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${mobileOpen ? 'mobile-open' : ''}`}>
      <div className="container-xl">
        <div className="nav-row">
          <a href="#/home" className="brand" onClick={go('home')}>
            <img src="assets/logo-cega-agentics-trimmed.png" alt="CEGA Agentics"/>
          </a>
          <ul className="nav-links">
            <li><a className={route === 'home' ? 'active' : ''} onClick={go('home')}>Início</a></li>
            <li><a className={route === 'servicos' ? 'active' : ''} onClick={go('servicos')}>Serviços</a></li>
            <li><a className={route === 'cases' ? 'active' : ''} onClick={go('cases')}>Cases</a></li>
            <li><a className={route === 'sobre' ? 'active' : ''} onClick={go('sobre')}>Sobre</a></li>
            <li><a className={route === 'contato' ? 'active' : ''} onClick={go('contato')}>Contato</a></li>
          </ul>
          <a
            href="https://wa.me/5521969358719?text=Ol%C3%A1%2C%20vim%20pelo%20site%20da%20CEGA%20Agentics%20e%20gostaria%20de%20conversar."
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            {Ic.wa}
            <span>Entre em contato</span>
          </a>
          <button className="navbar-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  const { nav } = useRouter();
  const go = (r) => (e) => { e.preventDefault(); nav(r); };
  return (
    <footer className="site">
      <div className="container-xl">
        <div className="footer-grid">
          <div className="brand-col">
            <img src="assets/logo-cega-agentics-white.png" alt="CEGA Agentics"/>
            <p>IA aplicada à sua operação. Automações, agentes e integrações com IA para empresas que querem operar com mais inteligência, menos atrito.</p>
          </div>
          <div>
            <h5>Navegar</h5>
            <ul>
              <li><a onClick={go('home')}>Início</a></li>
              <li><a onClick={go('servicos')}>Serviços</a></li>
              <li><a onClick={go('cases')}>Cases</a></li>
              <li><a onClick={go('sobre')}>Sobre</a></li>
              <li><a onClick={go('contato')}>Contato</a></li>
              <li><a onClick={go('privacy-policy')}>Política de privacidade</a></li>
              <li><a onClick={go('data-deletion')}>Exclusão de dados</a></li>
            </ul>
          </div>
          <div>
            <h5>Soluções</h5>
            <ul>
              <li><a onClick={go('servicos')}>Agentes &amp; workflows</a></li>
              <li><a onClick={go('servicos')}>Chatbots / atendentes</a></li>
              <li><a onClick={go('servicos')}>RAG &amp; base de documentos</a></li>
              <li><a onClick={go('servicos')}>Integrações (ERP/CRM)</a></li>
              <li><a onClick={go('servicos')}>Análise &amp; insights</a></li>
            </ul>
          </div>
          <div>
            <h5>Contato</h5>
            <ul>
              <li><a href="https://wa.me/5521969358719" target="_blank" rel="noopener noreferrer">WhatsApp · (21) 96935-8719</a></li>
              <li><a href="mailto:contato@cegait.com.br">contato@cegait.com.br</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} CEGA Agentics — IA aplicada à sua operação</div>
          <div>CNPJ: 33.333.256-0001/70</div>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Navbar, Footer });
