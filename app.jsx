/* global React, ReactDOM */

const { useState, useRef, useEffect, useMemo, useCallback } = React;

const RESUME = window.RESUME_DATA;

/* ---------- Icons (inline SVG) ---------- */
const Icon = {
  Send: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12l14-7-7 14-2-5-5-2z"></path>
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M7 17L17 7M9 7h8v8"></path>
    </svg>
  ),
  Sun: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="4"></circle>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path>
    </svg>
  ),
  Moon: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
  ),
  Download: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"></path>
    </svg>
  ),
  Mail: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"></path>
      <path d="M22 6l-10 7L2 6"></path>
    </svg>
  ),
  Linkedin: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...p}>
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
    </svg>
  ),
  Github: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...p}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  Twitter: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...p}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  Globe: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"></path>
    </svg>
  ),
  Sparkle: (p) => (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z"></path>
    </svg>
  )
};

/* ---------- Suggested prompts ---------- */
const SUGGESTED = [
  { glyph: "01", text: "How do you design a scalable system?" },
  { glyph: "02", text: "How do you handle performance issues?" },
  { glyph: "03", text: "How do you structure a large codebase?" },
  { glyph: "04", text: "How do you handle technical debt?" },
  { glyph: "05", text: "How do you approach debugging in production?" },
  { glyph: "06", text: "REST vs GraphQL — when do you use each?" },
  { glyph: "07", text: "Walk me through your AI/LLM experience" },
  { glyph: "08", text: "What's your leadership style as a tech lead?" }
];

/* ---------- Tiny markdown-ish renderer ---------- */
function renderInline(text) {
  // Handle **bold**, *italic*, `code`
  const parts = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0, m;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) parts.push(<strong key={key++}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith("*")) parts.push(<em key={key++}>{t.slice(1, -1)}</em>);
    else if (t.startsWith("`")) parts.push(<code key={key++}>{t.slice(1, -1)}</code>);
    last = m.index + t.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function renderBubble(text) {
  // Split into blocks; convert -/* lines into <ul>
  const lines = text.split(/\n/);
  const blocks = [];
  let para = [];
  let bullets = [];
  const flush = () => {
    if (para.length) { blocks.push({ type: "p", lines: para.slice() }); para = []; }
    if (bullets.length) { blocks.push({ type: "ul", lines: bullets.slice() }); bullets = []; }
  };
  for (const ln of lines) {
    const trimmed = ln.trim();
    if (/^[-*•]\s+/.test(trimmed)) {
      if (para.length) { blocks.push({ type: "p", lines: para.slice() }); para = []; }
      bullets.push(trimmed.replace(/^[-*•]\s+/, ""));
    } else if (trimmed === "") {
      flush();
    } else {
      if (bullets.length) { blocks.push({ type: "ul", lines: bullets.slice() }); bullets = []; }
      para.push(ln);
    }
  }
  flush();
  return blocks.map((b, i) => {
    if (b.type === "ul") {
      return <ul key={i}>{b.lines.map((l, j) => <li key={j}>{renderInline(l)}</li>)}</ul>;
    }
    return <p key={i} style={{ margin: i === 0 ? "0 0 0.5em" : "0.5em 0" }}>{
      b.lines.map((l, j) => <React.Fragment key={j}>{renderInline(l)}{j < b.lines.length - 1 ? <br/> : null}</React.Fragment>)
    }</p>;
  });
}

/* ---------- Header ---------- */
function TopBar({ theme, setTheme, onDownload }) {
  return (
    <div className="topbar">
      <div className="brand">
        <div className="brand-mark">M</div>
        <span>mks4bsoftware</span>
      </div>
      <div className="nav">
        <button className="pill" onClick={onDownload} title="Download resume">
          <Icon.Download /> Resume
        </button>
        <button className="pill icon-only" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} title="Toggle theme">
          {theme === "dark" ? <Icon.Sun/> : <Icon.Moon/>}
        </button>
      </div>
    </div>
  );
}

