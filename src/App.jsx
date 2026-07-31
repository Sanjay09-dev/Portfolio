import { useEffect, useState } from "react";

const profileImg = "/profile.jpg";

/* ---------------------------------------------------
   Content — edit these to update the site
--------------------------------------------------- */
const RESUME_FILE = "/resume.pdf";

const NAV = [
  { id: "about", label: "about" },
  { id: "stack", label: "stack" },
  { id: "projects", label: "projects" },
  { id: "contact", label: "contact" },
];

const TERMINAL_LINES = [
  { cmd: "whoami", out: "Gurram Sanjay — Full Stack Developer" },
  { cmd: "stack --list", out: "Java · Spring Boot · React · MySQL" },
  { cmd: "status", out: "Available for work" },
];

const FACTS = [
  ["Role", "Full Stack Developer"],
  ["Focus", "Java · Spring Boot · AI"],
  ["Graduating", "2028"],
  ["Based in", "India"],
];

const STACK = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React"] },
  { group: "Backend", items: ["Java", "Spring Boot", "REST APIs"] },
  { group: "Database", items: ["MySQL"] },
  { group: "Tools", items: ["GitHub", "Power BI", "Excel"] },
  { group: "Problem Solving", items: ["Algorithmic Thinking", "Optimization"] },
];

const PROJECTS = [
  {
    slug: "hospital-management",
    name: "Hospital Management System",
    desc: "Role-based hospital platform with dedicated admin, doctor, and patient dashboards for scheduling, records, and approvals.",
    tags: ["Java", "Spring Boot", "MySQL"],
    code: "https://github.com/Sanjay09-dev",
  },
  {
    slug: "ai-portfolio-builder",
    name: "AI Portfolio Builder",
    desc: "AI-powered tool that generates and improves developer portfolios, with ATS-style scoring to guide edits.",
    tags: ["React", "AI/ML", "REST APIs"],
    code: "https://github.com/Sanjay09-dev",
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio Website",
    desc: "This site — a from-scratch React build focused on clean structure, fast load, and a distinct visual identity.",
    tags: ["React", "JavaScript", "CSS"],
    code: "https://github.com/Sanjay09-dev",
  },
];

const CONTACTS = [
  {
    key: "email",
    label: "gurramsanjay06@gmail.com",
    href: "mailto:gurramsanjay06@gmail.com",
    icon: "mail",
  },
  {
    key: "linkedin",
    label: "linkedin.com/in/sanjay-gurram",
    href: "https://www.linkedin.com/in/sanjay-gurram-984456323",
    icon: "linkedin",
  },
  {
    key: "github",
    label: "github.com/Sanjay09-dev",
    href: "https://github.com/Sanjay09-dev",
    icon: "github",
  },
  {
    key: "phone",
    label: "+91 93461 72421",
    href: "tel:+919346172421",
    icon: "phone",
  },
];

