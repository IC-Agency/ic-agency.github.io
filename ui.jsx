// Small reusable primitives for the IC Agency site.

const { useState, useEffect, useRef } = React;

/* ---------- Logo ---------- */
function Logo({ size = 28, withWordmark = true, color = 'var(--text)' }) {
  return (
    <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
      <img
        src="assets/ic-icon-ink.png"
        alt="IC Agency"
        style={{
          height: size, width: 'auto',
        }}
      />
      {withWordmark && (
        <span style={{
          fontFamily: 'var(--sans)',
          fontWeight: 600,
          fontSize: Math.max(13, size * 0.5),
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color,
          display: 'inline-flex', alignItems: 'baseline', gap: 6,
        }}>
          <span>IC</span><span style={{ opacity: 0.5 }}>AGENCY</span>
        </span>
      )}
    </a>
  );
}

/* ---------- Eyebrow / small mono label ---------- */
function Eyebrow({ children, icon = '◆', color = 'var(--blue-bright)', style }) {
  return (
    <div className="mono" style={{
      display: 'inline-flex', alignItems: 'center', gap: icon ? 8 : 0,
      fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
      color, ...style,
    }}>
      {icon && <span style={{ fontSize: 9, transform: 'translateY(-1px)' }}>{icon}</span>}
      <span>{children}</span>
    </div>
  );
}

/* ---------- Button ---------- */
function Btn({ children, variant = 'primary', href, onClick, icon = true, style }) {
  const [hover, setHover] = useState(false);
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: 12,
    padding: '14px 22px',
    borderRadius: 999,
    fontSize: 14, fontWeight: 500, letterSpacing: '0.01em',
    border: '1px solid transparent',
    transition: 'all 0.25s ease',
    cursor: 'pointer',
    ...style,
  };
  const variants = {
    primary: {
      background: hover ? '#262C38' : 'var(--ink)',
      color: 'white',
      boxShadow: hover ? '0 14px 36px -12px rgba(17,20,28,0.45)' : '0 6px 18px -10px rgba(17,20,28,0.35)',
    },
    ghost: {
      background: hover ? 'rgba(17,20,28,0.04)' : 'rgba(255,255,255,0.7)',
      color: 'var(--text)',
      border: '1px solid var(--line-strong)',
    },
    light: {
      background: hover ? '#F2F5FF' : 'white',
      color: '#11141C',
      border: '1px solid var(--line)',
    },
  };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} onClick={onClick}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ ...base, ...variants[variant] }}>
      <span>{children}</span>
      {icon && (
        <span style={{
          display: 'inline-flex', width: 22, height: 22, borderRadius: 999,
          alignItems: 'center', justifyContent: 'center',
          background: variant === 'primary' ? 'rgba(255,255,255,0.2)' : (variant === 'light' ? 'rgba(0,0,0,0.08)' : 'rgba(17,20,28,0.08)'),
          transform: hover ? 'translateX(2px)' : 'translateX(0)',
          transition: 'transform 0.25s ease',
          fontSize: 12,
        }}>→</span>
      )}
    </Tag>
  );
}