/* ---------- Bio Card ---------- */
function BioCard({ onAsk, onDownload }) {
  const initials = "MK";
  return (
    <aside className="bio-card">
      <div className="ring"></div>
      <div className="head">
        <div className="ava"><span className="initials">{initials}</span></div>
        <div>
          <div className="name">{RESUME.name}</div>
          <div className="role">{RESUME.title}</div>
        </div>
      </div>
      <div className="status-row">
        <div className="dot"></div>
        Available for new opportunities
      </div>
      <div className="stats">
        <div className="stat"><div className="n">12+</div><div className="l">Years coding</div></div>
        <div className="stat"><div className="n">9</div><div className="l">Companies</div></div>
        <div className="stat"><div className="n">15+</div><div className="l">Tech stacks</div></div>
        <div className="stat"><div className="n">PH</div><div className="l">Based in</div></div>
      </div>
      <div className="actions">
        <button className="btn primary" onClick={onDownload}><Icon.Download/> Resume</button>
        <button className="btn" onClick={() => onAsk("What's the best way to reach Mark?")}>
          <Icon.Mail/> Contact
        </button>
      </div>
      <div className="socials">
        <a className="soc" href={RESUME.website} target="_blank" rel="noreferrer" title="Website"><Icon.Globe/></a>
        <a className="soc" href="https://linkedin.com" target="_blank" rel="noreferrer" title="LinkedIn"><Icon.Linkedin/></a>
        <a className="soc" href="https://github.com" target="_blank" rel="noreferrer" title="GitHub"><Icon.Github/></a>
        <a className="soc" href="https://twitter.com" target="_blank" rel="noreferrer" title="Twitter"><Icon.Twitter/></a>
        <a className="soc" href={`mailto:${RESUME.email}`} title="Email"><Icon.Mail/></a>
      </div>
    </aside>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const words = ["Hi,", "I'm", "Mark", "Kevin."];
  return (
    <div className="hero">
      <div className="eyebrow">
        <span className="dash"></span>
        <span>AI-Powered Resume · v1.0</span>
      </div>
      <h1>
        {words.map((w, i) => (
          <React.Fragment key={i}>
            <span className="word" style={{ animationDelay: `${i * 0.1}s` }}>
              {i === 2 || i === 3 ? <span className="accent">{w}</span> : w}
            </span>
            {i < words.length - 1 ? " " : ""}
          </React.Fragment>
        ))}
        <br/>
        <span className="word" style={{ animationDelay: "0.5s", color: "var(--ink-2)", fontWeight: 500 }}>
          Ask me anything about my work.
        </span>
      </h1>
      <p className="lead word" style={{ animationDelay: "0.8s" }}>
        I'm a Senior Fullstack Developer with 12+ years across TypeScript, PHP, Laravel,
        Next.js, React, Vue, and more recently LangChain &amp; RAG. This page is an AI assistant
        trained on my résumé — ask away.
      </p>
    </div>
  );
}

/* ---------- Suggested chips ---------- */
function Chips({ onPick, hide }) {
  if (hide) return null;
  return (
    <div className="chips">
      {SUGGESTED.slice(0, 6).map((s, i) => (
        <button
          key={i}
          className="chip"
          style={{
            animation: `rise 0.6s cubic-bezier(.2,.8,.2,1) ${0.9 + i * 0.06}s both`
          }}
          onClick={() => onPick(s.text)}
        >
          <span className="glyph">{s.glyph}</span>
          {s.text}
          <Icon.Arrow className="arrow"/>
        </button>
      ))}
    </div>
  );
}

/* ---------- Composer ---------- */
function Composer({ value, setValue, onSend, busy }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [value]);

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !busy) onSend();
    }
  };

  return (
    <div className="composer" style={{ animation: "rise 0.7s cubic-bezier(.2,.8,.2,1) 1.0s both" }}>
      <textarea
        ref={ref}
        rows={1}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder="Ask Mark about his experience, stack, or how he approaches engineering…"
        disabled={busy}
      />
      <div className="meta"><kbd>⏎</kbd></div>
      <button
        className={"send" + (value.trim() ? " armed" : "")}
        disabled={!value.trim() || busy}
        onClick={onSend}
        title="Send"
      >
        <Icon.Send/>
      </button>
    </div>
  );
}

