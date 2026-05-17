// Animated neural-network hero canvas — extends the logo mark into a breathing mesh.
// 3 input -> 5 hidden -> 3 hidden -> 1 output, with animated signals traveling edges.

function NeuralHero() {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W = 0, H = 0, DPR = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      canvas.width = W * DPR; canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Network layers
    const layers = [3, 5, 3, 1];
    const buildNodes = () => {
      const nodes = [];
      const padX = W * 0.12;
      const usableW = W - padX * 2;
      layers.forEach((count, li) => {
        const x = padX + (usableW * li) / (layers.length - 1);
        for (let i = 0; i < count; i++) {
          const y = H * (0.2 + 0.6 * (i / Math.max(1, count - 1)));
          nodes.push({ x, y, li, i, r: li === layers.length - 1 ? 10 : 5, base: { x, y } });
        }
      });
      return nodes;
    };
    let nodes = buildNodes();

    // Build edges (fully connected between successive layers)
    const buildEdges = () => {
      const edges = [];
      let startIdx = 0;
      for (let l = 0; l < layers.length - 1; l++) {
        const a = startIdx;
        const b = startIdx + layers[l];
        const c = startIdx + layers[l] + layers[l + 1];
        for (let i = a; i < b; i++) {
          for (let j = b; j < c; j++) {
            edges.push({ a: i, b: j, phase: Math.random() });
          }
        }
        startIdx = b;
      }
      return edges;
    };
    let edges = buildEdges();

    // signal pulses — travel along random edges
    const pulses = [];
    const spawnPulse = () => {
      if (pulses.length > 14) return;
      pulses.push({
        edge: edges[Math.floor(Math.random() * edges.length)],
        t: 0,
        speed: 0.35 + Math.random() * 0.4,
      });
    };

    // re-layout on any resize
    const relayout = () => { nodes = buildNodes(); edges = buildEdges(); };
    let lastW = W;
    const checkSize = () => { if (Math.abs(W - lastW) > 2) { relayout(); lastW = W; } };

    let t0 = performance.now();
    let lastSpawn = 0;

    const draw = (t) => {
      const dt = (t - t0) / 1000; t0 = t;
      checkSize();
      ctx.clearRect(0, 0, W, H);

      // gentle node sway
      nodes.forEach((n, i) => {
        const sway = Math.sin(t / 1400 + i * 0.8) * 3;
        n.x = n.base.x + Math.cos(i) * sway * 0.3;
        n.y = n.base.y + sway;
      });

      // Edges (base lines)
      ctx.strokeStyle = 'rgba(10,60,100,0.12)';
      ctx.lineWidth = 1;
      edges.forEach(e => {
        const a = nodes[e.a], b = nodes[e.b];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      // Spawn pulses
      if (t - lastSpawn > 180) { spawnPulse(); spawnPulse(); lastSpawn = t; }

      // Draw pulses
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.t += p.speed * dt;
        if (p.t >= 1) { pulses.splice(i, 1); continue; }
        const a = nodes[p.edge.a], b = nodes[p.edge.b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;

        // trail
        const trail = 8;
        for (let k = 0; k < trail; k++) {
          const tp = Math.max(0, p.t - k * 0.015);
          const tx = a.x + (b.x - a.x) * tp;
          const ty = a.y + (b.y - a.y) * tp;
          ctx.fillStyle = `rgba(10,60,100,${0.35 * (1 - k / trail)})`;
          ctx.beginPath();
          ctx.arc(tx, ty, 2 - k * 0.15, 0, Math.PI * 2);
          ctx.fill();
        }
        // head
        ctx.fillStyle = 'rgba(10,60,100,1)';
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(10,60,100,0.15)';
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes
      nodes.forEach(n => {
        const isOut = n.li === layers.length - 1;
        const isIn = n.li === 0;
        ctx.fillStyle = isOut ? '#0A3C64' : (isIn ? '#0A3C64' : '#fff');
        ctx.strokeStyle = '#0A3C64';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        if (!isIn && !isOut) ctx.stroke();

        // subtle breathing halo on output
        if (isOut) {
          const rad = n.r + 8 + Math.sin(t / 500) * 3;
          ctx.strokeStyle = `rgba(10,60,100,${0.2 + Math.sin(t / 500) * 0.1})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => { cancelAnimationFrame(rafRef.current); ro.disconnect(); };
  }, []);

  return (
    <div className="hero-canvas-wrap">
      <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      {/* Corner labels — the "input -> output" story */}
      <div style={{ position: 'absolute', top: 8, left: 0, fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--cegait-gray-500)', fontFamily: 'var(--font-mono)' }}>Dados &amp; eventos</div>
      <div style={{ position: 'absolute', top: 8, right: 0, fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--cegait-gray-500)', fontFamily: 'var(--font-mono)' }}>Ação automatizada</div>
      <div style={{ position: 'absolute', bottom: 8, left: 0, right: 0, textAlign: 'center', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--cegait-blue-700)', fontFamily: 'var(--font-mono)' }}>agente IA em tempo real</div>
    </div>
  );
}

// ---- Rolling ticker of agent activity ----
function AgentTicker() {
  const items = [
    'agente.faturamento: 42 notas reconciliadas',
    'agente.atendimento: 18 conversas resolvidas no 1º contato',
    'agente.suporte: 7 chamados triados e priorizados',
    'agente.rh: 12 currículos classificados',
    'agente.compras: 3 cotações comparadas automaticamente',
    'rag.base-docs: 126 perguntas respondidas com fonte',
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % items.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="agent-ticker" aria-live="polite">
      <div className="pulse"></div>
      <div key={idx} style={{ animation: 'fadeIn 300ms' }}>
        <span style={{ color: 'var(--cegait-blue-700)', fontWeight: 700 }}>» </span>
        {items[idx]}
      </div>
    </div>
  );
}

Object.assign(window, { NeuralHero, AgentTicker });
