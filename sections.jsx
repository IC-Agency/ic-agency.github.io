// All major sections for the IC Agency portfolio.

const { useState: useStateS, useEffect: useEffectS, useRef: useRefS } = React;

/* ===================== NAV ===================== */
function Nav({ activeId }) {
  const [open, setOpen] = useStateS(false);
  const [scrolled, setScrolled] = useStateS(false);
  useEffectS(() => {
    const on = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', on, { passive: true });
    on();
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header style={{
      position: 'fixed', top: 16, left: '50%', transform: 'translateX(-50%)',
      width: 'calc(100% - 32px)', maxWidth: 1320,
      zIndex: 50,
      transition: 'all 0.3s ease'
    }}>
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 14px 14px 22px',
        borderRadius: 999,
        background: scrolled ? 'rgba(255,255,255,0.82)' : 'rgba(255,255,255,0.6)',
        border: '1px solid var(--glass-border)',
        boxShadow: scrolled ? '0 10px 36px -18px rgba(24,38,80,0.3)' : '0 6px 24px -18px rgba(24,38,80,0.2)',
        backdropFilter: 'blur(24px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
        transition: 'background 0.3s ease, box-shadow 0.3s ease'
      }}>
        <Logo size={26} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="nav-links">
          {NAV.map((n) =>
          <a key={n.id} href={`#${n.id}`}
          style={{
            fontSize: 14, padding: '10px 16px', borderRadius: 999,
            color: activeId === n.id ? 'var(--text)' : 'var(--muted)',
            background: activeId === n.id ? 'rgba(45,107,255,0.10)' : 'transparent',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text)'}
          onMouseLeave={(e) => {if (activeId !== n.id) e.currentTarget.style.color = 'var(--muted)';}}>
            {n.label}</a>
          )}
        </div>
      </nav>
      <style>{`
        @media (max-width: 880px) { .nav-links { display: none !important; } }
      `}</style>
    </header>);

}

/* ===================== HERO ===================== */
function Hero() {
  return (
    <section id="top" style={{ position: 'relative', paddingTop: 140, paddingBottom: 60, overflow: 'hidden' }} data-comment-anchor="99dc76b9a5-section-70-5">
      {/* Decorative iridescent bloom (right side) */}
      <div aria-hidden style={{
        position: 'absolute', top: '-6%', right: '-10%',
        width: 'min(820px, 64vw)', height: 'min(820px, 64vw)',
        zIndex: 0, pointerEvents: 'none',
        background: 'conic-gradient(from 140deg at 60% 45%, rgba(91,141,239,0.55), rgba(139,108,240,0.5), rgba(236,110,173,0.45), rgba(246,160,106,0.45), rgba(91,141,239,0.55))',
        filter: 'blur(70px)',
        opacity: 0.7,
        borderRadius: '50%',
        WebkitMaskImage: 'radial-gradient(50% 50% at 55% 50%, #000 30%, transparent 72%)',
        maskImage: 'radial-gradient(50% 50% at 55% 50%, #000 30%, transparent 72%)',
        animation: 'auroraFloat 18s ease-in-out infinite alternate'
      }} />
      {/* Soft highlight bloom */}
      <div aria-hidden style={{
        position: 'absolute', top: '30%', right: '6%',
        width: 420, height: 420, borderRadius: '50%', zIndex: 0, pointerEvents: 'none',
        background: 'radial-gradient(50% 50% at 50% 50%, rgba(255,255,255,0.55), transparent 70%)',
        filter: 'blur(34px)',
        animation: 'auroraPulse 8s ease-in-out infinite alternate'
      }} />

      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 40px', position: 'relative', zIndex: 1 }}>
        <Reveal>
          <Eyebrow style={{ marginBottom: 28 }}>IC AGENCY · EST. 2026 · HÀ NỘI</Eyebrow>
        </Reveal>

        <Reveal delay={80}>
          <h1 style={{
            fontSize: 'clamp(54px, 8.6vw, 144px)',
            lineHeight: 0.96,
            letterSpacing: '-0.04em',
            fontWeight: 700,
            margin: 0,
            maxWidth: 1280
          }}>
            We see <span className="serif-i" style={{ fontWeight: 400, color: 'var(--blue-bright)' }}>the real you</span>
          </h1>
        </Reveal>

        <div style={{
          display: 'grid', gridTemplateColumns: '1.1fr 1fr',
          gap: 60, marginTop: 80, alignItems: 'end'
        }} className="hero-grid">
          <Reveal delay={160}>
            <p style={{
              fontSize: 'clamp(18px, 1.4vw, 22px)', lineHeight: 1.45, color: 'var(--muted)',
              maxWidth: 560, margin: 0
            }}>
              <span style={{ color: 'var(--text)' }}>IC Agency</span> là tổ chức tư vấn và quản trị
              thương hiệu cá nhân toàn diện - hoạt động dựa trên sự hội tụ giữa
              <span className="serif-i" style={{ color: 'var(--blue-bright)' }}> công nghệ Trí tuệ nhân tạo </span>
              và <span className="serif-i" style={{ color: 'var(--blue-bright)' }}>giá trị chân thực con người</span>.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 22 }}>
              <div style={{
                display: 'flex', gap: 30, paddingTop: 22,
                borderTop: '1px solid var(--line)', width: '100%', flexWrap: 'wrap'
              }}>
                <HeroStat k="04" v="Chuyên gia core team" />
                <HeroStat k="2" v="Service lines" />
                <HeroStat k="∞" v="AI workflows" />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Slogan strip */}
        <Reveal delay={320}>
          <div style={{
            marginTop: 110,
            padding: '28px 0',
            borderTop: '1px solid var(--line)',
            borderBottom: '1px solid var(--line)',
            overflow: 'hidden',
            position: 'relative'
          }} data-comment-anchor="9ed09ac52a-div-155-11">
            <div style={{
              display: 'flex', gap: 56, whiteSpace: 'nowrap',
              animation: 'marquee 36s linear infinite',
              width: 'max-content'
            }}>
              {Array.from({ length: 2 }).map((_, r) =>
              <div key={r} style={{ display: 'flex', gap: 56, alignItems: 'center' }}>
                  {['Personal Branding', 'Intelligence', 'Connection', 'AI × Human Craft'].
                map((s, i) =>
                <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 56 }}>
                        <span className={i % 2 ? 'serif-i' : ''} style={{
                    fontSize: 'clamp(28px, 3.4vw, 48px)', fontWeight: 500,
                    color: i % 2 ? 'var(--blue-bright)' : 'var(--text)',
                    letterSpacing: '-0.01em'
                  }}>{s}</span>
                        <span style={{ color: 'var(--blue)', fontSize: 18 }}>•</span>
                      </span>
                )}
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 880px) { .hero-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>);

}

function HeroStat({ k, v }) {
  return (
    <div>
      <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em' }}>{k}</div>
      <div className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 4 }}>{v}</div>
    </div>);

}

