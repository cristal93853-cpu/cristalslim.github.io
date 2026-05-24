/* global React, ReactDOM, useTweaks, TweaksPanel, TweakSection, TweakColor, TweakRadio, TweakToggle */
const { useState, useEffect, useRef, useMemo } = React;

/* ---------------- DATA ---------------- */

const WORK = [
  {
    id: "sinfiltro",
    role: "Content Creator & Brand Promoter",
    company: "Sin Filtro",
    sub: "Designer & Arabian Fragrances",
    period: "December 2025 campaign",
    location: "On-site · Live events",
    avatar: "images/brand-sinfiltro.png",
    avatarStyle: "logo",
    tags: ["TikTok", "Instagram", "On-camera", "Brand Events"],
    summary:
      "Lead in-house content creator. Produce short-form video, host live promo activations, and represent the brand at corporate events where I directly engage customers and support sales.",
    highlights: [
      "Grew TikTok presence with weekly product-led Reels and on-camera promos",
      "Represented Sin Filtro at 3+ corporate events as the on-camera spokesperson",
      "Owned the visual identity of in-store product launches end-to-end",
    ],
    evidence: [
      {
        kind: "TikTok",
        title: "Sin Filtro — Black Friday & gift-guide TikToks",
        desc: "Featured product TikTok from the Sin Filtro feed (Black Friday + gifting angle). On-camera host and editor.",
        meta: "@sinfiltro.pe · Dec 2025",
        href: "https://www.tiktok.com/@sinfiltro.pe/video/7577914250652388628",
        role: "Creator, on-camera, editor",
        thumb: "images/sinfiltro-tiktok-1.jpg",
      },
      {
        kind: "TikTok",
        title: "Sin Filtro — Liquid Brun fragrance reveal",
        desc: "Stylized red-lit TikTok showcasing the Liquid Brun fragrance bottle. Concept, lighting direction and post-production.",
        meta: "@sinfiltro.pe · Dec 2025",
        href: "https://www.tiktok.com/@sinfiltro.pe/video/7576755072894323989",
        role: "Creator, art direction, editor",
        thumb: "images/sinfiltro-tiktok-2.png",
      },
      {
        kind: "TikTok",
        title: "Sin Filtro — Odyssey Homme fragrance launch",
        desc: "Moody blue-lit product launch TikTok for Odyssey Homme. End-to-end — concept, shoot, edit.",
        meta: "@sinfiltro.pe · Dec 2025",
        href: "https://www.tiktok.com/@sinfiltro.pe/video/7578222800167521592",
        role: "Creator, art direction, editor",
        thumb: "images/sinfiltro-tiktok-3.png",
      },
    ],
  },
  {
    id: "cinthia",
    role: "Content Creator / Model",
    company: "Cinthia Vigil",
    sub: "Haute Couture Designer",
    period: "Apr — May 2025",
    location: "Lima, Perú",
    avatar: "images/brand-cinthia.jpeg",
    avatarStyle: "photo",
    tags: ["Fashion", "Reels", "Modeling"],
    summary:
      "Co-created editorial Reels and post-style content for an haute couture designer. Worked closely with the designer to translate her brand identity into short-form video.",
    highlights: [
      "Co-developed the visual concept of the Reel with the designer",
      "Modeled and styled looks pulled directly from the spring collection",
      "Edited the final cut to match the designer's editorial tone",
    ],
    evidence: [
      {
        kind: "Reel",
        title: "Cinthia Vigil — Haute Couture Reel",
        desc: "Editorial Reel showcasing the designer's couture pieces. Co-developed the concept and modeled the looks on-camera.",
        meta: "Instagram · Apr 2025",
        href: "https://www.instagram.com/reels/DI6ijM5ua0B/",
        role: "Co-creator, model",
        thumb: "images/cinthia-reel.png",
      },
      {
        kind: "Post",
        title: "Cinthia Vigil — couture campaign post",
        desc: "Feed campaign image aligned with the high-end brand identity. Modeled the look and helped direct the visual.",
        meta: "Instagram · May 2025 · 17.9K views",
        href: "https://www.instagram.com/p/DJz9DjBu64z/",
        role: "Co-creator, model",
        thumb: "images/cinthia-post.jpg",
      },
    ],
  },
  {
    id: "nicolle",
    role: "Content Creator / Model",
    company: "Nicolle Chang",
    sub: "Makeup Artist",
    period: "Apr 2025",
    location: "Lima, Perú",
    avatar: "images/brand-nicolle.jpg",
    avatarStyle: "photo",
    tags: ["Beauty", "TikTok", "Modeling"],
    summary:
      "Produced TikTok and social content for a makeup artist's beauty promotion. Featured as on-camera talent for a soft-glam look transformation.",
    highlights: [
      "Featured talent in a soft-glam transformation TikTok",
      "Helped frame and direct the on-camera moments",
      "Briefed on a beauty audience to keep pacing and lighting on-trend",
    ],
    evidence: [
      {
        kind: "TikTok",
        title: "Nicolle Chang — soft-glam transformation TikTok",
        desc: "Beauty-led TikTok showcasing a soft-glam look (6.8K likes · 375 saves). I appear from the 1:15 mark as the on-camera model.",
        meta: "@nicollechangc · Apr 2025",
        href: "https://www.tiktok.com/@nicollechangc/video/7500371718184144133",
        role: "Featured talent, model",
        thumb: "images/nicolle-tiktok.jpg",
      },
      {
        kind: "Post",
        title: "Nicolle Chang — makeup studio campaign post",
        desc: "Instagram campaign for Nicolle Chang Makeup Studio, featured as the model for the marriage-proposal glam look.",
        meta: "@nicollechangmakeupstudio · Apr 2025",
        href: "https://www.instagram.com/p/DI378GMtaoz/",
        role: "Featured talent, model",
        thumb: "images/nicolle-post.png",
      },
    ],
  },
];