/* ---------- Section shell ---------- */
function Section({ id, children, style, label }) {
  return (
    <section id={id} data-screen-label={label || id} style={{
      padding: '120px 0',
      position: 'relative',
      ...style,
    }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 40px' }}>
        {children}
      </div>
    </section>
  );
}

/* ---------- Section header (big editorial title) ---------- */
function SectionHead({ eyebrow, title, italic, after, sub, align = 'left', max = 760 }) {
  return (
    <Reveal>
      <header style={{ marginBottom: 64, textAlign: align, maxWidth: max, marginLeft: align === 'center' ? 'auto' : 0, marginRight: align === 'center' ? 'auto' : 0 }}>
        {eyebrow && <Eyebrow style={{ marginBottom: 18 }}>{eyebrow}</Eyebrow>}
        <h2 style={{
          fontSize: 'clamp(38px, 5.5vw, 76px)',
          lineHeight: 1.02,
          fontWeight: 700,
          letterSpacing: '-0.03em',
          margin: 0,
          textWrap: 'balance',
        }}>
          {title}
          {italic && <> <span className="serif-i" style={{ fontWeight: 400, color: 'var(--blue-bright)' }}>{italic}</span></>}
          {after}
        </h2>
        {sub && <p style={{
          marginTop: 22, fontSize: 17, lineHeight: 1.55, color: 'var(--muted)', maxWidth: 660, textWrap: 'balance',
          marginLeft: align === 'center' ? 'auto' : 0, marginRight: align === 'center' ? 'auto' : 0,
        }}>{sub}</p>}
      </header>
    </Reveal>
  );
}

/* ---------- Placeholder image block (for product shots that aren't ready) ---------- */
function Placeholder({ label = 'PRODUCT SHOT', aspect = '4/3', style, swatch }) {
  return (
    <div className="ph" style={{
      aspectRatio: aspect,
      borderRadius: 18,
      background: swatch || undefined,
      ...style,
    }}>
      <span>{label}</span>
    </div>
  );
}

/* ---------- Animated reveal-on-scroll ---------- */
function Reveal({ children, delay = 0, style, distance = 22, duration = 750 }) {
  const ref = useRef(null);
  // Fail-open default: visible. We flip to hidden only once we've confirmed
  // JS is running and we can drive the entrance animation.
  const [seen, setSeen] = useState(true);
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    // Respect prefers-reduced-motion — show instantly, no motion.
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = ref.current.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    // Arm: hide first, then animate in.
    setArmed(true);
    setSeen(false);

    let io;
    if (inView) {
      // Already on screen (e.g. hero on first paint) — play the entrance now,
      // on the next frame so the transition from hidden→shown actually runs.
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => setSeen(true)));
      return () => cancelAnimationFrame(raf);
    }
    // Off-screen — reveal when scrolled into view.
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    }, { threshold: 0.04, rootMargin: '0px 0px -8% 0px' });
    io.observe(ref.current);
    // Safety net: force-show if IO never fires.
    const t = setTimeout(() => setSeen(true), 1600);
    return () => { if (io) io.disconnect(); clearTimeout(t); };
  }, []);
  return (
    <div ref={ref} style={{
      opacity: seen ? 1 : 0,
      transform: seen ? 'translateY(0)' : `translateY(${distance}px)`,
      transition: armed
        ? `opacity ${duration}ms ${delay}ms cubic-bezier(.2,.7,.2,1), transform ${duration + 60}ms ${delay}ms cubic-bezier(.2,.7,.2,1)`
        : 'none',
      willChange: armed ? 'opacity, transform' : 'auto',
      ...style,
    }}>
      {children}
    </div>
  );
}

/* ---------- Scroll-linked 3D reveal (Webflow/Linear-style un-tilt) ---------- */
function ScrollReveal3D({ children, maxTilt = 32, style }) {
  const ref = useRef(null);
  const innerRef = useRef(null);
  useEffect(() => {
    const el = ref.current, inner = innerRef.current;
    if (!el || !inner) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inner.style.transform = 'none'; inner.style.opacity = '1'; return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.96;   // begins revealing when top enters lower viewport
      const end = vh * 0.40;     // fully flat by the time it's in the upper-middle
      let p = (start - r.top) / (start - end);
      p = Math.max(0, Math.min(1, p));
      const ease = 1 - Math.pow(1 - p, 3); // easeOutCubic
      const rotX = (1 - ease) * maxTilt;
      const scale = 0.88 + ease * 0.12;
      const ty = (1 - ease) * 46;
      inner.style.transform = `rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(3)}) translateY(${ty.toFixed(1)}px)`;
      inner.style.opacity = (0.45 + ease * 0.55).toFixed(3);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [maxTilt]);
  return (
    <div ref={ref} style={{ perspective: 1700, perspectiveOrigin: '50% 0%', ...style }}>
      <div ref={innerRef} style={{ transformOrigin: '50% 0%', willChange: 'transform, opacity' }}>
        {children}
      </div>
    </div>
  );
}

Object.assign(window, { Logo, Eyebrow, Btn, Section, SectionHead, Placeholder, Reveal, ScrollReveal3D });