/* ----- Hero showcase: light beam + 3D scroll-reveal window of real work ----- */
function HeroShowcase() {
  const tiles = [
  { src: 'assets/projects/alina/kelly-01.png', tag: 'Virtual Influencer', name: 'Alina Le · KELLYBUI' },
  { src: 'assets/projects/hong-quyen/post-1.png', tag: 'Expert Branding', name: 'Dược sĩ Hồng Quyên' },
  { src: 'assets/projects/alina/massimo-01.png', tag: 'Campaign', name: 'Alina · Massimo Dutti' }];

  return (
    <div style={{ position: 'relative', marginTop: 96 }}>
      {/* Light beam + blooms */}
      <div aria-hidden style={{ position: 'absolute', left: 0, right: 0, top: -170, height: 560, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{ position: 'absolute', left: '50%', top: 0, transform: 'translateX(-50%)', width: 560, height: 240, background: 'radial-gradient(50% 50% at 50% 0%, rgba(150,195,255,0.5), transparent 72%)', filter: 'blur(18px)' }} />
        <div className="hero-beam" style={{ position: 'absolute', left: '50%', top: -10, transform: 'translateX(-50%)', width: 3, height: 470, background: 'linear-gradient(to bottom, rgba(214,232,255,0.95) 0%, rgba(94,180,255,0.55) 48%, transparent 100%)', boxShadow: '0 0 34px 9px rgba(130,185,255,0.55)' }} />
        <div style={{ position: 'absolute', left: '50%', top: -10, transform: 'translateX(-50%)', width: 200, height: 500, background: 'linear-gradient(to bottom, rgba(94,180,255,0.34), transparent 72%)', filter: 'blur(46px)' }} />
      </div>

      <ScrollReveal3D style={{ position: 'relative', zIndex: 1 }}>
        <div className="glass" style={{
          borderRadius: 20, overflow: 'hidden', position: 'relative',
          boxShadow: '0 50px 130px -44px rgba(30,91,255,0.55), 0 1px 0 rgba(255,255,255,0.14) inset'
        }}>
          {/* window chrome */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 18px', borderBottom: '1px solid var(--line)' }}>
            <div style={{ display: 'flex', gap: 7 }}>
              {['#ff5f57', '#febc2e', '#28c840'].map((c) =>
              <span key={c} style={{ width: 11, height: 11, borderRadius: '50%', background: c, opacity: 0.9 }} />
              )}
            </div>
            <div className="mono" style={{
              margin: '0 auto', fontSize: 12, color: 'var(--muted)', letterSpacing: '0.1em',
              padding: '6px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid var(--line)'
            }}>icagency.vn - Brand Showcase</div>
            <span style={{ width: 52 }} />
          </div>
          {/* reel */}
          <div className="showcase-reel" style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 1fr', gap: 0 }}>
            {tiles.map((t, i) =>
            <figure key={i} style={{
              margin: 0, position: 'relative', height: 'clamp(280px, 34vw, 440px)', overflow: 'hidden',
              borderLeft: i ? '1px solid var(--line)' : 'none'
            }}>
                <img src={t.src} alt={t.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%', display: 'block' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 45%, rgba(5,10,31,0.85) 100%)' }} />
                <figcaption style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
                  <div className="mono" style={{ fontSize: 10, letterSpacing: '0.16em', color: 'var(--blue-bright)', textTransform: 'uppercase' }}>{t.tag}</div>
                  <div style={{ fontSize: 14.5, color: 'var(--text)', marginTop: 4, fontWeight: 500 }}>{t.name}</div>
                </figcaption>
              </figure>
            )}
          </div>
        </div>
      </ScrollReveal3D>

      <style>{`
        .hero-beam { animation: beamPulse 4.5s ease-in-out infinite alternate; }
        @keyframes beamPulse { 0% { opacity: 0.7; } 100% { opacity: 1; } }
        @media (max-width: 880px) {
          .showcase-reel { grid-template-columns: 1fr 1fr !important; }
          .showcase-reel > figure:first-child { grid-column: span 2; }
          .showcase-reel > figure:nth-child(2) { border-left: 0 !important; }
        }
      `}</style>
    </div>);

}

/* ===================== ABOUT ===================== */
/* Glossy app-icon style logo tile for the three brand layers */
function GlossyIcon({ index }) {
  const grads = [
  'linear-gradient(145deg, #4D9BFF 0%, #2D5BEF 55%, #5B3FD6 100%)',
  'linear-gradient(145deg, #A77BFF 0%, #8B5CF6 50%, #EC6EAD 100%)',
  'linear-gradient(145deg, #4D9BFF 0%, #8B6CF0 50%, #EC6EAD 100%)'];

  const shadow = [
  '0 16px 34px -10px rgba(45,91,239,0.6)',
  '0 16px 34px -10px rgba(139,92,246,0.55)',
  '0 16px 34px -10px rgba(139,108,240,0.55)'];

  const glyph = (i) => {
    if (i === 0) {
      // Intelligence - spark / AI
      return (
        <g fill="#fff">
          <path d="M20 7 L22.2 16 L31 18.3 L22.2 20.6 L20 30 L17.8 20.6 L9 18.3 L17.8 16 Z" />
          <circle cx="30.5" cy="9.5" r="2.1" opacity="0.95" />
          <circle cx="9" cy="29" r="1.6" opacity="0.85" />
        </g>);

    }
    if (i === 1) {
      // Connection - nodes
      return (
        <g fill="none" stroke="#fff" strokeWidth="2.1" strokeLinecap="round">
          <line x1="12" y1="14" x2="27" y2="11" />
          <line x1="12" y1="14" x2="24" y2="28" />
          <line x1="27" y1="11" x2="24" y2="28" />
          <circle cx="12" cy="14" r="3.4" fill="#fff" stroke="none" />
          <circle cx="28" cy="11" r="3.4" fill="#fff" stroke="none" />
          <circle cx="24" cy="29" r="3.4" fill="#fff" stroke="none" />
        </g>);

    }
    // I See - eye
    return (
      <g fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 20 C 12 11, 28 11, 34 20 C 28 29, 12 29, 6 20 Z" />
        <circle cx="20" cy="20" r="4.4" fill="#fff" stroke="none" />
      </g>);

  };
  return (
    <div style={{
      position: 'relative', width: 76, height: 76, borderRadius: 20,
      background: grads[index], boxShadow: shadow[index],
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      border: '1px solid rgba(255,255,255,0.4)'
    }}>
      {/* top sheen */}
      <div aria-hidden style={{
        position: 'absolute', inset: 0, borderRadius: 20, pointerEvents: 'none',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.05) 38%, transparent 60%)'
      }} />
      <svg width="40" height="40" viewBox="0 0 40 40" style={{ position: 'relative', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.18))' }}>
        {glyph(index)}
      </svg>
    </div>);

}