/* ---------------------------------------------------
   Icons — small inline SVGs, no external icon library
--------------------------------------------------- */
function Icon({ name, size = 18 }) {
  const props = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  switch (name) {
    case "mail":
      return (
        <svg {...props}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "linkedin":
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M7 10v7M7 7v.01M12 17v-4.5a2.5 2.5 0 0 1 5 0V17M12 10v7" />
        </svg>
      );
    case "github":
      return (
        <svg {...props}>
          <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2-.2 4-1 4-4.5a3.5 3.5 0 0 0-1-2.5 3.3 3.3 0 0 0-.1-2.5s-.9-.3-3 1a10.2 10.2 0 0 0-5.4 0c-2.1-1.3-3-1-3-1a3.3 3.3 0 0 0-.1 2.5 3.5 3.5 0 0 0-1 2.5c0 3.5 2 4.3 4 4.5-.4.4-.5 1-.5 1.8V21" />
        </svg>
      );
    case "phone":
      return (
        <svg {...props}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2z" />
        </svg>
      );
    case "menu":
      return (
        <svg {...props}>
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      );
    case "close":
      return (
        <svg {...props}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "external":
      return (
        <svg {...props}>
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      );
    default:
      return null;
  }
}

/* ---------------------------------------------------
   Terminal — types out the command lines once on load
--------------------------------------------------- */
function Terminal() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      setRows(TERMINAL_LINES.map((l) => ({ ...l, typedCmd: l.cmd, showOut: true })));
      return;
    }

    let cancelled = false;
    async function run() {
      for (let i = 0; i < TERMINAL_LINES.length; i++) {
        const { cmd, out } = TERMINAL_LINES[i];
        for (let c = 1; c <= cmd.length; c++) {
          if (cancelled) return;
          await new Promise((r) => setTimeout(r, 22));
          setRows((prev) => {
            const next = [...prev];
            next[i] = { cmd, out, typedCmd: cmd.slice(0, c), showOut: false };
            return next;
          });
        }
        await new Promise((r) => setTimeout(r, 250));
        if (cancelled) return;
        setRows((prev) => {
          const next = [...prev];
          next[i] = { cmd, out, typedCmd: cmd, showOut: true };
          return next;
        });
        await new Promise((r) => setTimeout(r, 150));
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="terminal">
      <div className="terminal__bar">
        <span className="dot dot--r" />
        <span className="dot dot--y" />
        <span className="dot dot--g" />
        <span className="terminal__title">sanjay@dev:~</span>
      </div>
      <div className="terminal__body">
        {rows.map((r, i) => (
          <div key={i} className="terminal__row">
            <div className="terminal__line">
              <span className="terminal__prompt">$</span>
              <span>{r.typedCmd}</span>
              {!r.showOut && <span className="caret" />}
            </div>
            {r.showOut && <div className="terminal__out">&gt; {r.out}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------------------------------
   Reveal on scroll
--------------------------------------------------- */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("is-visible");
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");
  useReveal();

  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      <style>{CSS}</style>

      <div className="grid-overlay" aria-hidden="true" />

      <header className="nav">
        <div className="nav__inner">
          <a href="#top" className="nav__brand" onClick={(e) => { e.preventDefault(); go("top"); }}>
            <span className="brand__dot" />
            S. GURRAM
          </a>

          <nav className="nav__links nav__links--desktop">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`nav__link ${active === n.id ? "is-active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(n.id);
                }}
              >
                ~/{n.label}
              </a>
            ))}
            <a className="nav__cta" href={RESUME_FILE} target="_blank" rel="noreferrer">
              Resume
            </a>
          </nav>

          <button
            className="nav__toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>

        {menuOpen && (
          <div className="nav__mobile">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="nav__mobile-link"
                onClick={(e) => {
                  e.preventDefault();
                  go(n.id);
                }}
              >
                ~/{n.label}
              </a>
            ))}
            <a className="nav__cta nav__cta--block" href={RESUME_FILE} target="_blank" rel="noreferrer">
              Resume
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="hero__grid">
            <div className="hero__copy" data-reveal>
              <span className="eyebrow">
                <span className="pulse-dot" /> AVAILABLE FOR WORK
              </span>
              <h1 className="hero__title">
                Building backend systems
                <br />
                that don&rsquo;t fall over.
              </h1>
              <p className="hero__sub">
                Full stack developer focused on Java, Spring Boot, and clean
                REST APIs — with an eye for React front ends and a growing
                interest in AI-driven tools.
              </p>
              <div className="hero__actions">
                <a
                  className="btn btn--primary"
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    go("projects");
                  }}
                >
                  View projects
                </a>
                <a className="btn btn--ghost" href={RESUME_FILE} target="_blank" rel="noreferrer">
                  Download resume
                </a>
              </div>
              <Terminal />
            </div>

            <div className="hero__portrait" data-reveal>
              <div className="frame">
                <span className="frame__corner frame__corner--tl" />
                <span className="frame__corner frame__corner--tr" />
                <span className="frame__corner frame__corner--bl" />
                <span className="frame__corner frame__corner--br" />
                <img src={profileImg} alt="Gurram Sanjay" className="frame__img" />
                <span className="tag tag--top">FULL STACK DEV</span>
                <span className="tag tag--bottom">JAVA · SPRING · REACT</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section">
          <div className="section__head" data-reveal>
            <span className="eyebrow eyebrow--muted">~/about</span>
            <h2 className="section__title">About</h2>
          </div>
          <div className="about__grid" data-reveal>
            <p className="about__text">
              I'm a full stack developer who likes making software that's
              boring in the right way — predictable, easy to reason about,
              and built to hold up under real use. My core stack is Java,
              Spring Boot, SQL, and React, and I'm currently spending time on
              AI-assisted developer tools alongside enterprise application
              patterns.
            </p>
            <dl className="facts">
              {FACTS.map(([k, v]) => (
                <div className="facts__row" key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* STACK */}
        <section id="stack" className="section">
          <div className="section__head" data-reveal>
            <span className="eyebrow eyebrow--muted">~/stack</span>
            <h2 className="section__title">Stack</h2>
          </div>
          <div className="stack__groups" data-reveal>
            {STACK.map((g) => (
              <div className="stack__group" key={g.group}>
                <h3 className="stack__label">{g.group}</h3>
                <div className="chips">
                  {g.items.map((i) => (
                    <span className="chip" key={i}>
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="section__head" data-reveal>
            <span className="eyebrow eyebrow--muted">~/projects</span>
            <h2 className="section__title">Projects</h2>
          </div>
          <div className="projects__grid" data-reveal>
            {PROJECTS.map((p) => (
              <article className="project" key={p.slug}>
                <div className="project__path">~/projects/{p.slug}</div>
                <h3 className="project__name">{p.name}</h3>
                <p className="project__desc">{p.desc}</p>
                <div className="chips chips--sm">
                  {p.tags.map((t) => (
                    <span className="chip chip--sm" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <a className="project__link" href={p.code} target="_blank" rel="noreferrer">
                  View code <Icon name="external" size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section section--contact">
          <div className="section__head" data-reveal>
            <span className="eyebrow eyebrow--muted">~/contact</span>
            <h2 className="section__title">Let&rsquo;s talk</h2>
            <p className="section__sub">
              Open to full stack roles, internships, and interesting builds.
            </p>
          </div>
          <div className="contact__grid" data-reveal>
            {CONTACTS.map((c) => (
              <a
                key={c.key}
                className="contact__card"
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
              >
                <span className="contact__icon">
                  <Icon name={c.icon} />
                </span>
                <span>
                  <span className="contact__key">$ {c.key}</span>
                  <span className="contact__label">{c.label}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Gurram Sanjay</span>
        <span className="footer__status">
          <span className="pulse-dot pulse-dot--sm" /> status: online
        </span>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------
   Styles
--------------------------------------------------- */
const CSS = `
:root{
  --bg:#0A0E14;
  --surface:#10161F;
  --surface-alt:#141B26;
  --border:#212B39;
  --text:#E7ECF2;
  --text-dim:#8D9AAB;
  --accent:#F2A93B;
  --accent-soft:rgba(242,169,59,.12);
  --ok:#3DD68C;
  --font-display:'Space Grotesk', 'Inter', sans-serif;
  --font-mono:'JetBrains Mono', ui-monospace, monospace;
  --font-body:'Inter', sans-serif;
}
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap');

*{margin:0;padding:0;box-sizing:border-box;}
.site{
  background:var(--bg);
  color:var(--text);
  font-family:var(--font-body);
  position:relative;
  overflow-x:hidden;
  min-height:100vh;
}
.site a{color:inherit;text-decoration:none;}
.site h1,.site h2,.site h3{font-family:var(--font-display);}

.grid-overlay{
  position:fixed;inset:0;z-index:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
  background-size:64px 64px;
  -webkit-mask-image:radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 90%);
  mask-image:radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 90%);
}

.eyebrow{
  display:inline-flex;align-items:center;gap:8px;
  font-family:var(--font-mono);font-size:.72rem;letter-spacing:.12em;
  color:var(--accent);text-transform:uppercase;
  border:1px solid var(--border);background:var(--surface);
  padding:6px 12px;border-radius:100px;
}
.eyebrow--muted{color:var(--text-dim);border-color:transparent;background:transparent;padding:0;letter-spacing:.14em;}

.pulse-dot{width:7px;height:7px;border-radius:50%;background:var(--ok);position:relative;flex:none;}
.pulse-dot::after{
  content:'';position:absolute;inset:-4px;border-radius:50%;
  border:1px solid var(--ok);opacity:.5;animation:pulse 2s ease-out infinite;
}
.pulse-dot--sm{width:6px;height:6px;}
@keyframes pulse{0%{transform:scale(.6);opacity:.6;}100%{transform:scale(2.2);opacity:0;}}

/* NAV */
.nav{position:sticky;top:0;z-index:50;background:rgba(10,14,20,.82);backdrop-filter:blur(10px);border-bottom:1px solid var(--border);}
.nav__inner{max-width:1160px;margin:0 auto;padding:16px 24px;display:flex;align-items:center;justify-content:space-between;}
.nav__brand{display:flex;align-items:center;gap:8px;font-family:var(--font-mono);font-weight:600;letter-spacing:.06em;font-size:.9rem;}
.brand__dot{width:8px;height:8px;border-radius:50%;background:var(--accent);}
.nav__links{display:flex;align-items:center;gap:28px;}
.nav__links--desktop{display:none;}
.nav__link{font-family:var(--font-mono);font-size:.82rem;color:var(--text-dim);position:relative;padding:4px 0;transition:color .2s ease;}
.nav__link.is-active,.nav__link:hover{color:var(--text);}
.nav__link.is-active::after{content:'';position:absolute;left:0;right:0;bottom:-4px;height:2px;background:var(--accent);}
.nav__cta{font-family:var(--font-mono);font-size:.8rem;border:1px solid var(--border);padding:8px 16px;border-radius:8px;transition:border-color .2s ease, color .2s ease;}
.nav__cta:hover{border-color:var(--accent);color:var(--accent);}
.nav__toggle{background:none;border:1px solid var(--border);border-radius:8px;padding:8px;color:var(--text);display:flex;}
.nav__mobile{display:flex;flex-direction:column;gap:2px;padding:8px 24px 20px;border-top:1px solid var(--border);}
.nav__mobile-link{font-family:var(--font-mono);font-size:.9rem;padding:12px 4px;color:var(--text-dim);border-bottom:1px solid var(--border);}
.nav__cta--block{margin-top:12px;text-align:center;}

@media(min-width:840px){
  .nav__links--desktop{display:flex;}
  .nav__toggle{display:none;}
}

/* HERO */
.hero{position:relative;z-index:1;max-width:1160px;margin:0 auto;padding:72px 24px 40px;}
.hero__grid{display:grid;gap:56px;align-items:center;}
.hero__title{font-size:clamp(2.1rem,5.4vw,3.4rem);font-weight:700;line-height:1.12;margin:20px 0 18px;letter-spacing:-.01em;}
.hero__sub{color:var(--text-dim);font-size:1.05rem;line-height:1.7;max-width:46ch;margin-bottom:28px;}
.hero__actions{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:36px;}

.btn{font-family:var(--font-mono);font-size:.85rem;padding:13px 22px;border-radius:9px;border:1px solid transparent;display:inline-flex;align-items:center;transition:transform .2s ease, border-color .2s ease, background .2s ease;}
.btn--primary{background:var(--accent);color:#1A1204;font-weight:600;}
.btn--primary:hover{transform:translateY(-2px);}
.btn--ghost{border-color:var(--border);color:var(--text);}
.btn--ghost:hover{border-color:var(--accent);color:var(--accent);}

.terminal{background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden;max-width:460px;box-shadow:0 20px 60px -20px rgba(0,0,0,.6);}
.terminal__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--border);background:var(--surface-alt);}
.dot{width:9px;height:9px;border-radius:50%;}
.dot--r{background:#e5626b;}.dot--y{background:#e6b350;}.dot--g{background:#3DD68C;}
.terminal__title{margin-left:8px;font-family:var(--font-mono);font-size:.72rem;color:var(--text-dim);}
.terminal__body{padding:16px 18px;font-family:var(--font-mono);font-size:.82rem;min-height:130px;}
.terminal__row{margin-bottom:10px;}
.terminal__line{display:flex;gap:8px;color:var(--text);}
.terminal__prompt{color:var(--accent);}
.terminal__out{color:var(--text-dim);padding-left:18px;margin-top:2px;}
.caret{display:inline-block;width:7px;height:14px;background:var(--accent);margin-left:2px;animation:blink 1s step-end infinite;}
@keyframes blink{50%{opacity:0;}}

.hero__portrait{display:flex;justify-content:center;}
.frame{position:relative;width:min(340px,82vw);aspect-ratio:1/1;}
.frame__img{width:100%;height:100%;object-fit:cover;border-radius:4px;filter:grayscale(.15) contrast(1.05);}
.frame__corner{position:absolute;width:26px;height:26px;border:2px solid var(--accent);}
.frame__corner--tl{top:-8px;left:-8px;border-right:none;border-bottom:none;}
.frame__corner--tr{top:-8px;right:-8px;border-left:none;border-bottom:none;}
.frame__corner--bl{bottom:-8px;left:-8px;border-right:none;border-top:none;}
.frame__corner--br{bottom:-8px;right:-8px;border-left:none;border-top:none;}
.tag{position:absolute;font-family:var(--font-mono);font-size:.66rem;letter-spacing:.08em;background:var(--surface);border:1px solid var(--border);padding:5px 10px;border-radius:100px;color:var(--text-dim);white-space:nowrap;}
.tag--top{top:14px;left:14px;}
.tag--bottom{bottom:14px;right:14px;}

@media(min-width:900px){
  .hero__grid{grid-template-columns:1.15fr .85fr;}
}

/* SECTIONS */
.section{position:relative;z-index:1;max-width:1160px;margin:0 auto;padding:88px 24px;}
.section__head{margin-bottom:40px;}
.section__title{font-size:clamp(1.8rem,3.4vw,2.4rem);font-weight:700;margin-top:10px;}
.section__sub{color:var(--text-dim);margin-top:10px;}

[data-reveal]{opacity:0;transform:translateY(24px);transition:opacity .7s ease, transform .7s ease;}
[data-reveal].is-visible{opacity:1;transform:translateY(0);}

/* ABOUT */
.about__grid{display:grid;gap:32px;}
.about__text{color:var(--text-dim);font-size:1.05rem;line-height:1.85;max-width:62ch;}
.facts{border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--surface);align-self:start;}
.facts__row{display:flex;justify-content:space-between;gap:20px;padding:14px 18px;border-bottom:1px solid var(--border);font-size:.9rem;}
.facts__row:last-child{border-bottom:none;}
.facts__row dt{font-family:var(--font-mono);color:var(--text-dim);font-size:.78rem;letter-spacing:.04em;}
.facts__row dd{font-weight:500;}
@media(min-width:800px){.about__grid{grid-template-columns:1.5fr 1fr;}}

/* STACK */
.stack__groups{display:grid;gap:22px;}
.stack__group{border:1px solid var(--border);border-radius:12px;padding:20px 22px;background:var(--surface);}
.stack__label{font-size:.78rem;font-family:var(--font-mono);letter-spacing:.08em;color:var(--text-dim);text-transform:uppercase;margin-bottom:14px;}
.chips{display:flex;flex-wrap:wrap;gap:8px;}
.chip{font-family:var(--font-mono);font-size:.8rem;border:1px solid var(--border);padding:7px 13px;border-radius:100px;transition:border-color .2s ease, color .2s ease;}
.chip:hover{border-color:var(--accent);color:var(--accent);}
.chip--sm{font-size:.72rem;padding:4px 10px;}
@media(min-width:700px){.stack__groups{grid-template-columns:repeat(2,1fr);}}
@media(min-width:1050px){.stack__groups{grid-template-columns:repeat(3,1fr);}}

/* PROJECTS */
.projects__grid{display:grid;gap:22px;}
.project{border:1px solid var(--border);border-radius:14px;padding:26px;background:var(--surface);transition:transform .3s ease, border-color .3s ease;}
.project:hover{transform:translateY(-6px);border-color:var(--accent);}
.project__path{font-family:var(--font-mono);font-size:.72rem;color:var(--accent);margin-bottom:10px;}
.project__name{font-size:1.2rem;margin-bottom:10px;}
.project__desc{color:var(--text-dim);font-size:.92rem;line-height:1.65;margin-bottom:16px;}
.project__link{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:.8rem;margin-top:16px;color:var(--text);}
.project__link:hover{color:var(--accent);}
@media(min-width:820px){.projects__grid{grid-template-columns:repeat(3,1fr);}}

/* CONTACT */
.section--contact{padding-bottom:60px;}
.contact__grid{display:grid;gap:14px;}
.contact__card{display:flex;align-items:center;gap:14px;border:1px solid var(--border);border-radius:12px;padding:18px 20px;background:var(--surface);transition:border-color .2s ease, transform .2s ease;}
.contact__card:hover{border-color:var(--accent);transform:translateY(-3px);}
.contact__icon{width:38px;height:38px;border-radius:9px;background:var(--accent-soft);color:var(--accent);display:flex;align-items:center;justify-content:center;flex:none;}
.contact__key{display:block;font-family:var(--font-mono);font-size:.72rem;color:var(--accent);margin-bottom:3px;}
.contact__label{display:block;font-size:.92rem;}
@media(min-width:700px){.contact__grid{grid-template-columns:repeat(2,1fr);}}

/* FOOTER */
.footer{position:relative;z-index:1;max-width:1160px;margin:0 auto;padding:24px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:.76rem;color:var(--text-dim);flex-wrap:wrap;gap:10px;}
.footer__status{display:flex;align-items:center;gap:8px;}

@media (prefers-reduced-motion: reduce){
  *{animation:none !important;transition:none !important;}
  [data-reveal]{opacity:1;transform:none;}
}
`;
