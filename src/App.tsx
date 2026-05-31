import "./HomePage.css";

const skills = [
  { icon: "⬛", label: "TypeScript" },
  { icon: "🟦", label: "React" },
  { icon: "🟩", label: "Node.js" },
  { icon: "🟥", label: "Rust" },
  { icon: "🟪", label: "PostgreSQL" },
  { icon: "🟨", label: "Three.js" },
];

const projects = [
  {
    id: "01",
    title: "PIXEL_QUEST",
    desc: "A retro dungeon crawler built in WebGL. Procedurally generated levels, 200+ item types.",
    tags: ["WebGL", "TypeScript", "Rust"],
    color: "var(--green)",
  },
  {
    id: "02",
    title: "DATA_FORGE",
    desc: "Real-time data pipeline visualizer. Processes 1M+ events/sec with live graph rendering.",
    tags: ["React", "D3", "Kafka"],
    color: "var(--blue)",
  },
  {
    id: "03",
    title: "NEON_VAULT",
    desc: "Encrypted notes app with zero-knowledge architecture. End-to-end encrypted on the client.",
    tags: ["Node.js", "Crypto", "SQLite"],
    color: "var(--pink)",
  },
];

export default function HomePage() {
  return (
    <div className="px-root">
      {/* Scanline overlay */}
      <div className="px-scanlines" aria-hidden="true" />

      {/* Grid background */}
      <div className="px-grid" aria-hidden="true" />

      {/* NAV */}
      <nav className="px-nav">
        <span className="px-logo">
          <span className="px-cursor">▶</span> DEV.EXE
        </span>
        <ul className="px-nav-links">
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#work">WORK</a></li>
          <li><a href="#contact">CONTACT</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <header className="px-hero" id="about">
        <div className="px-hero-sprite" aria-hidden="true">
          <div className="px-sprite">
            {/* Pixel art character made from divs */}
            <div className="sp-row">
              <div /><div /><div className="px-w" /><div className="px-w" /><div className="px-w" /><div /><div />
            </div>
            <div className="sp-row">
              <div /><div className="px-w" /><div className="px-s" /><div className="px-s" /><div className="px-s" /><div className="px-w" /><div />
            </div>
            <div className="sp-row">
              <div /><div className="px-w" /><div className="px-w" /><div className="px-e" /><div className="px-w" /><div className="px-w" /><div />
            </div>
            <div className="sp-row">
              <div /><div /><div className="px-w" /><div className="px-w" /><div className="px-w" /><div /><div />
            </div>
            <div className="sp-row">
              <div className="px-w" /><div className="px-g" /><div className="px-g" /><div className="px-g" /><div className="px-g" /><div className="px-g" /><div className="px-w" />
            </div>
            <div className="sp-row">
              <div /><div className="px-g" /><div /><div className="px-g" /><div /><div className="px-g" /><div />
            </div>
            <div className="sp-row">
              <div /><div className="px-b" /><div /><div /><div /><div className="px-b" /><div />
            </div>
            <div className="sp-row">
              <div /><div className="px-b" /><div /><div /><div /><div className="px-b" /><div />
            </div>
          </div>
          <div className="px-shadow" aria-hidden="true" />
        </div>

        <div className="px-hero-text">
          <p className="px-pre">// HELLO WORLD</p>
          <h1 className="px-heading">
            <span className="px-name">ALEX</span>
            <br />
            <span className="px-name dim">MERCER</span>
          </h1>
          <p className="px-subtitle">
            <span className="px-tag green">FULL-STACK DEV</span>
            <span className="px-tag blue">GAME ARCHITECT</span>
          </p>
          <p className="px-bio">
            I build things that live at the intersection of performance and play.
            8-bit aesthetics, 64-bit engineering.
          </p>
          <div className="px-btns">
            <a href="#work" className="px-btn primary">▶ VIEW WORK</a>
            <a href="#contact" className="px-btn ghost">✉ HIRE ME</a>
          </div>
        </div>

        <div className="px-hero-stats">
          <div className="px-stat">
            <span className="px-num">47</span>
            <span className="px-label">PROJECTS</span>
          </div>
          <div className="px-divider" />
          <div className="px-stat">
            <span className="px-num">6</span>
            <span className="px-label">YRS EXP</span>
          </div>
          <div className="px-divider" />
          <div className="px-stat">
            <span className="px-num">∞</span>
            <span className="px-label">COFFEE</span>
          </div>
        </div>
      </header>

      {/* SKILLS */}
      <section className="px-skills">
        <h2 className="px-section-title">
          <span className="px-bracket">[</span> LOADOUT <span className="px-bracket">]</span>
        </h2>
        <div className="px-skill-grid">
          {skills.map((s) => (
            <div className="px-skill-card" key={s.label}>
              <span className="px-skill-icon">{s.icon}</span>
              <span className="px-skill-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-projects" id="work">
        <h2 className="px-section-title">
          <span className="px-bracket">[</span> MISSIONS <span className="px-bracket">]</span>
        </h2>
        <div className="px-project-list">
          {projects.map((p) => (
            <article className="px-project-card" key={p.id} style={{ "--accent": p.color } as React.CSSProperties}>
              <div className="px-proj-id">{p.id}</div>
              <div className="px-proj-body">
                <h3 className="px-proj-title">{p.title}</h3>
                <p className="px-proj-desc">{p.desc}</p>
                <div className="px-proj-tags">
                  {p.tags.map((t) => (
                    <span className="px-proj-tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <a href="#" className="px-proj-link">▶ PLAY</a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-contact" id="contact">
        <h2 className="px-section-title">
          <span className="px-bracket">[</span> CONTACT <span className="px-bracket">]</span>
        </h2>
        <div className="px-contact-box">
          <p className="px-contact-prompt">
            <span className="blink">█</span> READY PLAYER ONE?
          </p>
          <p className="px-contact-sub">Drop a message — I respond within 24h.</p>
          <a href="mailto:alex@mercer.dev" className="px-btn primary large">
            ✉ alex@mercer.dev
          </a>
          <div className="px-socials">
            <a href="#">GH</a>
            <a href="#">TW</a>
            <a href="#">LI</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-footer">
        <span>© 2026 ALEX.EXE</span>
        <span className="blink">▮</span>
        <span>MADE WITH ❤ + ☕</span>
      </footer>
    </div>
  );
}