function About() {
  return (
    <Section id="about" label="About">
      <SectionHead
        eyebrow="01 - Về chúng tôi"
        title={<>Tổ chức tư vấn<br /></>}
        italic="thương hiệu cá nhân"
        after=" toàn diện."
        max={1040}
        sub={`IC cam kết mọi giải pháp truyền thông đều xuất phát từ sự thấu hiểu bản sắc của khách hàng trước khi áp dụng bất kỳ công cụ kỹ thuật số nào.`} />
      

      {/* Three brand layers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, perspective: '1900px', perspectiveOrigin: '50% 42%' }} className="about-grid">
        {BRAND_LAYERS.map((layer, i) => {
          const tilt = [
          'rotateY(16deg) translateZ(-46px) scale(0.97)',
          'translateZ(28px) scale(1.03)',
          'rotateY(-16deg) translateZ(-46px) scale(0.97)'][
          i];
          return (
            <Reveal key={i} delay={i * 80}>
            <div className="glass brand-layer-card tilt-card" style={{
                padding: '40px 30px 34px', borderRadius: 26,
                height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',
                textAlign: 'center', gap: 18, position: 'relative', overflow: 'hidden',
                transform: tilt, transformOrigin: '50% 50%',
                transition: 'transform 0.5s cubic-bezier(.2,.7,.2,1), box-shadow 0.4s ease, border-color 0.3s ease',
                zIndex: i === 1 ? 2 : 1
              }}>
              {/* soft color wash behind icon */}
              <div aria-hidden style={{
                  position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
                  width: 240, height: 200, pointerEvents: 'none',
                  background: ['radial-gradient(50% 50% at 50% 50%, rgba(61,139,255,0.22), transparent 70%)',
                  'radial-gradient(50% 50% at 50% 50%, rgba(139,92,246,0.22), transparent 70%)',
                  'radial-gradient(50% 50% at 50% 50%, rgba(236,110,173,0.20), transparent 70%)'][i],
                  filter: 'blur(20px)'
                }} />
              <GlossyIcon index={i} />
              <div style={{
                  fontSize: 'clamp(40px, 4vw, 56px)', lineHeight: 1, fontWeight: 800,
                  letterSpacing: '-0.04em', color: 'var(--ink)', position: 'relative'
                }}>{layer.code}</div>
              <div style={{ position: 'relative' }}>
                <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.01em' }}>{layer.title}</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: 6 }}>{layer.sub}</div>
              </div>
              <p style={{ margin: 0, color: 'var(--text)', lineHeight: 1.34, fontSize: 'clamp(17px, 1.5vw, 21px)', fontWeight: 400, letterSpacing: '-0.01em', position: 'relative', maxWidth: 340 }}>{layer.body}</p>
            </div>
          </Reveal>);

        })}
      </div>

      {/* Mission / Vision */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 90 }} className="mv-grid">
        <Reveal>
          <div style={{ borderTop: '1px solid var(--line-strong)', paddingTop: 28 }}>
            <Eyebrow style={{ marginBottom: 18 }} icon="●">Mission</Eyebrow>
            <p style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', lineHeight: 1.32, fontWeight: 400, letterSpacing: '-0.01em', margin: 0 }}>
              Nâng tầm bản sắc nguyên bản và <span className="serif-i" style={{ color: 'var(--blue-bright)' }}>tối ưu hóa sự hiện diện số</span> cho từng khách hàng. Trao quyền để mỗi cá nhân tự kiến tạo tầm ảnh hưởng bền vững.
            </p>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div style={{ borderTop: '1px solid var(--line-strong)', paddingTop: 28 }}>
            <Eyebrow style={{ marginBottom: 18 }} icon="●">Vision</Eyebrow>
            <p style={{ fontSize: 'clamp(22px, 2.2vw, 30px)', lineHeight: 1.32, fontWeight: 400, letterSpacing: '-0.01em', margin: 0 }}>
              Trở thành <span className="serif-i" style={{ color: 'var(--blue-bright)' }}>Agency dẫn đầu</span> tại Việt Nam về quản trị thương hiệu cá nhân đa nền tảng - tiên phong tích hợp Trí tuệ nhân tạo vào quy trình sáng tạo.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Team */}
      <div style={{ marginTop: 90 }}>
        <Eyebrow style={{ marginBottom: 22 }}>Đội ngũ của chúng tôi</Eyebrow>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }} className="team-grid">
          {TEAM.map((m, i) =>
          <Reveal key={i} delay={i * 60}>
              <figure className="team-card" style={{
              position: 'relative', margin: 0, overflow: 'hidden',
              borderRadius: 22, border: '1px solid var(--line)',
              aspectRatio: '3 / 4',
              background: 'linear-gradient(180deg, #EEF1F8, #E6EAF3)',
              transition: 'transform 0.35s ease, border-color 0.25s ease'
            }}>
                <img src={m.photo} alt={m.name}
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: '50% 22%',
                transition: 'transform 0.6s cubic-bezier(.2,.7,.2,1)'
              }} className="team-photo" />
                {/* Bottom gradient for legibility */}
                <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(180deg, transparent 35%, rgba(5,10,31,0.25) 58%, rgba(5,10,31,0.92) 100%)'
              }} />
                {/* Number badge */}
                <span className="mono" style={{
                position: 'absolute', top: 16, left: 16,
                fontSize: 11, color: '#7FD8FF', letterSpacing: '0.18em',
                padding: '5px 9px', borderRadius: 999,
                background: 'rgba(5,10,31,0.55)', backdropFilter: 'blur(8px)',
                border: '1px solid rgba(91,200,255,0.45)'
              }}>0{i + 1}</span>
                <figcaption style={{
                position: 'absolute', left: 18, right: 18, bottom: 18,
                display: 'flex', flexDirection: 'column', gap: 4
              }}>
                  <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em', color: '#FFFFFF', textShadow: '0 1px 12px rgba(0,0,0,0.35)' }}>{m.name}</div>
                  <div style={{ fontSize: 14.5, fontWeight: 600, letterSpacing: '0.01em', color: '#5CC8FF' }}>{m.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </div>

      <style>{`
        .team-card:hover { border-color: var(--blue) !important; transform: translateY(-4px); }
        .team-card:hover .team-photo { transform: scale(1.04); }
      `}</style>

      <style>{`
        .tilt-card:hover { transform: rotateY(0deg) translateZ(40px) scale(1.04) !important; box-shadow: var(--glass-shadow-hover); border-color: var(--glass-border-hover); }
        @media (max-width: 880px) {
          .about-grid, .mv-grid { grid-template-columns: 1fr !important; perspective: none !important; }
          .tilt-card { transform: none !important; }
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 1100px) and (min-width: 881px) {
          .team-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </Section>);

}

/* ===================== SERVICES ===================== */
function ServiceArt({ index }) {
  // Two bespoke editorial SVG compositions, one per service.
  if (index === 0) {
    // Service 01 - Expert Branding: signal / authority / reach
    return (
      <svg viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden>
        <defs>
          <linearGradient id="sa1bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1E5BFF" stopOpacity="0.18" />
            <stop offset="1" stopColor="#06122E" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="sa1core" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#4D8FFF" stopOpacity="0.85" />
            <stop offset="1" stopColor="#4D8FFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft background wash */}
        <rect width="280" height="220" rx="14" fill="url(#sa1bg)" />

        {/* Faint corner ticks */}
        <g stroke="rgba(45,107,255,0.45)" strokeWidth="1" fill="none">
          <path d="M10 10 H22 M10 10 V22" />
          <path d="M270 10 H258 M270 10 V22" />
          <path d="M10 210 H22 M10 210 V198" />
          <path d="M270 210 H258 M270 210 V198" />
        </g>

        {/* Concentric resonance rings */}
        <g fill="none" strokeWidth="0.7">
          <circle cx="140" cy="110" r="22" stroke="rgba(77,143,255,0.85)" />
          <circle cx="140" cy="110" r="42" stroke="rgba(77,143,255,0.55)" />
          <circle cx="140" cy="110" r="64" stroke="rgba(77,143,255,0.35)" strokeDasharray="2 4" />
          <circle cx="140" cy="110" r="88" stroke="rgba(77,143,255,0.22)" strokeDasharray="1 5" />
        </g>

        {/* Center medallion glow + person (the real expert) */}
        <circle cx="140" cy="110" r="22" fill="url(#sa1core)" />
        <g fill="#0E1730" data-comment-anchor="d7e742f427-text-522-9">
          <circle cx="140" cy="104" r="7" />
          <path d="M126 126 C 126 115, 154 115, 154 126 Z" />
        </g>

        {/* Audience dots - variable size, scattered */}
        <g fill="#4D8FFF">
          <circle cx="38" cy="56" r="1.8" opacity="0.85" />
          <circle cx="60" cy="78" r="1.2" opacity="0.55" />
          <circle cx="220" cy="48" r="2.2" opacity="0.9" />
          <circle cx="244" cy="68" r="1.4" opacity="0.6" />
          <circle cx="252" cy="138" r="2" opacity="0.85" />
          <circle cx="36" cy="142" r="1.6" opacity="0.7" />
          <circle cx="50" cy="186" r="2.2" opacity="0.9" />
          <circle cx="84" cy="200" r="1.4" opacity="0.6" />
          <circle cx="234" cy="186" r="1.8" opacity="0.85" />
          <circle cx="200" cy="202" r="1.4" opacity="0.55" />
        </g>

        {/* Bottom voice waveform */}
        <g stroke="rgba(45,107,255,0.55)" strokeWidth="1.2" strokeLinecap="round">
          <line x1="92" y1="186" x2="92" y2="194" />
          <line x1="100" y1="182" x2="100" y2="198" />
          <line x1="108" y1="176" x2="108" y2="204" />
          <line x1="116" y1="180" x2="116" y2="200" />
          <line x1="124" y1="172" x2="124" y2="208" />
          <line x1="132" y1="168" x2="132" y2="212" stroke="#4D8FFF" />
          <line x1="140" y1="164" x2="140" y2="216" stroke="#4D8FFF" />
          <line x1="148" y1="168" x2="148" y2="212" stroke="#4D8FFF" />
          <line x1="156" y1="172" x2="156" y2="208" />
          <line x1="164" y1="180" x2="164" y2="200" />
          <line x1="172" y1="176" x2="172" y2="204" />
          <line x1="180" y1="182" x2="180" y2="198" />
          <line x1="188" y1="186" x2="188" y2="194" />
        </g>
      </svg>);

  }

  // Service 02 - Virtual Influencer: digital persona / wireframe avatar
  return (
    <svg viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: 'auto', display: 'block' }} aria-hidden>
      <defs>
        <linearGradient id="sa2bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E5BFF" stopOpacity="0.15" />
          <stop offset="1" stopColor="#06122E" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sa2face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4D8FFF" stopOpacity="0.75" />
          <stop offset="1" stopColor="#4D8FFF" stopOpacity="0.05" />
        </linearGradient>
        <pattern id="sa2dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.7" fill="rgba(77,143,255,0.35)" />
        </pattern>
      </defs>

      <rect width="280" height="220" rx="14" fill="url(#sa2bg)" />
      <rect x="20" y="36" width="240" height="168" fill="url(#sa2dots)" opacity="0.7" />

      {/* Corner ticks */}
      <g stroke="rgba(45,107,255,0.45)" strokeWidth="1" fill="none">
        <path d="M10 10 H22 M10 10 V22" />
        <path d="M270 10 H258 M270 10 V22" />
        <path d="M10 210 H22 M10 210 V198" />
        <path d="M270 210 H258 M270 210 V198" />
      </g>

      {/* Identification frame */}
      <g stroke="rgba(45,107,255,0.55)" strokeWidth="0.8" fill="none">
        <rect x="86" y="48" width="108" height="144" rx="4" />
        <line x1="86" y1="68" x2="194" y2="68" />
      </g>

      {/* Wireframe avatar - geometric portrait */}
      {/* Head shape */}
      <path d="M140 78
               C 116 78, 100 96, 100 124
               C 100 148, 116 168, 140 168
               C 164 168, 180 148, 180 124
               C 180 96, 164 78, 140 78 Z"
























      fill="url(#sa2face)" stroke="rgba(77,143,255,0.8)" strokeWidth="0.9" data-comment-anchor="7bc541f922-path-607-7" />

      {/* Mesh lines - vertical contour */}
      <g stroke="rgba(45,107,255,0.45)" strokeWidth="0.5" fill="none">
        <path d="M140 78 C 134 100, 134 148, 140 168" />
        <path d="M122 84 C 118 110, 122 150, 128 166" />
        <path d="M158 84 C 162 110, 158 150, 152 166" />
        {/* Horizontal contour */}
        <path d="M104 110 Q 140 116, 176 110" />
        <path d="M104 128 Q 140 134, 176 128" />
        <path d="M108 146 Q 140 152, 172 146" />
      </g>

      {/* Eye markers */}
      <g fill="#4D8FFF">
        <circle cx="124" cy="118" r="2.2" />
        <circle cx="156" cy="118" r="2.2" />
      </g>
      {/* Lip mark */}
      <line x1="130" y1="146" x2="150" y2="146"
      stroke="#4D8FFF" strokeWidth="1.4" strokeLinecap="round" />

      {/* Scanning bar */}
      <g>
        <line x1="86" y1="120" x2="194" y2="120"
        stroke="#4D8FFF" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.8" />
        <rect x="86" y="118" width="108" height="4" fill="#4D8FFF" opacity="0.12" />
      </g>
    </svg>);

}

function Services() {
  return (
    <Section id="services" label="Services" style={{ background: 'linear-gradient(180deg, transparent, rgba(139,108,240,0.06), transparent)' }}>
      <SectionHead
        eyebrow="02 - Dịch vụ"
        title={<>Giải pháp xây dựng<br /></>}
        italic="thương hiệu cá nhân"
        after=" toàn diện."
        max={1040}
        sub="IC tin rằng sự cân bằng hoàn hảo giữa tư duy chiến lược, sự thấu hiểu con người và đổi mới sáng tạo chính là chìa khóa kiến tạo nên những trải nghiệm số lay động, thúc đẩy sự thành công bền vững của thương hiệu cá nhân." />
      

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {SERVICES.map((s, i) =>
        <ServiceCard key={i} s={s} index={i} />
        )}
      </div>
    </Section>);

}

function ServiceCard({ s, index }) {
  const [hover, setHover] = useStateS(false);
  return (
    <Reveal delay={index * 80}>
      <div
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        style={{
          display: 'grid', gridTemplateColumns: '320px 1fr 280px',
          gap: 0,
          borderRadius: 24, overflow: 'hidden',
          borderColor: hover ? 'var(--glass-border-hover)' : 'var(--glass-border)',
          boxShadow: hover ? 'var(--glass-shadow-hover)' : 'var(--glass-shadow)',
          transition: 'border-color 0.3s ease, box-shadow 0.4s ease',
          position: 'relative'
        }}
        className="service-card glass">
        
        <div style={{
          padding: '40px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          borderRight: '1px solid var(--line)', minHeight: 360,
          background: 'linear-gradient(135deg, rgba(30,91,255,0.08), transparent 60%)'
        }}>
          <div>
            <ServiceArt index={index} />
            <div className="mono" style={{ fontSize: 11, color: 'var(--blue-bright)', letterSpacing: '0.2em', marginTop: 22 }}>{s.code}</div>
            <div style={{
              fontSize: 'clamp(28px, 2.6vw, 36px)', lineHeight: 1.05, fontWeight: 500, marginTop: 14, letterSpacing: '-0.02em'
            }}>
              {s.title.split(' ')[0]}<br />
              <span className="serif-i" style={{ fontWeight: 400, color: 'var(--blue-bright)' }}>{s.title.split(' ').slice(1).join(' ')}</span>
            </div>
            <div style={{ marginTop: 14, color: 'var(--muted)', fontSize: 13.5 }}>{s.titleVN}</div>
          </div>
          <div style={{ marginTop: 26 }}>
            <Btn href="#projects" variant="ghost" style={{ fontSize: 13, padding: '11px 18px' }}>Xem case study</Btn>
          </div>
        </div>

        <div style={{ padding: '40px 36px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          <p style={{
            fontSize: 22, lineHeight: 1.35, fontWeight: 400, letterSpacing: '-0.01em', margin: 0,
            color: 'var(--text)'
          }}>{s.lede}</p>
          <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.6, fontSize: 14.5 }}>{s.body}</p>

          {/* Highlight - single showcase image on a vivid backing, OR placeholder tiles */}
          {s.highlightImage ?
          <div style={{ marginTop: 'auto', paddingTop: 14 }}>
              <div className="svc-showcase" style={{
              transition: 'transform 0.4s cubic-bezier(.2,.7,.2,1)'
            }}>
                <img src={s.highlightImage} alt={`${s.title} - showcase`}
              style={{
                display: 'block', width: '100%', height: 'auto',
                filter: 'drop-shadow(0 14px 30px rgba(20,30,80,0.18))'
              }} />
              </div>
            </div> :
          s.highlights &&
          <div style={{ marginTop: 'auto', paddingTop: 14 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                {s.highlights.map((h, k) =>
              <figure key={k} className="svc-highlight" style={{
                margin: 0, borderRadius: 14, overflow: 'hidden', position: 'relative',
                aspectRatio: '4 / 3', background: h.tint,
                boxShadow: '0 10px 24px -12px rgba(45,91,239,0.5)',
                border: '1px solid rgba(255,255,255,0.5)',
                transition: 'transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.3s ease'
              }}>
                    {/* sheen */}
                    <div aria-hidden style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.4) 0%, transparent 45%)'
                }} />
                  </figure>
              )}
              </div>
            </div>
          }
        </div>

        <div style={{ padding: '40px 28px', borderLeft: '1px solid var(--line)', background: 'rgba(255,255,255,0.02)' }}>
          <Eyebrow style={{ marginBottom: 18 }}>Hạng mục bàn giao</Eyebrow>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {s.items.map((it, j) =>
            <li key={j} style={{ display: 'flex', gap: 10, fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.45 }}>
                <span style={{ color: 'var(--blue-bright)', flexShrink: 0, marginTop: 4 }}>-</span>
                <span>{it}</span>
              </li>
            )}
          </ul>
        </div>

        <style>{`
          .svc-highlight:hover { transform: translateY(-4px); box-shadow: 0 18px 36px -14px rgba(45,91,239,0.6) !important; }
          .svc-showcase:hover { transform: translateY(-4px); }
          @media (max-width: 1100px) {
            .service-card { grid-template-columns: 1fr !important; }
            .service-card > div { border-right: 0 !important; border-left: 0 !important; border-bottom: 1px solid var(--line); }
            .service-card > div:last-child { border-bottom: 0; }
          }
        `}</style>
      </div>
    </Reveal>);

}

/* ===================== PROJECTS ===================== */
function projCover(p) {
  if (p.cover) return p.cover;
  const m = p.media;
  if (!m) return null;
  if (m.coverSrc) return m.base + m.coverSrc;
  if (m.kind === 'lookbook') {
    const f0 = m.lookbook[0].frames;
    const pick = f0.find((f) => f.kind !== 'product' && f.kind !== 'video') || f0[0];
    return m.base + pick.src;
  }
  if (m.groups) return m.base + m.groups[0].items[0].src;
  return null;
}

function Projects() {
  const [openId, setOpenId] = useStateS(null);
  const [lightbox, setLightbox] = useStateS(null);
  const p = openId ? PROJECTS.find((x) => x.id === openId) : null;

  useEffectS(() => {
    document.body.style.overflow = p ? 'hidden' : '';
    return () => {document.body.style.overflow = '';};
  }, [p]);

  return (
    <Section id="projects" label="Our Projects">
      <SectionHead
        eyebrow="03 - Dự án"
        title="Những thương hiệu chúng tôi"
        italic="kiến tạo"
        after="."
        sub="Tập hợp các dự án IC Agency đã đồng hành - từ chuyên gia học thuật đến những thực thể số đại diện thương hiệu." />
      

      {/* Card grid */}
      <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
        {PROJECTS.map((proj, i) =>
        <Reveal key={proj.id} delay={i * 80}>
            <ProjectCard p={proj} onOpen={() => setOpenId(proj.id)} />
          </Reveal>
        )}
      </div>

      {/* Detail modal */}
      {p &&
      <ProjectModal p={p} onClose={() => setOpenId(null)}
      onOpenImg={(item, src) => setLightbox({ src, caption: item.caption, kind: item.kind })} />
      }

      {/* Lightbox (sits above modal) */}
      {lightbox && <Lightbox src={lightbox.src} caption={lightbox.caption} kind={lightbox.kind} onClose={() => setLightbox(null)} />}

      <style>{`
        @media (max-width: 1100px) and (min-width: 781px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 780px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 980px) {
          .case-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>);

}

/* ----- Project card (tile) ----- */
function ProjectCard({ p, onOpen }) {
  const cover = projCover(p);
  const [hover, setHover] = useStateS(false);
  return (
    <article
      onClick={onOpen}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      className="glass"
      style={{
        cursor: 'pointer', borderRadius: 24, overflow: 'hidden',
        borderColor: hover ? 'var(--glass-border-hover)' : 'var(--glass-border)',
        display: 'flex', flexDirection: 'column',
        transition: 'transform 0.4s cubic-bezier(.2,.7,.2,1), border-color 0.3s, box-shadow 0.4s',
        transform: hover ? 'translateY(-6px)' : 'none',
        boxShadow: hover ? 'var(--glass-shadow-hover)' : 'var(--glass-shadow)',
        position: 'relative', height: '100%'
      }}>
      {/* Cover */}
      <div style={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', background: p.coverBg || p.swatch || 'rgba(5,10,31,0.5)' }}>
        {cover ?
        <img src={cover} alt={p.client}
        style={{
          width: '100%', height: '100%', objectFit: p.coverFit || 'cover', objectPosition: p.coverPos || 'center 20%',
          transform: (hover ? 'scale(1.05)' : 'scale(1)') + (p.coverShiftY ? ` translateY(${p.coverShiftY})` : ''),
          transition: 'transform 0.6s cubic-bezier(.2,.7,.2,1)'
        }} /> :

        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            <div style={{ textAlign: 'center', padding: 20 }}>
              <div className="mono" style={{ fontSize: 11, letterSpacing: '0.2em', color: 'rgba(234,241,255,0.7)' }}>{p.service}</div>
              <div className="serif-i" style={{ fontSize: 26, color: '#EAF1FF', marginTop: 8 }}>{p.client.split(' ').slice(-1)[0]}</div>
            </div>
          </div>
        }
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(5,10,31,0.10) 0%, transparent 45%, rgba(8,18,46,0.55) 100%)' }} />
        {/* corner launch button (matches reference ↗) */}
        <span style={{
          position: 'absolute', top: 14, right: 14, width: 40, height: 40, borderRadius: 999,
          background: hover ? '#FFFFFF' : 'rgba(255,255,255,0.9)', color: '#06122E',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17,
          transition: 'all 0.3s', transform: hover ? 'scale(1.08)' : 'none',
          boxShadow: '0 6px 18px -6px rgba(0,0,0,0.5)'
        }}>↗</span>
        {/* service badge */}
        <span className="mono" style={{
          position: 'absolute', top: 16, left: 16, fontSize: 10, letterSpacing: '0.16em',
          padding: '7px 12px', borderRadius: 999, color: '#fff', fontWeight: 600,
          background: 'linear-gradient(120deg, #2D6BFF, #6B4DE6 60%, #C44FA8)',
          boxShadow: '0 6px 18px -8px rgba(45,107,255,0.7)', border: 'none'
        }}>{p.service}</span>
      </div>

      {/* Body */}
      <div style={{ padding: '24px 24px 26px', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="mono" style={{ fontSize: 11, color: 'var(--blue-bright)', letterSpacing: '0.18em' }}>{p.index}</span>
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          <span className="mono" style={{ fontSize: 10, color: 'var(--muted-2)', letterSpacing: '0.12em' }}>{p.field}</span>
        </div>
        <h3 style={{ margin: 0, fontSize: 23, fontWeight: 500, letterSpacing: '-0.01em', lineHeight: 1.15 }}>{p.client}</h3>
        <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14, lineHeight: 1.5, flex: 1 }}>{p.tagline}.</p>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 4,
          color: hover ? 'var(--text)' : 'var(--blue-bright)', fontSize: 14, fontWeight: 500,
          transition: 'color 0.25s'
        }}>
          Xem chi tiết
          <span style={{ transition: 'transform 0.25s', transform: hover ? 'translateX(4px)' : 'none' }}>→</span>
        </span>
      </div>
    </article>);

}

