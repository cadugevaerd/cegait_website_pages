// Tweaks panel + App root

function TweaksPanel({ open, setOpen, tweaks, setTweaks }) {
  const palettes = [
    { name: 'Brand (padrão)', primary: '#0A3C64', deep: '#143868' },
    { name: 'Noir', primary: '#0B0F14', deep: '#1A1F28' },
    { name: 'Ocean', primary: '#0E5C8A', deep: '#164367' },
    { name: 'Forest', primary: '#1F4D3F', deep: '#173B31' },
  ];
  if (!open) return null;
  const upd = (k, v) => {
    const next = { ...tweaks, [k]: v };
    setTweaks(next);
    // persist
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: next }, '*');
  };

  return (
    <div className="tweaks-panel open">
      <h5>
        <span>Tweaks</span>
        <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--cegait-gray-500)', fontSize: 16 }}>×</button>
      </h5>
      <div className="tweak-row">
        <label>Paleta</label>
        <div className="swatch-row">
          {palettes.map(p => (
            <div key={p.name}
              className={`swatch ${tweaks.palette === p.name ? 'active' : ''}`}
              style={{ background: p.primary }}
              title={p.name}
              onClick={() => {
                document.documentElement.style.setProperty('--cegait-blue-700', p.primary);
                document.documentElement.style.setProperty('--cegait-blue-800', p.deep);
                upd('palette', p.name);
              }}
            />
          ))}
        </div>
      </div>
      <div className="tweak-row">
        <label>Intensidade do hero <span>{tweaks.heroIntensity}</span></label>
        <select value={tweaks.heroIntensity} onChange={e => upd('heroIntensity', e.target.value)}>
          <option value="calma">Calma</option>
          <option value="padrao">Padrão</option>
          <option value="intensa">Intensa</option>
        </select>
      </div>
      <div className="tweak-row">
        <label>Estilo do hero copy</label>
        <select value={tweaks.heroCopy} onChange={e => upd('heroCopy', e.target.value)}>
          <option value="operacional">Menos tarefa. Mais operação.</option>
          <option value="direto">IA que trabalha pela sua equipe.</option>
          <option value="provocador">Automatize o que ninguém quer fazer.</option>
        </select>
      </div>
      <div className="tweak-row">
        <label>Mostrar ticker de agentes</label>
        <select value={tweaks.ticker} onChange={e => upd('ticker', e.target.value)}>
          <option value="sim">Sim</option>
          <option value="nao">Não</option>
        </select>
      </div>
    </div>
  );
}

function App() {
  const [tweaksOpen, setTweaksOpen] = useState(false);
  const [tweaks, setTweaks] = useState(window.__TWEAKS || { palette: 'Brand (padrão)', heroIntensity: 'padrao', heroCopy: 'operacional', ticker: 'sim' });

  // Edit-mode protocol
  useEffect(() => {
    const onMsg = (e) => {
      if (!e.data || typeof e.data !== 'object') return;
      if (e.data.type === '__activate_edit_mode') setTweaksOpen(true);
      if (e.data.type === '__deactivate_edit_mode') setTweaksOpen(false);
    };
    window.addEventListener('message', onMsg);
    // apply palette if non-default
    if (tweaks.palette && tweaks.palette !== 'Brand (padrão)') {
      const map = { 'Noir': ['#0B0F14', '#1A1F28'], 'Ocean': ['#0E5C8A', '#164367'], 'Forest': ['#1F4D3F', '#173B31'] };
      const m = map[tweaks.palette];
      if (m) {
        document.documentElement.style.setProperty('--cegait-blue-700', m[0]);
        document.documentElement.style.setProperty('--cegait-blue-800', m[1]);
      }
    }
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);

  return (
    <RouterProvider>
      <AppInner tweaks={tweaks}/>
      <TweaksPanel open={tweaksOpen} setOpen={setTweaksOpen} tweaks={tweaks} setTweaks={setTweaks}/>
    </RouterProvider>
  );
}

function AppInner({ tweaks }) {
  const { route } = useRouter();
  const page = useMemo(() => {
    switch (route) {
      case 'servicos': return <ServicosPage/>;
      case 'cases': return <CasesPage/>;
      case 'sobre': return <SobrePage/>;
      case 'contato': return <ContatoPage/>;
      case 'privacy-policy': return <PrivacyPolicyPage/>;
      case 'data-deletion': return <DataDeletionPage/>;
      default: return <HomePage tweaks={tweaks}/>;
    }
  }, [route, tweaks]);

  // Stamp data-screen-label per page
  useEffect(() => {
    document.body.setAttribute('data-screen-label', route);
  }, [route]);

  return (
    <>
      <Navbar/>
      <main key={route}>{page}</main>
      <Footer/>
      {/* <ChatWidget/> disabled — using WhatsApp link instead */}
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