/* ---------- Conversation ---------- */
function Thread({ messages, busy }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.scrollIntoView ? null : null; // intentionally avoid scrollIntoView
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }, [messages.length, busy]);

  if (!messages.length && !busy) return null;
  return (
    <div className="thread" ref={ref}>
      {messages.map((m, i) => (
        <div key={i} className={"msg " + m.role}>
          <div className="av">{m.role === "user" ? "you" : <Icon.Sparkle/>}</div>
          <div className="body">
            <div className="who">{m.role === "user" ? "You" : "Mark · AI"}</div>
            <div className="bubble">{renderBubble(m.content)}</div>
          </div>
        </div>
      ))}
      {busy && (
        <div className="msg assistant">
          <div className="av"><Icon.Sparkle/></div>
          <div className="body">
            <div className="who">Mark · AI</div>
            <div className="bubble"><span className="typing"><span className="dot"></span><span className="dot"></span><span className="dot"></span></span></div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Tweaks ---------- */
const ACCENT_PRESETS = [
  { id: "flame",     hex: "#E85C1F", soft: "rgba(232,92,31,0.12)",  glow: "rgba(232,92,31,0.35)",  label: "Flame" },
  { id: "celestial", hex: "#2D9CE1", soft: "rgba(45,156,225,0.12)", glow: "rgba(45,156,225,0.35)", label: "Celestial" },
  { id: "robin",     hex: "#3DC9CE", soft: "rgba(61,201,206,0.14)", glow: "rgba(61,201,206,0.35)", label: "Robin" },
  { id: "jasmine",   hex: "#F9D575", soft: "rgba(249,213,117,0.18)",glow: "rgba(249,213,117,0.45)",label: "Jasmine" },
  { id: "orchid",    hex: "#DF72CF", soft: "rgba(223,114,207,0.14)",glow: "rgba(223,114,207,0.35)",label: "Orchid" }
];
const FONT_PAIRS = [
  { id: "inter-mono", display: "Inter", body: "Inter", mono: "JetBrains Mono", label: "Inter + JetBrains" },
  { id: "geist", display: "Geist", body: "Geist", mono: "Geist Mono", label: "Geist + Geist Mono" },
  { id: "ibm-plex", display: "IBM Plex Sans", body: "IBM Plex Sans", mono: "IBM Plex Mono", label: "IBM Plex" },
  { id: "manrope", display: "Manrope", body: "Manrope", mono: "JetBrains Mono", label: "Manrope" }
];

function Tweaks({ tweaks, setTweak }) {
  const TP = window.TweaksPanel;
  const TS = window.TweakSection;
  const TR = window.TweakRadio;
  const TSel = window.TweakSelect;
  const TT = window.TweakToggle;
  if (!TP) return null;
  return (
    <TP title="Tweaks">
      <TS title="Accent">
        <TR
          value={tweaks.accent}
          onChange={(v) => setTweak("accent", v)}
          options={ACCENT_PRESETS.map(a => ({ value: a.id, label: a.label }))}
        />
      </TS>
      <TS title="Background">
        <TR
          value={tweaks.bg}
          onChange={(v) => setTweak("bg", v)}
          options={[
            { value: "mesh", label: "Mesh" },
            { value: "grid", label: "Grid" },
            { value: "dots", label: "Dots" },
            { value: "solid", label: "Solid" }
          ]}
        />
      </TS>
      <TS title="Layout">
        <TR
          value={tweaks.layout}
          onChange={(v) => setTweak("layout", v)}
          options={[
            { value: "floating", label: "Floating bio" },
            { value: "split", label: "Split" },
            { value: "full", label: "Full chat" }
          ]}
        />
      </TS>
      <TS title="Animation">
        <TR
          value={tweaks.anim}
          onChange={(v) => setTweak("anim", v)}
          options={[
            { value: "subtle", label: "Subtle" },
            { value: "moderate", label: "Moderate" },
            { value: "bold", label: "Bold" }
          ]}
        />
      </TS>
      <TS title="Avatar">
        <TR
          value={tweaks.avatar}
          onChange={(v) => setTweak("avatar", v)}
          options={[
            { value: "rounded", label: "Rounded" },
            { value: "circle", label: "Circle" },
            { value: "square", label: "Square" },
            { value: "gradient", label: "Gradient" },
            { value: "mono", label: "Mono" }
          ]}
        />
      </TS>
      <TS title="Font pairing">
        <TSel
          value={tweaks.fonts}
          onChange={(v) => setTweak("fonts", v)}
          options={FONT_PAIRS.map(f => ({ value: f.id, label: f.label }))}
        />
      </TS>
      <TS title="Theme">
        <TT
          value={tweaks.theme === "dark"}
          onChange={(v) => setTweak("theme", v ? "dark" : "light")}
          label="Dark mode"
        />
      </TS>
    </TP>
  );
}

/* ---------- Main App ---------- */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "flame",
  "bg": "mesh",
  "layout": "floating",
  "anim": "bold",
  "avatar": "rounded",
  "fonts": "inter-mono",
  "theme": "light"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = window.useTweaks(TWEAK_DEFAULTS);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);

  // Apply tweaks to <html>
  useEffect(() => {
    const html = document.documentElement;
    html.dataset.theme = tweaks.theme;
    html.dataset.bg = tweaks.bg;
    html.dataset.layout = tweaks.layout;
    html.dataset.anim = tweaks.anim;
    html.dataset.avatar = tweaks.avatar;

    const accent = ACCENT_PRESETS.find(a => a.id === tweaks.accent) || ACCENT_PRESETS[0];
    html.style.setProperty("--accent", accent.hex);
    html.style.setProperty("--accent-soft", accent.soft);
    html.style.setProperty("--accent-glow", accent.glow);
    html.dataset.accent = accent.id;

    const fonts = FONT_PAIRS.find(f => f.id === tweaks.fonts) || FONT_PAIRS[0];
    html.style.setProperty("--font-display", `"${fonts.display}", ui-sans-serif, system-ui, sans-serif`);
    html.style.setProperty("--font-sans", `"${fonts.body}", ui-sans-serif, system-ui, sans-serif`);
    html.style.setProperty("--font-mono", `"${fonts.mono}", ui-monospace, monospace`);
  }, [tweaks]);

  const ask = useCallback(async (text) => {
    const q = (text ?? input).trim();
    if (!q || busy) return;
    setInput("");
    const newMsgs = [...messages, { role: "user", content: q }];
    setMessages(newMsgs);
    setBusy(true);
    try {
      const history = newMsgs.map(m => ({ role: m.role, content: m.content }));
      const reply = await window.claude.complete({
        system: window.RESUME_SYSTEM_PROMPT,
        messages: history
      });
      setMessages(m => [...m, { role: "assistant", content: reply || "Sorry — I couldn't generate a response just now." }]);
    } catch (e) {
      setMessages(m => [...m, { role: "assistant", content: "I ran into a hiccup connecting to the AI. Try again in a moment, or email Mark directly at " + RESUME.email + "." }]);
    } finally {
      setBusy(false);
    }
  }, [input, busy, messages]);

  const onSend = () => ask(input);
  const onPick = (q) => ask(q);

  const onDownload = () => {
    // Build a plaintext résumé and trigger a download
    const r = RESUME;
    const txt =
`${r.name}
${r.title}
${r.location} · ${r.phone} · ${r.email}
${r.website}

— PROFILE —
${r.summary}

— SKILLS —
Primary: ${r.stacks.primary.join(", ")}
Secondary: ${r.stacks.secondary.join(", ")}
Databases: ${r.stacks.databases.join(", ")}
DevOps: ${r.stacks.devops.join(", ")}
Testing: ${r.stacks.testing.join(", ")}
Practices: ${r.stacks.practices.join(", ")}
AI: ${r.stacks.ai.join(", ")}

— EXPERIENCE —
${r.experience.map(e => `${e.from} – ${e.to} · ${e.role} @ ${e.company} (${e.location})\n  Stack: ${e.stack.join(", ")}\n  ${e.notes}`).join("\n\n")}

— EDUCATION —
${r.education.map(e => `${e.level}, ${e.school} (${e.location})`).join("\n")}
`;
    const blob = new Blob([txt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Mark-Kevin-Besinga-Resume.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="bg-stage">
        <div className="bg-mesh">
          <div className="blob b1"></div>
          <div className="blob b2"></div>
          <div className="blob b3"></div>
          <div className="blob b4"></div>
          <div className="blob b5"></div>
        </div>
        <div className="bg-grid"></div>
        <div className="bg-dots"></div>
      </div>

      <TopBar theme={tweaks.theme} setTheme={(t) => setTweak("theme", t)} onDownload={onDownload}/>

      <main className="app">
        <div className="stage" data-screen-label="01 AI Resume">
          {tweaks.layout !== "full" && <BioCard onAsk={ask} onDownload={onDownload}/>}
          <div style={{ minWidth: 0 }}>
            {messages.length === 0 && <Hero/>}
            <Thread messages={messages} busy={busy}/>
            <Chips onPick={onPick} hide={messages.length > 0}/>
            <Composer value={input} setValue={setInput} onSend={onSend} busy={busy}/>
            {messages.length === 0 && (
              <div style={{
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                color: "var(--ink-3)",
                marginTop: 14,
                letterSpacing: "0.05em",
                animation: "rise 0.7s cubic-bezier(.2,.8,.2,1) 1.2s both"
              }}>
                ▲ Powered by AI · Trained only on Mark's résumé · Responses may not be perfect
              </div>
            )}
          </div>
          {tweaks.layout === "full" && (
            <div className="bio-floater"><BioCard onAsk={ask} onDownload={onDownload}/></div>
          )}
        </div>
      </main>

      <Tweaks tweaks={tweaks} setTweak={setTweak}/>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