/* ----- Project detail modal ----- */
function ProjectModal({ p, onClose, onOpenImg }) {
  useEffectS(() => {
    const onKey = (e) => {if (e.key === 'Escape') onClose();};
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return ReactDOM.createPortal(
    <div onClick={onClose} className="proj-overlay" style={{
      position: 'fixed', inset: 0, zIndex: 120,
      background: 'rgba(20,28,46,0.5)', backdropFilter: 'blur(8px)',
      display: 'flex', justifyContent: 'center', overflowY: 'auto',
      padding: 'clamp(14px, 4vw, 56px)'
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        position: 'relative', width: '100%', maxWidth: 1180, margin: 'auto',
        background: '#FFFFFF',
        border: '1px solid var(--glass-border)', borderRadius: 28,
        padding: 'clamp(26px, 4vw, 56px)',
        boxShadow: '0 40px 120px -30px rgba(24,38,80,0.38)'
      }}>
        {/* Close */}
        <button onClick={onClose} aria-label="Đóng" style={{
          position: 'absolute', top: 18, right: 18, width: 46, height: 46, borderRadius: 999,
          border: '1px solid var(--line-strong)', background: 'rgba(17,20,28,0.04)', color: 'var(--text)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, cursor: 'pointer',
          transition: 'all 0.2s', zIndex: 5
        }}
        onMouseEnter={(e) => {e.currentTarget.style.background = 'var(--ink)';e.currentTarget.style.borderColor = 'var(--ink)';e.currentTarget.style.color = '#fff';}}
        onMouseLeave={(e) => {e.currentTarget.style.background = 'rgba(17,20,28,0.04)';e.currentTarget.style.borderColor = 'var(--line-strong)';e.currentTarget.style.color = 'var(--text)';}}>
          ✕</button>

        {/* Header strip */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, color: 'var(--blue-bright)', marginBottom: 22, paddingRight: 50 }}>
          <span className="mono" style={{ fontSize: 12, letterSpacing: '0.18em' }}>{p.index} · {p.service}</span>
          <span style={{ flex: 1, height: 1, background: 'var(--line-strong)' }} />
          <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)' }}>{p.field}</span>
        </div>

        <h3 style={{
          fontSize: 'clamp(32px, 4.4vw, 60px)', lineHeight: 1.02, fontWeight: 500,
          letterSpacing: '-0.02em', margin: 0, maxWidth: 900
        }}>
          {p.client}
          <br />
          <span className="serif-i" style={{ fontWeight: 400, color: 'var(--blue-bright)', fontSize: '0.6em' }}>{p.tagline}</span>
        </h3>

        {/* Overview + Results */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 48, marginTop: 36 }} className="case-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.65, fontSize: 16 }} data-comment-anchor="f0d2c05992-p-978-13">{p.overview}</p>
            <ProjBlock label="Thách thức" items={p.challenges} />
            <ProjBlock label="Chiến lược" text={p.strategy} />
            <ProjBlock label="Giải pháp" text={p.solution} />
          </div>
          <div>
            <Eyebrow icon={null} style={{ marginBottom: 18 }}>Kết quả</Eyebrow>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {p.results.map((r, i) =>
              <div key={i} className="glass-soft" style={{
                padding: '20px 22px', borderRadius: 18,
                display: 'flex', alignItems: 'baseline', gap: 18
              }}>
                  <div style={{ fontSize: 34, fontWeight: 500, color: 'var(--blue-bright)', letterSpacing: '-0.02em', width: 150, flexShrink: 0 }}>{r.k}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.4 }}>{r.v}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Gallery - shown in full (no collapse inside the detail view) */}
        <div style={{ marginTop: 56 }}>
          <h3 style={{
            margin: '0 0 22px', fontSize: 'clamp(26px, 3vw, 38px)', fontWeight: 700,
            letterSpacing: '-0.02em', color: 'var(--ink)'
          }}>Thư viện dự án</h3>
          {p.media ?
          <ProjectGallery media={p.media} onOpen={onOpenImg} /> :
          <PlaceholderGallery swatch={p.swatch} client={p.client} heroImg={p.heroImg} heroBg={p.heroBg} onOpen={onOpenImg} />}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ----- Collapsible gallery: shows one cover thumbnail + "Xem thêm" button ----- */