const ALL_TAGS = ["All", ...Array.from(new Set(WORK.flatMap((w) => w.tags)))];

const SKILLS = [
  { group: "On-camera", items: ["Brand spokesperson", "Live event hosting", "TikTok & Reels presence", "Modeling"] },
  { group: "Content & Multimedia", items: ["Short-form video production", "Concept development", "Visual storytelling", "Premiere Pro / CapCut editing"] },
  { group: "Comms & PR", items: ["Brand & Marketing Comms", "Public Relations", "Journalism & writing", "Speechwriting", "Bilingual copy (EN / ES)"] },
];

const TOOLS = {
  "Digital design": ["Premiere Pro", "CapCut", "Canva", "Illustrator", "Photoshop"],
  Productivity: ["Notion", "Slack", "Kommo", "Google Calendar"],
};

const EDUCATION = [
  {
    school: "Universidad Peruana de Ciencias Aplicadas (UPC)",
    degree: "Bachelor's in Communications & Journalism",
    year: "2020 — 2025",
    detail: "Focused on visual storytelling, digital media, journalistic writing and brand narrative.",
  },
  {
    school: "Tecnológico de Monterrey",
    degree: "Specializations: Brand Management · Digital Marketing Analysis",
    year: "2025",
    detail: "Cross-border specializations completed alongside the UPC degree.",
  },
];

/* ---------------- ICONS ---------------- */

const IconArrow = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const IconExternal = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

const IconDownload = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 4v12m0 0 5-5m-5 5-5-5M5 20h14" />
  </svg>
);

const IconPlay = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5v14l11-7L8 5z" />
  </svg>
);

const IconMic = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </svg>
);

const IconSpark = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2l1.8 5.4L19 9l-5.2 1.6L12 16l-1.8-5.4L5 9l5.2-1.6L12 2z" />
  </svg>
);

const kindIcon = (k) => {
  if (k === "TikTok" || k === "Reel") return <IconPlay />;
  if (k === "Live Event") return <IconMic />;
  return <IconSpark />;
};

/* ---------------- TOP BAR ---------------- */

function TopBar({ accent }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    ["About", "#about"],
    ["Work", "#work"],
    ["Education", "#education"],
    ["Contact", "#contact"],
  ];

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a href="#top" className="nav__brand">
        <span className="nav__brand-mark" style={{ background: accent }} />
        <span className="nav__brand-name">
          Cristal A. Slim<span className="nav__brand-suffix"> — Portfolio</span>
        </span>
      </a>
      <nav className="nav__links">
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
      <a href="#contact" className="nav__cta">
        Get in touch <IconArrow />
      </a>
    </header>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__grid">
        <div className="hero__text">
          <div className="hero__meta">
            <span className="dot" />
            <span>Available for collabs · New Jersey → Remote</span>
          </div>
          <h1 className="hero__title">
            Content creator &amp; <em>brand assistant</em> turning short-form video into <em>brand momentum</em>.
          </h1>
          <p className="hero__lede">
            I'm Cristal — a Communications &amp; Journalism graduate (UPC, 2025) with specializations in
            Brand Management and Digital Marketing Analysis from Tecnológico de Monterrey. I write,
            film, host and edit — in English and Spanish — for designers, beauty artists and lifestyle
            brands.
          </p>
          <div className="hero__cta-row">
            <a className="btn btn--primary" href="#work">
              See the work <IconArrow />
            </a>
            <a className="btn btn--ghost" href="cv/Cristal_A_Slim_CV_2026.pdf" target="_blank" rel="noreferrer" download>
              Download CV (PDF) <IconDownload />
            </a>
            <a className="btn btn--text" href="mailto:cristal93853@gmail.com">
              cristal93853@gmail.com
            </a>
          </div>
        </div>

        <figure className="hero__portrait">
          <img src="images/hero-portrait.jpeg" alt="Cristal A. Slim portrait" />
          <figcaption>
            <span className="kicker">Cristal A. Slim</span>
            <span>Content Creator · Brand Promoter · Bilingual EN / ES</span>
          </figcaption>
        </figure>
      </div>

      <div className="hero__services">
        <div className="service">
          <span className="kicker">01 — On-camera</span>
          <h3>Hosting, modeling, brand spokesperson</h3>
          <p>Live activations, corporate events, and short-form video featuring real product engagement.</p>
        </div>
        <div className="service">
          <span className="kicker">02 — Short-form video</span>
          <h3>Concept → shoot → edit</h3>
          <p>Trend-aware Reels and TikToks built end-to-end in Premiere Pro and CapCut, in EN or ES.</p>
        </div>
        <div className="service">
          <span className="kicker">03 — Comms & PR</span>
          <h3>Brand storytelling, press-ready copy</h3>
          <p>Journalism background, speechwriting and bilingual brand voice for designers and lifestyle teams.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------------- ABOUT ---------------- */