function CollapsibleGallery({ p, onOpen }) {
  const [open, setOpen] = useStateS(false);
  const m = p.media;

  // Placeholder projects (no media) - no collapse needed.
  if (!m) {
    return <PlaceholderGallery swatch={p.swatch} client={p.client} heroImg={p.heroImg} heroBg={p.heroBg} onOpen={onOpen} />;
  }

  // Derive cover image + total count.
  let coverSrc,count = 0;
  if (m.kind === 'lookbook') {
    count = m.lookbook.reduce((a, l) => a + l.frames.length, 0);
    const f0 = m.lookbook[0].frames;
    const pick = f0.find((f) => f.kind !== 'product' && f.kind !== 'video') || f0[0];
    coverSrc = m.base + (m.coverSrc || pick.src);
  } else if (m.groups) {
    count = m.groups.reduce((a, g) => a + g.items.length, 0);
    coverSrc = m.base + (m.coverSrc || m.groups[0].items[0].src);
  }

  if (open) {
    return (
      <div>
        <ProjectGallery media={m} onOpen={onOpen} />
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 40 }}>
          <button onClick={() => setOpen(false)}
          className="gallery-toggle"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            padding: '13px 26px', borderRadius: 999, fontSize: 14, fontWeight: 500,
            border: '1px solid var(--line-strong)', background: 'transparent', color: 'var(--text)',
            cursor: 'pointer', transition: 'all 0.25s ease'
          }}>
            <span>Thu gọn thư viện</span>
            <span style={{
              width: 22, height: 22, borderRadius: 999, display: 'inline-flex',
              alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.08)', fontSize: 12
            }}>↑</span>
          </button>
        </div>
      </div>);

  }

  // Collapsed cover
  return (
    <div>
      <Eyebrow icon="◆" style={{ marginBottom: 14 }}>Thư viện dự án</Eyebrow>
      <div style={{ position: 'relative', borderRadius: 24, overflow: 'hidden' }}>
        {/* stacked-card hint behind */}
        <div aria-hidden style={{
          position: 'absolute', left: 16, right: 16, top: -10, height: 24,
          borderRadius: 16, background: 'rgba(30,91,255,0.10)',
          border: '1px solid var(--line)', zIndex: 0
        }} />
        <div className="cover-card" style={{
          position: 'relative', zIndex: 1,
          borderRadius: 24, overflow: 'hidden',
          border: '1px solid var(--line-strong)',
          height: 'clamp(320px, 46vw, 480px)',
          background: 'rgba(5,10,31,0.5)'
        }}>
          <img src={coverSrc} alt={`${p.client} - thư viện`}
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            objectPosition: 'center 22%', display: 'block',
            transition: 'transform 0.7s cubic-bezier(.2,.7,.2,1)'
          }} className="cover-img" />
          {/* gradient veil */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(5,10,31,0.15) 0%, transparent 30%, rgba(5,10,31,0.45) 70%, rgba(5,10,31,0.92) 100%)'
          }} />
          {/* count badge */}
          <span className="mono" style={{
            position: 'absolute', top: 18, right: 18,
            fontSize: 11, letterSpacing: '0.16em', color: 'var(--text)',
            padding: '7px 12px', borderRadius: 999,
            background: 'rgba(5,10,31,0.6)', backdropFilter: 'blur(8px)',
            border: '1px solid var(--line-strong)'
          }}>
            {String(count).padStart(2, '0')} HÌNH ẢNH
          </span>
          {/* bottom content */}
          <div style={{
            position: 'absolute', left: 0, right: 0, bottom: 0,
            padding: 'clamp(24px, 4vw, 44px)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 20
          }}>
            <div style={{ maxWidth: 460 }}>
              <div style={{
                fontSize: 'clamp(22px, 2.6vw, 32px)', fontWeight: 500,
                letterSpacing: '-0.01em', lineHeight: 1.1
              }}>
                Khám phá toàn bộ <span className="serif-i" style={{ color: 'var(--blue-bright)' }}>sản phẩm</span>
              </div>
              <p style={{ margin: '8px 0 0', color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.5 }}>
                {m.kind === 'lookbook' ?
                'Bộ ảnh & video chiến dịch của thực thể số trên các thương hiệu.' :
                'Nội dung đa nền tảng: video ngắn, thumbnail và bài đăng mạng xã hội.'}
              </p>
            </div>
            <button onClick={() => setOpen(true)}
            className="gallery-cta"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 12,
              padding: '15px 26px', borderRadius: 999, fontSize: 14.5, fontWeight: 500,
              background: 'var(--blue)', color: 'white', cursor: 'pointer',
              border: '1px solid transparent',
              boxShadow: '0 12px 38px -12px rgba(30,91,255,0.6)',
              transition: 'all 0.25s ease', whiteSpace: 'nowrap'
            }}>
              <span>Xem thêm</span>
              <span style={{
                width: 24, height: 24, borderRadius: 999, display: 'inline-flex',
                alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.2)', fontSize: 13
              }}>↓</span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .cover-card:hover .cover-img { transform: scale(1.04); }
        .gallery-cta:hover { background: #3D75FF; }
        .gallery-toggle:hover { background: rgba(255,255,255,0.05); border-color: var(--blue); }
      `}</style>
    </div>);

}

/* ----- Real-media gallery ----- */
function ProjectGallery({ media, onOpen }) {
  if (media.kind === 'lookbook') {
    return <LookbookEditorial media={media} onOpen={onOpen} />;
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
      {/* Cover */}
      {media.cover &&
      <figure style={{ margin: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
            <Eyebrow icon="◆">{media.cover.label || 'Hệ sinh thái kênh'}</Eyebrow>
            <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.14em' }}>COVER</span>
          </div>
          <button onClick={() => onOpen(media.cover, media.base + media.cover.src)}
        style={{
          width: '100%', padding: 0, borderRadius: 24, overflow: 'hidden',
          border: '1px solid var(--line-strong)', cursor: 'zoom-in',
          background: 'rgba(5,10,31,0.4)',
          display: 'block'
        }}>
            <img src={media.base + media.cover.src} alt={media.cover.label}
          style={{ width: '100%', height: 'auto', display: 'block' }} />
          </button>
        </figure>
      }

      {/* Groups */}
      {media.groups.map((g, gi) =>
      <div key={gi}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 14 }}>
            <Eyebrow icon="◆">{g.label}</Eyebrow>
            <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.14em' }}>
              {String(g.items.length).padStart(2, '0')} ITEMS
            </span>
          </div>
          {g.scroll ?
        <div
          onWheel={(e) => {
            const el = e.currentTarget;
            if (el.scrollWidth <= el.clientWidth) return;
            const atStart = el.scrollLeft <= 0;
            const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
            const dy = e.deltaY;
            // Only hijack vertical wheel when there's room to scroll horizontally
            if (dy < 0 && atStart || dy > 0 && atEnd) return;
            el.scrollLeft += dy;
            e.preventDefault();
          }}
          style={{
            display: 'flex', gap: 18, overflowX: 'auto', paddingBottom: 14,
            scrollSnapType: 'x mandatory'
          }} className="scroll-row">
              {g.items.map((it, i) => g.mockup === 'instagram' ?
          <PostCardMockup key={i}
          media={media}
          item={it}
          index={i}
          onClick={() => onOpen(it, media.base + it.src)} /> :


          <button key={i}
          onClick={() => onOpen(it, media.base + it.src)}
          style={{
            flex: '0 0 auto', width: 260, padding: 0, borderRadius: 18, overflow: 'hidden',
            border: '1px solid var(--line)', cursor: 'zoom-in',
            background: 'rgba(5,10,31,0.4)', scrollSnapAlign: 'start',
            aspectRatio: g.aspect || '4 / 5', position: 'relative'
          }}
          className="media-item">
            
                  <img src={media.base + it.src} alt={it.caption}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <span style={{
              position: 'absolute', bottom: 8, left: 8, padding: '5px 9px',
              fontSize: 10, fontFamily: 'var(--mono)', letterSpacing: '0.1em',
              background: 'rgba(5,10,31,0.78)', color: 'white',
              borderRadius: 999, backdropFilter: 'blur(6px)'
            }}>{String(i + 1).padStart(2, '0')}</span>
                </button>
          )}
            </div> :

        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${g.cols || 3}, 1fr)`, gap: 16 }} className={g.cols === 4 ? 'media-grid-4' : 'media-grid-3'}>
              {g.items.map((it, i) =>
          <button key={i}
          onClick={() => onOpen(it, media.base + it.src)}
          style={{
            padding: 0, borderRadius: 18, overflow: 'hidden',
            border: '1px solid var(--line)', cursor: 'zoom-in',
            background: 'rgba(5,10,31,0.4)',
            aspectRatio: g.aspect || '9 / 16',
            position: 'relative'
          }}
          className="media-item">
            
                  <img src={media.base + it.src} alt={it.caption}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </button>
          )}
            </div>
        }
        </div>
      )}

      <style>{`
        .scroll-row { scrollbar-width: thin; scrollbar-color: #4D8FFF rgba(255,255,255,0.10); padding-bottom: 18px; }
        .scroll-row::-webkit-scrollbar { height: 10px; }
        .scroll-row::-webkit-scrollbar-track { background: rgba(255,255,255,0.08); border-radius: 99px; }
        .scroll-row::-webkit-scrollbar-thumb { background: linear-gradient(90deg, #2D6BFF, #6B4DE6); border-radius: 99px; border: 2px solid transparent; background-clip: padding-box; }
        .scroll-row::-webkit-scrollbar-thumb:hover { background: linear-gradient(90deg, #4D8FFF, #8B5CF6); background-clip: padding-box; }
        .media-item { transition: transform 0.3s ease, border-color 0.2s ease; }
        .media-item:hover { transform: translateY(-3px); border-color: var(--blue) !important; }
        .ig-mock { transition: transform 0.3s ease, box-shadow 0.3s ease; }
        .ig-mock:hover { transform: translateY(-4px); box-shadow: 0 36px 80px -22px rgba(30,91,255,0.5), 0 0 0 1px rgba(77,143,255,0.4) !important; }
        @media (max-width: 980px) {
          .media-grid-4 { grid-template-columns: repeat(3, 1fr) !important; }
        }
        @media (max-width: 720px) {
          .media-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
          .media-grid-4 { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>);

}

/* ----- Editorial lookbook (Alina-style) - cream panel with vertical "looks" ----- */
function LookbookEditorial({ media, onOpen }) {
  return (
    <div style={{
      borderRadius: 28, overflow: 'hidden',
      background: 'linear-gradient(180deg, #F4EFE6 0%, #EAE2D2 100%)',
      color: '#1B1815',
      padding: 'clamp(28px, 4vw, 64px) clamp(20px, 3.5vw, 56px)',
      position: 'relative',
      boxShadow: '0 30px 80px -30px rgba(0,0,0,0.5), inset 0 0 0 1px rgba(255,255,255,0.6)'
    }}>
      {/* Cover head */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
        borderBottom: '1px solid rgba(27,24,21,0.18)', paddingBottom: 22, marginBottom: 36,
        flexWrap: 'wrap', gap: 16
      }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.28em', color: '#7a6f5f', textTransform: 'uppercase' }}>
            ◆ Lookbook · Vol. 01
          </div>
          <div style={{
            fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1, fontWeight: 500,
            letterSpacing: '-0.025em', marginTop: 10
          }}>
            Alina
          </div>
        </div>
      </div>

      {/* Brand collaborations */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 64 }}>
        {media.lookbook.map((look, i) =>
        <LookRow key={look.id} look={look} index={i} media={media} onOpen={onOpen} />
        )}
      </div>

      {/* Footer mark */}
      <div className="mono" style={{
        marginTop: 56, paddingTop: 22, borderTop: '1px solid rgba(27,24,21,0.18)',
        display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
        fontSize: 11, letterSpacing: '0.22em', color: '#7a6f5f', textTransform: 'uppercase'
      }}>
        <span>Alina · KOL AI · IC Agency</span>
        <span>Quiet Luxury · Minimalist · Soft Coquette</span>
      </div>

      <style>{`
        .look-frame { transition: transform 0.4s cubic-bezier(.2,.7,.2,1), box-shadow 0.3s ease; }
        .look-frame:hover { transform: translateY(-4px); box-shadow: 0 18px 40px -12px rgba(27,24,21,0.35) !important; }
      `}</style>
    </div>);

}

/* ----- Image frame with cursor-tracking magnifier (used inside lookbook) ----- */
function ImageFrame({ src, alt, fit = 'cover' }) {
  const ref = useRefS(null);
  const [zoom, setZoom] = useStateS(null);
  const disable = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(hover: none), (max-width: 880px)').matches;

  function handleMove(e) {
    if (disable || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    // Clamp inside the image so the lens stays visible right up to the edges.
    const x = Math.max(0, Math.min(e.clientX - r.left, r.width));
    const y = Math.max(0, Math.min(e.clientY - r.top, r.height));
    setZoom({
      clientX: e.clientX,
      clientY: e.clientY,
      bgX: x / r.width * 100,
      bgY: y / r.height * 100,
      imgW: r.width,
      imgH: r.height
    });
  }
  function handleEnter(e) {handleMove(e);}
  function handleLeave() {setZoom(null);}

  const SIZE = 200;
  const natural = fit === 'natural';

  return (
    <div ref={ref}
    onMouseEnter={handleEnter}
    onMouseMove={handleMove}
    onMouseLeave={handleLeave}
    style={{ width: '100%', height: natural ? 'auto' : '100%', position: 'relative', display: 'block' }}>
      
      <img src={src} alt={alt}
      style={{ width: '100%', height: natural ? 'auto' : '100%', objectFit: natural ? 'fill' : 'cover', display: 'block', userSelect: 'none' }}
      draggable={false} />
      {zoom && ReactDOM.createPortal(
        <div aria-hidden style={{
          position: 'fixed',
          left: zoom.clientX - SIZE / 2,
          top: zoom.clientY - SIZE / 2,
          width: SIZE, height: SIZE,
          borderRadius: '50%',
          border: '2.5px solid rgba(255,255,255,0.98)',
          boxShadow: '0 18px 50px rgba(0,0,0,0.45), 0 0 0 1px rgba(0,0,0,0.18), inset 0 0 0 1px rgba(0,0,0,0.12)',
          backgroundImage: `url(${src})`,
          backgroundSize: `${zoom.imgW * 2.6}px ${zoom.imgH * 2.6}px`,
          backgroundPosition: `${zoom.bgX}% ${zoom.bgY}%`,
          backgroundRepeat: 'no-repeat',
          backgroundColor: '#fff',
          pointerEvents: 'none',
          zIndex: 210
        }}>
          {/* crosshair dot */}
          <div style={{
            position: 'absolute', left: '50%', top: '50%',
            width: 6, height: 6, marginLeft: -3, marginTop: -3,
            borderRadius: '50%', background: 'rgba(255,255,255,0.95)',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.45)'
          }} />
        </div>,
        document.body
      )}
    </div>);

}

function LookRow({ look, index, media, onOpen }) {
  const frames = look.frames;
  // Detect a "product" frame - render it smaller as a reference thumbnail at the start of the row.
  // Otherwise fall back to the previous "anchor + 2 supporting" layout.
  const hasProduct = frames.some((f) => f.kind === 'product');
  const productFrame = hasProduct ? frames.find((f) => f.kind === 'product') : null;
  const mainFrames = hasProduct ? frames.filter((f) => f.kind !== 'product') : frames;

  // Grid columns:
  //  - With product:   0.55fr  +  N equal-fr columns
  //  - Without:        1.3fr | 1fr | 1fr  (original)
  const gridCols = hasProduct ?
  `0.55fr ${mainFrames.map(() => '1fr').join(' ')}` :
  '1.3fr 1fr 1fr';

  const renderFrame = (f, fi, opts = {}) => {
    const isVideo = f.kind === 'video';
    const srcUrl = media.base + f.src;
    const posterUrl = f.poster ? media.base + f.poster : null;
    const shadow = opts.small ?
    '0 6px 18px -8px rgba(27,24,21,0.22)' :
    '0 14px 32px -12px rgba(27,24,21,0.28)';
    return (
      <button key={fi}
      onClick={() => onOpen(f, srcUrl)}
      className="look-frame"
      style={{
        padding: 0, border: 0, background: '#fff', cursor: 'zoom-in',
        overflow: 'hidden', borderRadius: 4,
        aspectRatio: '4 / 5',
        boxShadow: shadow,
        position: 'relative'
      }}>
        {isVideo ?
        <>
            <video
            src={srcUrl}
            poster={posterUrl || undefined}
            autoPlay muted loop playsInline preload="metadata"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          
            {/* play-state badge */}
            <span className="mono" style={{
            position: 'absolute', top: 12, left: 12,
            fontSize: 10, letterSpacing: '0.22em', color: '#fff',
            padding: '5px 9px', borderRadius: 999,
            background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)',
            display: 'inline-flex', alignItems: 'center', gap: 6
          }}>
              <span style={{
              width: 6, height: 6, borderRadius: '50%',
              background: '#ff4d4d',
              boxShadow: '0 0 8px rgba(255,77,77,0.8)'
            }} />
              REEL
            </span>
          </> :

        <ImageFrame src={srcUrl} alt={f.caption} />
        }
        {opts.small &&
        <span className="mono" style={{
          position: 'absolute', top: 8, left: 8,
          fontSize: 9, letterSpacing: '0.22em', color: '#3a342c',
          padding: '4px 7px', borderRadius: 2,
          background: 'rgba(255,255,255,0.92)',
          border: '1px solid rgba(27,24,21,0.12)'
        }}>
            REF · ORIGINAL
          </span>
        }
      </button>);

  };

  return (
    <article>
      {/* Brand header */}
      <header style={{
        display: 'grid', gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'end', gap: 24, marginBottom: 20,
        paddingBottom: 14, borderBottom: '1px solid rgba(27,24,21,0.14)'
      }} className="brand-head">
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: '0.28em', color: '#7a6f5f' }}>
            CAMPAIGN {String(index + 1).padStart(2, '0')}
          </div>
          <h4 style={{
            fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: 1, fontWeight: 500,
            letterSpacing: '-0.02em', margin: '6px 0 0',
            textTransform: look.name === 'KELLYBUI' || look.name === 'COS' ? 'uppercase' : 'none'
          }}>
            {look.name}
          </h4>
        </div>
        <p className="serif-i" style={{
          fontSize: 'clamp(15px, 1.2vw, 18px)', color: '#3a342c',
          margin: 0, maxWidth: 520, lineHeight: 1.45
        }}>
          {look.desc}
        </p>
        <div className="mono" style={{
          fontSize: 11, letterSpacing: '0.18em', color: '#7a6f5f',
          textTransform: 'uppercase', whiteSpace: 'nowrap'
        }}>
          {look.mood}
        </div>
      </header>

      {/* Image row */}
      <div style={{
        display: 'grid', gridTemplateColumns: gridCols,
        gap: 'clamp(10px, 1.2vw, 18px)',
        alignItems: 'start'
      }} className="brand-row-grid">
        {hasProduct &&
        <div style={{ paddingTop: 'clamp(20px, 4vw, 60px)' }}>
            {renderFrame(productFrame, 'p', { small: true })}
          </div>
        }
        {mainFrames.map((f, fi) => renderFrame(f, fi))}
      </div>

      {/* Captions row */}
      <div className="mono" style={{
        display: 'grid', gridTemplateColumns: gridCols,
        gap: 'clamp(10px, 1.2vw, 18px)', marginTop: 10,
        fontSize: 10, letterSpacing: '0.16em', color: '#7a6f5f', textTransform: 'uppercase'
      }} className="brand-row-grid">
        {hasProduct && <span>{productFrame.caption}</span>}
        {mainFrames.map((f, fi) => <span key={fi}>{f.caption}</span>)}
      </div>

      <style>{`
        @media (max-width: 880px) {
          .brand-head { grid-template-columns: 1fr !important; gap: 8px !important; }
          .brand-row-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </article>);

}

/* ----- Placeholder gallery (for projects without media) ----- */
function PlaceholderGallery({ swatch, client, heroImg, heroBg, onOpen }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 6 }}>
        <Eyebrow icon="◆">Showoff sản phẩm</Eyebrow>
        {!heroImg && <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.14em' }}>COMING SOON</span>}
      </div>
      {heroImg ?
        <button onClick={() => onOpen && onOpen({ caption: client }, heroImg)}
          className="media-item"
          style={{
            padding: 0, border: 0, cursor: 'zoom-in', borderRadius: 24, overflow: 'hidden',
            background: heroBg || '#FFFFFF', display: 'block', width: '100%',
            boxShadow: '0 24px 60px -30px rgba(24,38,80,0.4)', border: '1px solid var(--line)',
          }}>
          <img src={heroImg} alt={`Hero shot - ${client}`}
            style={{ width: '100%', height: 'auto', display: 'block' }} />
        </button>
        :
        <>
          <Placeholder label={`Hero shot - ${client}`} aspect="16/9" swatch={swatch} style={{ borderRadius: 24, minHeight: 360 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="media-grid-3">
            <Placeholder label="Visual detail · 01" aspect="9/16" swatch={swatch} style={{ borderRadius: 18 }} />
            <Placeholder label="Visual detail · 02" aspect="9/16" swatch={swatch} style={{ borderRadius: 18 }} />
            <Placeholder label="Visual detail · 03" aspect="9/16" swatch={swatch} style={{ borderRadius: 18 }} />
          </div>
        </>
      }
    </div>);

}

/* ----- Instagram-style post card mockup ----- */
function PostCardMockup({ media, item, index, onClick }) {
  return (
    <div style={{
      flex: '0 0 auto', width: 300,
      borderRadius: 16, overflow: 'hidden',
      background: '#ffffff',
      color: '#111',
      boxShadow: '0 24px 50px -28px rgba(24,38,80,0.3), 0 0 0 1px rgba(17,20,28,0.05)',
      scrollSnapAlign: 'start',
      display: 'flex', flexDirection: 'column',
      fontFamily: 'var(--sans)'
    }}
    className="ig-mock">
      
      {/* Header */}
      <header style={{
        padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 10
      }}>
        <img src={media.base + media.avatar} alt=""
        style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover', flexShrink: 0, background: '#eee' }} />
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, flex: 1, minWidth: 0 }}>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: '#111', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {media.username}
          </span>
          <span style={{ fontSize: 11, color: '#666', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {media.location}
          </span>
        </div>
        <span style={{ color: '#999', fontSize: 18, letterSpacing: 2 }}>···</span>
      </header>

      {/* Post image */}
      <button onClick={onClick}
      style={{
        padding: 0, border: 0, background: '#f3f3f3', cursor: 'zoom-in',
        display: 'block', width: '100%'
      }}>
        <img src={media.base + item.src} alt={item.caption}
        style={{ width: '100%', height: 'auto', display: 'block' }} />
      </button>

      {/* Footer actions */}
      <footer style={{
        padding: '10px 14px 12px', display: 'flex', alignItems: 'center', gap: 14,
        color: '#111'
      }}>
        <IgIcon kind="heart" />
        <IgIcon kind="comment" />
        <IgIcon kind="share" />
        <span style={{ flex: 1 }} />
        <IgIcon kind="bookmark" />
      </footer>
    </div>);

}

function IgIcon({ kind }) {
  const props = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (kind === 'heart')
  return <svg {...props}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>;
  if (kind === 'comment')
  return <svg {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /></svg>;
  if (kind === 'share')
  return <svg {...props}><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>;
  if (kind === 'bookmark')
  return <svg {...props}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
  return null;
}
function Lightbox({ src, caption, kind, onClose }) {
  useEffectS(() => {
    const onKey = (e) => {if (e.key === 'Escape') onClose();};
    document.addEventListener('keydown', onKey);
    return () => {document.removeEventListener('keydown', onKey);};
  }, []);
  return ReactDOM.createPortal(
    <div onClick={onClose}
    style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(2,5,18,0.92)',
      backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 40,
      animation: 'fadeUp 0.25s ease'
    }}>
      <button onClick={onClose} aria-label="Close" style={{
        position: 'absolute', top: 24, right: 24, width: 44, height: 44, borderRadius: '50%',
        border: '1px solid var(--line-strong)', background: 'rgba(13,27,69,0.6)',
        color: 'white', fontSize: 20, cursor: 'pointer'
      }}>×</button>
      <figure onClick={(e) => e.stopPropagation()}
      style={{ margin: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, maxWidth: '90vw', maxHeight: '90vh' }}>
        {kind === 'video' ?
        <video src={src} controls autoPlay loop playsInline
        style={{ maxWidth: '100%', maxHeight: '82vh', borderRadius: 14, boxShadow: '0 20px 80px rgba(0,0,0,0.5)', background: '#000' }} /> :

        <img src={src} alt={caption} style={{ maxWidth: '100%', maxHeight: '82vh', objectFit: 'contain', borderRadius: 14, boxShadow: '0 20px 80px rgba(0,0,0,0.5)' }} />
        }
        {caption && <figcaption className="mono" style={{ fontSize: 12, color: 'var(--muted)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>{caption}</figcaption>}
      </figure>
    </div>,
    document.body
  );
}

function ProjBlock({ label, text, items }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--blue-bright)', marginBottom: 8 }}>{label}</div>
      {text && <p style={{ margin: 0, color: 'var(--text)', lineHeight: 1.55, fontSize: 15 }}>{text}</p>}
      {items &&
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map((it, i) =>
        <li key={i} style={{ display: 'flex', gap: 10, color: 'var(--text)', lineHeight: 1.55, fontSize: 15 }} data-comment-anchor="cfc9418d51-li-1649-9">
              {items.length > 1 && <span style={{ color: 'var(--blue-bright)', flexShrink: 0 }}>•</span>}
              <span>{it}</span>
            </li>
        )}
        </ul>
      }
    </div>);

}