function About() {
  return (
    <section id="about" className="section">
      <SectionHeader eyebrow="01 — About" title="A bilingual creator who can host the camera and run the edit." />
      <div className="about__grid">
        <div className="about__body">
          <p>
            My background is in <strong>Communications &amp; Journalism</strong>, but my day-to-day
            looks like a content studio: concepting Reels with a designer in the morning, modeling a
            new fragrance line in the afternoon, then editing the cut in CapCut on the train home.
          </p>
          <p>
            I work best with founders, designers and small brand teams who need someone who can
            <em> show up on camera</em>, <em>direct the moment</em>, and <em>ship the post</em> —
            without three rounds of handoff.
          </p>
          <ul className="about__list">
            <li>Bilingual EN / ES — comfortable hosting in either</li>
            <li>Strong on-camera presence at live activations &amp; corporate events</li>
            <li>Trend-aware, but anchored in brand identity</li>
            <li>End-to-end: concept → shoot → edit → publish</li>
          </ul>
        </div>
        <aside className="about__card">
          <figure className="about__photo">
            <img src="images/about-bw.jpeg" alt="Cristal A. Slim editorial portrait" />
          </figure>
          <div className="about__card-body">
            <span className="kicker">Latest campaign</span>
            <h3>Sin Filtro — Designer &amp; Arabian Fragrances</h3>
            <p className="about__card-sub">Content Creator &amp; Brand Promoter · December 2025 campaign</p>
            <hr />
            <div className="about__mini">
              <span className="kicker">Based in</span>
              <p>New Jersey, USA</p>
            </div>
            <div className="about__mini">
              <span className="kicker">Open to</span>
              <p>UGC, brand ambassadorship, on-camera hosting, content collabs</p>
            </div>
            <div className="about__mini">
              <span className="kicker">Find me</span>
              <p>
                <a href="https://www.instagram.com/cristalaneth" target="_blank" rel="noreferrer">@cristalaneth — Instagram <IconExternal /></a>
                <br />
                <a href="https://www.tiktok.com/@cristalaneth" target="_blank" rel="noreferrer">@cristalaneth — TikTok <IconExternal /></a>
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* ---------------- WORK ---------------- */

function Work() {
  const [filter, setFilter] = useState("All");
  const [openId, setOpenId] = useState(WORK[0].id);

  const filtered = useMemo(() => {
    if (filter === "All") return WORK;
    return WORK.filter((w) => w.tags.includes(filter));
  }, [filter]);

  return (
    <section id="work" className="section">
      <SectionHeader
        eyebrow="02 — Work"
        title="Selected work — each role with the receipts."
        note="Every experience below links to the actual content I created or hosted. Click an evidence card to open the post, Reel, or event recap."
      />

      <div className="filters">
        {ALL_TAGS.map((t) => (
          <button
            key={t}
            className={`chip ${filter === t ? "chip--on" : ""}`}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="work__list">
        {filtered.map((w, i) => (
          <WorkRow
            key={w.id}
            w={w}
            idx={i + 1}
            open={openId === w.id}
            onToggle={() => setOpenId(openId === w.id ? null : w.id)}
          />
        ))}
        {filtered.length === 0 && (
          <p className="empty">No work matches "{filter}" yet — try another tag.</p>
        )}
      </div>
    </section>
  );
}

function WorkRow({ w, idx, open, onToggle }) {
  return (
    <article className={`work ${open ? "work--open" : ""}`}>
      <button className="work__head" onClick={onToggle} aria-expanded={open}>
        <span className="work__idx">0{idx}</span>
        {w.avatar && (
          <span className={`work__avatar work__avatar--${w.avatarStyle || "photo"}`}>
            <img src={w.avatar} alt="" />
          </span>
        )}
        <div className="work__head-main">
          <h3 className="work__company">
            {w.company} <span className="work__sub">— {w.sub}</span>
          </h3>
          <p className="work__role">{w.role}</p>
        </div>
        <div className="work__meta">
          <span>{w.period}</span>
          <span className="work__loc">{w.location}</span>
        </div>
        <span className={`work__toggle ${open ? "work__toggle--open" : ""}`} aria-hidden="true">
          <IconArrow size={16} />
        </span>
      </button>

      <div className="work__body" hidden={!open}>
        <div className="work__cols">
          <div className="work__left">
            <p className="work__summary">{w.summary}</p>
            <ul className="work__highlights">
              {w.highlights.map((h, j) => (
                <li key={j}>{h}</li>
              ))}
            </ul>
            <div className="work__tags">
              {w.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>

          <div className="work__right">
            <p className="kicker">Evidence — {w.evidence.length} {w.evidence.length === 1 ? "piece" : "pieces"}</p>
            <div className="evidence__grid">
              {w.evidence.map((e, j) => (
                <a
                  key={j}
                  className="evidence"
                  href={e.href}
                  target={e.href && e.href !== "#" ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <div className="evidence__thumb" aria-hidden="true">
                    {e.thumb ? (
                      <img className="evidence__thumb-img" src={e.thumb} alt="" loading="lazy" />
                    ) : (
                      <div className="evidence__thumb-stripes" />
                    )}
                    <div className="evidence__thumb-overlay">
                      <span className="evidence__kind">
                        {kindIcon(e.kind)} {e.kind}
                      </span>
                    </div>
                  </div>
                  <div className="evidence__text">
                    <h4>{e.title}</h4>
                    <p className="evidence__desc">{e.desc}</p>
                    <div className="evidence__foot">
                      <span className="kicker">{e.meta}</span>
                      <span className="evidence__role">My role · {e.role}</span>
                    </div>
                    <span className="evidence__cta">
                      Open {e.kind.toLowerCase()} <IconExternal />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------------- EDUCATION ---------------- */

function Education() {
  return (
    <section id="education" className="section">
      <SectionHeader eyebrow="03 — Education" title="Comms &amp; Journalism, with brand &amp; marketing specializations." />
      <ol className="edu">
        {EDUCATION.map((e, i) => (
          <li key={i} className="edu__item">
            <span className="edu__year">{e.year}</span>
            <div>
              <h3>{e.school}</h3>
              <p className="edu__degree">{e.degree}</p>
              <p className="edu__detail">{e.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------------- SKILLS ---------------- */

function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader eyebrow="04 — Skills &amp; Tools" title="What I bring on day one." />
      <div className="skills">
        <div className="skills__col">
          {SKILLS.map((s) => (
            <div key={s.group} className="skills__group">
              <h4>{s.group}</h4>
              <ul>
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="skills__col skills__col--tools">
          <h4>Tools</h4>
          {Object.entries(TOOLS).map(([k, v]) => (
            <div key={k} className="skills__tools">
              <span className="kicker">{k}</span>
              <div className="skills__tool-row">
                {v.map((t) => (
                  <span key={t} className="tool">{t}</span>
                ))}
              </div>
            </div>
          ))}
          <div className="skills__lang">
            <span className="kicker">Languages</span>
            <p><strong>Spanish</strong> — native</p>
            <p><strong>English</strong> — advanced · C1</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- CONTACT ---------------- */

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", msg: "" });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSent(true);
  };

  return (
    <section id="contact" className="section section--contact">
      <SectionHeader eyebrow="05 — Contact" title="Let's make something." />
      <div className="contact">
        <div className="contact__left">
          <p className="contact__big">
            cristal93853<span className="contact__at">@</span>gmail.com
          </p>
          <p className="contact__phone">+1 (908) 421-8831 · New Jersey</p>
          <div className="contact__channels">
            <a href="https://www.instagram.com/cristalaneth" target="_blank" rel="noreferrer">Instagram — @cristalaneth <IconExternal /></a>
            <a href="https://www.tiktok.com/@cristalaneth" target="_blank" rel="noreferrer">TikTok — @cristalaneth <IconExternal /></a>
          </div>
          <p className="contact__ref">
            <span className="kicker">Reference on request</span>
            Javier Perez, Owner — Sin Filtro
          </p>
        </div>
        <form className="contact__form" onSubmit={onSubmit}>
          {sent ? (
            <div className="contact__sent">
              <h3>Thanks, {form.name.split(" ")[0]} — message sent.</h3>
              <p>I'll get back within 48 hours. In the meantime, the receipts are in section 02.</p>
            </div>
          ) : (
            <>
              <label>
                <span>Your name</span>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </label>
              <label>
                <span>Email</span>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </label>
              <label>
                <span>What are you working on?</span>
                <textarea rows={4} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })} />
              </label>
              <button type="submit" className="btn btn--primary">Send <IconArrow /></button>
            </>
          )}
        </form>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Cristal A. Slim</span>
        <span>Designed &amp; written by Cristal · Built 2026</span>
      </footer>
    </section>
  );
}

/* ---------------- HELPERS ---------------- */

function SectionHeader({ eyebrow, title, note }) {
  return (
    <div className="sec-head">
      <span className="kicker">{eyebrow}</span>
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {note && <p className="sec-head__note">{note}</p>}
    </div>
  );
}

/* ---------------- TWEAKS ---------------- */

const PALETTES = {
  Cream:   { bg: "#f5efe3", surface: "#ece4d3", ink: "#1c1612", muted: "#6f6258" },
  Linen:   { bg: "#f7f2e9", surface: "#ebe5d6", ink: "#222019", muted: "#6f675c" },
  Bone:    { bg: "#efeae0", surface: "#e2dccf", ink: "#1f1d1a", muted: "#6b6258" },
  Night:   { bg: "#15140f", surface: "#1f1d17", ink: "#ece6d6", muted: "#9f9889" },
};

const ACCENTS = ["#b85c3e", "#7a5a3b", "#5d4a3b", "#3f4a3a", "#1f1d1a"];

const FONTS = {
  "Editorial": { display: '"Instrument Serif", "Cormorant Garamond", serif', body: '"DM Sans", "Helvetica Neue", sans-serif' },
  "Modern":    { display: '"DM Sans", "Helvetica Neue", sans-serif', body: '"DM Sans", "Helvetica Neue", sans-serif' },
  "Classic":   { display: '"Newsreader", Georgia, serif', body: '"Newsreader", Georgia, serif' },
};

function PortfolioTweaks({ tweaks, setTweak }) {
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Palette">
        <TweakRadio
          label="Mood"
          value={tweaks.palette}
          onChange={(v) => setTweak("palette", v)}
          options={Object.keys(PALETTES)}
        />
      </TweakSection>
      <TweakSection title="Accent">
        <TweakColor
          label="Color"
          value={tweaks.accent}
          onChange={(v) => setTweak("accent", v)}
          options={ACCENTS}
        />
      </TweakSection>
      <TweakSection title="Type">
        <TweakRadio
          label="Pairing"
          value={tweaks.font}
          onChange={(v) => setTweak("font", v)}
          options={Object.keys(FONTS)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

/* ---------------- APP ---------------- */

function App() {
  const [tweaks, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "palette": "Cream",
    "accent": "#b85c3e",
    "font": "Editorial"
  }/*EDITMODE-END*/);

  const p = PALETTES[tweaks.palette] || PALETTES.Cream;
  const f = FONTS[tweaks.font] || FONTS.Editorial;

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--bg", p.bg);
    root.style.setProperty("--surface", p.surface);
    root.style.setProperty("--ink", p.ink);
    root.style.setProperty("--muted", p.muted);
    root.style.setProperty("--accent", tweaks.accent);
    root.style.setProperty("--display", f.display);
    root.style.setProperty("--body", f.body);
  }, [p, f, tweaks.accent]);

  // Scroll-fade observer
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    document.querySelectorAll(".section, .hero").forEach((el) => {
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <div className="page">
      <TopBar accent={tweaks.accent} />
      <main>
        <Hero />
        <About />
        <Work />
        <Education />
        <Skills />
        <Contact />
      </main>
      <PortfolioTweaks tweaks={tweaks} setTweak={setTweak} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