/* ===================== INSIGHT ===================== */
function Insight() {
  return (
    <Section id="insight" label="Insight" style={{ paddingTop: 60 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'end', marginBottom: 50 }} className="insight-head">
        <SectionHead
          eyebrow="04 - Góc nhìn"
          title="Mới nhất về"
          italic="thương hiệu cá nhân"
          after="."
          sub="Quan điểm, phương pháp luận và những bài học IC Agency rút ra trong hành trình kiến tạo bản sắc số." />
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 50 }}>
          <Btn variant="ghost">Xem tất cả bài viết</Btn>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }} className="insight-grid">
        {INSIGHTS.map((it, i) =>
        <Reveal key={i} delay={i * 80}>
            <article className="glass" style={{
            borderRadius: 22, overflow: 'hidden',
            display: 'flex', flexDirection: 'column', height: '100%',
            transition: 'border-color 0.3s ease, box-shadow 0.4s ease, transform 0.4s cubic-bezier(.2,.7,.2,1)', cursor: 'pointer'
          }}
          onMouseEnter={(e) => {e.currentTarget.style.borderColor = 'var(--glass-border-hover)';e.currentTarget.style.boxShadow = 'var(--glass-shadow-hover)';e.currentTarget.style.transform = 'translateY(-5px)';}}
          onMouseLeave={(e) => {e.currentTarget.style.borderColor = 'var(--glass-border)';e.currentTarget.style.boxShadow = 'var(--glass-shadow)';e.currentTarget.style.transform = 'none';}}>
            
              <Placeholder label={it.tag} aspect="16/10" style={{ borderRadius: 0, border: 0 }} swatch={`linear-gradient(135deg, hsl(${224 + i * 16}, 78%, ${72 - i * 5}%), hsl(${280 + i * 14}, 70%, ${82 - i * 4}%))`} />
              <div style={{ padding: '24px 22px', display: 'flex', flexDirection: 'column', gap: 14, flex: 1 }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--blue-bright)', letterSpacing: '0.18em' }}>{it.tag}</div>
                <h3 style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 500, letterSpacing: '-0.01em' }}>{it.title}</h3>
                <div className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', marginTop: 'auto' }}>{it.meta}</div>
              </div>
            </article>
          </Reveal>
        )}
      </div>

      {/* Process strip */}
      <div style={{ marginTop: 110 }}>
        <SectionHead
          eyebrow="Quy trình IC"
          title="Bốn bước -"
          italic="từ thấu hiểu"
          after=" đến hiện diện."
          max={900} />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid var(--line-strong)' }} className="process-grid">
          {PROCESS.map((p, i) =>
          <Reveal key={i} delay={i * 80}>
              <div style={{
              padding: '32px 24px',
              borderRight: i < PROCESS.length - 1 ? '1px solid var(--line)' : 'none',
              minHeight: 220,
              display: 'flex', flexDirection: 'column', gap: 16
            }}>
                <div className="mono" style={{ fontSize: 11, color: 'var(--blue-bright)', letterSpacing: '0.2em' }}>{p.step}</div>
                <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: '-0.01em' }}>
                  <span className="serif-i" style={{ color: 'var(--blue-bright)', fontWeight: 400 }}>{p.title}</span>
                </div>
                <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.55, fontSize: 14 }}>{p.body}</p>
              </div>
            </Reveal>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .insight-head, .insight-grid, .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>);

}

/* ===================== CONTACT ===================== */
function Contact() {
  const [form, setForm] = useStateS({ name: '', email: '', phone: '', service: 'expert', message: '' });
  const [submitted, setSubmitted] = useStateS(false);
  const [errors, setErrors] = useStateS({});

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Bạn quên điền tên rồi.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = 'Email chưa hợp lệ.';
    if (!form.message.trim()) errs.message = 'Hãy chia sẻ ngắn về dự án.';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <Section id="contact" label="Contact">
        <div className="glass" style={{
          maxWidth: 720, margin: '0 auto', textAlign: 'center',
          padding: '60px 30px', borderRadius: 28
        }}>
          <div style={{ fontSize: 56, color: 'var(--blue-bright)' }}>◆</div>
          <h2 style={{ fontSize: 'clamp(34px, 4vw, 52px)', fontWeight: 500, letterSpacing: '-0.02em', margin: '20px 0 12px' }}>
            Cảm ơn, <span className="serif-i" style={{ color: 'var(--blue-bright)' }}>{form.name.split(' ').slice(-1)[0]}</span>.
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: 17, lineHeight: 1.5, maxWidth: 460, margin: '0 auto 30px' }}>
            Đội ngũ IC Agency sẽ liên hệ lại trong vòng 24 giờ tới qua <span style={{ color: 'var(--text)' }}>{form.email}</span>.
          </p>
          <Btn onClick={() => {setSubmitted(false);setForm({ name: '', email: '', phone: '', service: 'expert', message: '' });}} variant="ghost">Gửi yêu cầu khác</Btn>
        </div>
      </Section>);

  }

  return (
    <Section id="contact" label="Contact">
      <div style={{ display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 60 }} className="contact-grid">
        <Reveal>
          <div>
            <Eyebrow style={{ marginBottom: 22 }}>04 - Liên hệ</Eyebrow>
            <h2 style={{ fontSize: 'clamp(44px, 6vw, 84px)', lineHeight: 1.0, letterSpacing: '-0.03em', fontWeight: 500, margin: 0, textWrap: 'balance' }}>
              Sẵn sàng kể <span className="serif-i" style={{ color: 'var(--blue-bright)', fontWeight: 400 }}>câu chuyện</span> của bạn.
            </h2>

            <div style={{ marginTop: 50, display: 'flex', flexDirection: 'column', gap: 22 }}>
              <ContactRow label="Địa chỉ" value="96A, Trần Phú, Hà Đông, Hà Nội" />
              <ContactRow label="Email" value="hello@icagency.vn" link="mailto:hello@icagency.vn" />
              <ContactRow label="Hotline" value="(+84) 123 456 789" link="tel:+84123456789" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="glass" style={{
            padding: '36px 32px', borderRadius: 24,
            display: 'flex', flexDirection: 'column', gap: 22
          }}>
          <Eyebrow icon="◆">Get started - tư vấn miễn phí</Eyebrow>

          <Field label="Họ và tên" error={errors.name}>
            <input value={form.name} onChange={onChange('name')} placeholder="Nguyễn Văn A" style={inputStyle} />
          </Field>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Field label="Email" error={errors.email}>
              <input type="email" value={form.email} onChange={onChange('email')} placeholder="you@brand.vn" style={inputStyle} />
            </Field>
            <Field label="Số điện thoại">
              <input value={form.phone} onChange={onChange('phone')} placeholder="(+84) ..." style={inputStyle} />
            </Field>
          </div>
          <Field label="Dịch vụ quan tâm">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { v: 'expert', l: 'Expert Branding' },
                { v: 'virtual', l: 'Virtual Expert Branding' },
                { v: 'both', l: 'Cả hai · cần tư vấn' }].
                map((opt) =>
                <button type="button" key={opt.v}
                onClick={() => setForm((f) => ({ ...f, service: opt.v }))}
                style={{
                  padding: '10px 16px', borderRadius: 999, fontSize: 13.5,
                  border: '1px solid ' + (form.service === opt.v ? 'var(--blue)' : 'var(--line-strong)'),
                  background: form.service === opt.v ? 'rgba(30,91,255,0.15)' : 'transparent',
                  color: form.service === opt.v ? 'var(--text)' : 'var(--muted)',
                  transition: 'all 0.2s'
                }}>
                  {opt.l}</button>
                )}
            </div>
          </Field>
          <Field label="Chia sẻ về dự án" error={errors.message}>
            <textarea value={form.message} onChange={onChange('message')} placeholder="Bạn đang ở đâu trong hành trình thương hiệu? Mục tiêu trong 6–12 tháng tới?" rows={4} style={{ ...inputStyle, resize: 'vertical', minHeight: 110 }} />
          </Field>

          <button type="submit" style={{
              marginTop: 6,
              padding: '16px 24px', borderRadius: 999,
              background: 'var(--blue)', color: 'white',
              fontWeight: 500, fontSize: 15,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#3D75FF'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--blue)'}>
              
            <span>Gửi yêu cầu tư vấn</span>
            <span style={{ width: 28, height: 28, borderRadius: 999, background: 'white', color: 'var(--blue)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>→</span>
          </button>
        </form>
        </Reveal>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>);

}

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid var(--glass-border)',
  borderRadius: 12,
  color: 'var(--text)',
  outline: 'none',
  fontSize: 15,
  transition: 'border-color 0.2s, background 0.2s'
};

function Field({ label, error, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span className="mono" style={{ fontSize: 11, color: error ? '#FF7A8A' : 'var(--muted-2)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
        {label}{error && ` - ${error}`}
      </span>
      {children}
    </label>);

}

function ContactRow({ label, value, link }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, borderTop: '1px solid var(--line)', paddingTop: 18 }}>
      <span className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>{label}</span>
      {link ? <a href={link} style={{ fontSize: 18, color: 'var(--text)', textDecoration: 'none' }}>{value}</a> : <span style={{ fontSize: 18 }}>{value}</span>}
    </div>);

}

/* ===================== FOOTER ===================== */
function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', marginTop: 80, padding: '60px 0 40px', position: 'relative' }}>
      <div style={{ maxWidth: 1320, margin: '0 auto', padding: '0 40px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'clamp(20px, 3vw, 48px)',
          marginBottom: 40, flexWrap: 'wrap'
        }}>
          <img src="assets/ic-icon-ink.png" alt=""
          style={{
            height: 'clamp(80px, 14vw, 200px)'
          }} />
          <div style={{
            fontSize: 'clamp(60px, 12vw, 200px)', fontWeight: 600,
            letterSpacing: '0.04em', lineHeight: 0.9, color: 'var(--text)',
            textTransform: 'uppercase',
            display: 'inline-flex', alignItems: 'baseline', gap: 'clamp(10px, 1.5vw, 24px)'
          }}>
            <span>IC</span>
            <span className="iris-text" style={{ opacity: 0.95 }}>AGENCY</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30, paddingTop: 40, borderTop: '1px solid var(--line)' }} className="footer-grid">
          <div>
            <Logo size={22} />
            <p style={{ marginTop: 18, fontSize: 13, color: 'var(--muted)', lineHeight: 1.55 }}>
              We see the real you.
            </p>
          </div>
          <FooterCol title="Navigate" items={NAV.map((n) => ({ label: n.label, href: `#${n.id}` }))} />
          <FooterCol title="Services" items={[
          { label: 'Expert Branding', href: '#services' },
          { label: 'Virtual Expert Branding', href: '#services' }]
          } />
          <FooterCol title="Contact" items={[
          { label: 'hello@icagency.vn', href: 'mailto:hello@icagency.vn' },
          { label: '(+84) 123 456 789', href: 'tel:+84123456789' },
          { label: '96A Trần Phú, Hà Đông, Hà Nội' }]
          } />
        </div>
        <div style={{
          marginTop: 50, paddingTop: 22, borderTop: '1px solid var(--line)',
          display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12,
          color: 'var(--muted-2)', fontSize: 12
        }} className="mono">
          <div>© 2026 IC AGENCY · ALL RIGHTS RESERVED</div>
          <div>BUILT WITH AI × HUMAN CRAFT · MADE IN HANOI</div>
        </div>
      </div>
      <style>{`
        @media (max-width: 880px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </footer>);

}

function FooterCol({ title, items }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 11, color: 'var(--muted-2)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 18 }}>{title}</div>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((it, i) =>
        <li key={i}>
            {it.href ? <a href={it.href} style={{ fontSize: 14, color: 'var(--text)' }}>{it.label}</a> : <span style={{ fontSize: 14, color: 'var(--muted)' }}>{it.label}</span>}
          </li>
        )}
      </ul>
    </div>);

}

Object.assign(window, { Nav, Hero, About, Services, Projects, Insight, Contact, Footer });