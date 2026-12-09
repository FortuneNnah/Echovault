import { useEffect, useRef, useState } from "react";
import heroImg from "./assets/hero-headphone.jpg";
import crownImg from "./assets/crown-detail.jpg";
import midnightImg from "./assets/variant-midnight.jpg";
import lavenderImg from "./assets/variant-lavender.jpg";
import coralImg from "./assets/variant-coral.jpg";
import skyImg from "./assets/variant-sky.jpg";
import cobaltImg from "./assets/variant-cobalt.jpg";
import "./App.css";

/* ---------- Data ---------- */

// Fictional tracks. x / y = % position in the cluster, r = tilt, d = parallax depth.
const TRACKS = [
  { t: "Midnight Static", a: "Orla Vane", c: "#2f4558", art: "wave", x: 40, y: 0, r: -3, d: 1.2 },
  { t: "Paper Lanterns", a: "Kesi Moro", c: "#5a3a3a", art: "rings", x: 18, y: 9, r: 4, d: 0.8 },
  { t: "Low Tide Radio", a: "Anselm", c: "#3b4a3f", art: "bars", x: 62, y: 8, r: -5, d: 1 },
  { t: "Glass Hours", a: "Dara Quill", c: "#4a4458", art: "dots", x: 2, y: 24, r: -6, d: 0.6 },
  { t: "Signal Bloom", a: "Nova & Rue", c: "#6a5a3a", art: "rings", x: 40, y: 22, r: 3, d: 1.5 },
  { t: "After Rain", a: "Tobi Adeyemi", c: "#2c3340", art: "wave", x: 78, y: 23, r: 5, d: 0.7 },
  { t: "Velvet Noise", a: "The Quiet Set", c: "#4d2f3d", art: "bars", x: 2, y: 43, r: 4, d: 1.1 },
  { t: "Harbor Lights", a: "Mira Okoye", c: "#35495a", art: "dots", x: 40, y: 44, r: -3, d: 1.4 },
  { t: "Slow Orbit", a: "Hale", c: "#3f3f46", art: "rings", x: 78, y: 43, r: -4, d: 0.9 },
];

const FEATURES = [
  ["Adaptive noise cancellation", "Six microphones read the room 48,000 times a second and cancel it before it reaches you."],
  ["Spatial audio that follows you", "Sound stays fixed in space as you turn your head, tuned to the shape of your ears."],
  ["Machined aluminum, memory foam", "Cast, milled and polished by hand. Light enough that you forget you are wearing them."],
];

// Colorways: hex = swatch color, img = product photo for that finish
const VARIANTS = [
  { name: "Midnight", hex: "#2a2b31", img: midnightImg, note: "Matte black aluminum. Made for dark rooms and late flights." },
  { name: "Lavender", hex: "#b9a6d8", img: lavenderImg, note: "Soft violet with a pale headband. Calm on the eye, loud on the ear." },
  { name: "Coral", hex: "#e8998f", img: coralImg, note: "Warm rose cups with a bold red band. Hard to lose on a desk." },
  { name: "Sky", hex: "#9db5d0", img: skyImg, note: "Cool, light blue with a deeper headband. Quiet and clean." },
  { name: "Cobalt", hex: "#2f5278", img: cobaltImg, note: "Deep blue throughout. The one that stands out without trying." },
];

const TICKER = ["Silence", "Spatial audio", "60-hour battery", "Machined aluminum", "Adaptive noise cancellation"];

/* ---------- Hooks ---------- */

// Adds .is-in to every [data-reveal] element once visible (runs once).
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.2 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// Writes cursor position (-1 to 1) into --mx / --my on the element.
function useParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const b = el.getBoundingClientRect();
        el.style.setProperty("--mx", ((e.clientX - b.left) / b.width - 0.5) * 2);
        el.style.setProperty("--my", ((e.clientY - b.top) / b.height - 0.5) * 2);
      });
    };
    el.addEventListener("pointermove", move);
    return () => { el.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, [ref]);
}

/* ---------- Small pieces ---------- */

// Number that counts up the first time it scrolls into view.
function Stat({ to, unit, label }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min((t - t0) / 1400, 1);
        setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <div className="stat" ref={ref}>
      <strong>{n}<small>{unit}</small></strong>
      <span>{label}</span>
    </div>
  );
}

function Art({ kind, color }) {
  const ink = "#ffffff";
  return (
    <svg viewBox="0 0 60 60" className="art" aria-hidden="true">
      <rect width="60" height="60" fill={color} />
      {kind === "wave" && <path d="M4 30 Q10 8 16 30 T28 30 T40 30 T56 30" fill="none" stroke={ink} strokeWidth="2" opacity="0.8" />}
      {kind === "rings" && [8, 15, 22].map((r) => <circle key={r} cx="30" cy="30" r={r} fill="none" stroke={ink} strokeWidth="1.5" opacity={1 - r / 30} />)}
      {kind === "bars" && [10, 18, 26, 34, 42].map((x, i) => <rect key={x} x={x} y={42 - (i % 3) * 8 - 8} width="4" height={(i % 3) * 8 + 8} fill={ink} opacity="0.8" />)}
      {kind === "dots" && [14, 30, 46].flatMap((x) => [14, 30, 46].map((y) => <circle key={x + "-" + y} cx={x} cy={y} r="3" fill={ink} opacity="0.75" />))}
    </svg>
  );
}

/* ---------- Page ---------- */

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [variant, setVariant] = useState(0);
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const crownRef = useRef(null);

  useReveal();
  useParallax(heroRef);
  useParallax(stageRef);

  // Navbar state + scroll-linked drift on the crown photo
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const el = crownRef.current;
      if (el) {
        const b = el.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (b.top + b.height / 2 - innerHeight / 2) / innerHeight));
        el.style.setProperty("--p", p);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const track = TRACKS[active];
  const step = (n) => { setActive((active + n + TRACKS.length) % TRACKS.length); setPlaying(true); };

  return (
    <>
      {/* ---- Navbar ---- */}
      <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
        <a className="nav__brand" href="#top" aria-label="EchoVault home">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            {[3, 8, 13, 18].map((x, i) => <rect key={x} className="nav__bar" style={{ animationDelay: `${i * 0.15}s` }} x={x} y="4" width="3" height="16" rx="1.5" fill="#c9b58a" />)}
          </svg>
          EchoVault
        </a>
        <nav className="nav__links" aria-label="Primary">
          <a href="#songs">Experience</a>
          <a href="#crown">Design</a>
          <a href="#colors">Colors</a>
          <a href="#features">Features</a>
          <a className="nav__cta" href="#reserve">Reserve</a>
        </nav>
      </header>

      <main id="top">
        {/* ---- Hero: photo panel with headline overlapping its edge ---- */}
        <section className="hero" ref={heroRef}>
          <div className="hero__copy">
            <h1 className="hero__title">
              <span className="mask"><span className="mask__in" style={{ animationDelay: "0.1s" }}>Hear</span></span>
              <span className="mask"><span className="mask__in hero__title--dim" style={{ animationDelay: "0.25s" }}>Everything.</span></span>
            </h1>
            <p className="hero__lines">
              Silence you can step into.<br />
              Sound that surrounds you.<br />
              Every detail. Every emotion.
            </p>
            <div className="hero__actions">
              <a className="btn" href="#reserve"><span>Reserve yours</span></a>
              <a className="link" href="#songs">Hear the difference</a>
            </div>
          </div>

          <figure className="hero__media">
            <div className="hero__frame">
              <img className="hero__img" src={heroImg} width="736" height="1308" alt="EchoVault Vault One headphones in black, shot in low light" />
            </div>
            {/* Rotating text badge */}
            <svg className="hero__badge" viewBox="0 0 120 120" aria-hidden="true">
              <defs><path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
              <text fontSize="9.5" letterSpacing="2.6" fill="#f2f0eb"><textPath href="#circ">Hear every detail · Feel every moment · </textPath></text>
              <circle cx="60" cy="60" r="4" fill="#c9b58a" />
            </svg>
          </figure>
        </section>

        {/* ---- Ticker ---- */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((k) => <div className="ticker__set" key={k}>{TICKER.map((w) => <span key={w + k}>{w}</span>)}</div>)}
          </div>
        </div>

        {/* ---- Floating songs ---- */}
        <section className="songs" id="songs">
          <h2 className="songs__title" data-reveal>Escaping reality,<br />one song at a time.</h2>
          <p className="songs__sub" data-reveal>Pick a track. Vault One does the rest.</p>

          <div className="stage" ref={stageRef} data-reveal>
            <div className="cluster">
              {TRACKS.map((s, i) => (
                <div key={s.t} className="song" style={{ left: `${s.x}%`, top: `${s.y}%`, "--d": s.d, "--r": `${s.r}deg`, zIndex: i === active ? 20 : i }}>
                  <div className="song__float" style={{ animationDelay: `${i * -0.7}s`, animationDuration: `${5 + (i % 3)}s` }}>
                    <button className={`song__body ${i === active ? "is-active" : ""}`} onClick={() => { setActive(i); setPlaying(true); }} aria-label={`Play ${s.t} by ${s.a}`}>
                      <Art kind={s.art} color={s.c} />
                      <span className="song__t">{s.t}</span>
                      <span className="song__a">{s.a}</span>
                      <span className="song__bar"><i key={i === active ? track.t : "x"} className={i === active && playing ? "run" : ""} /></span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Photo cropped into a circle; rings pulse while music plays */}
            <div className="stage__base">
              <svg className="stage__arrow" viewBox="0 0 120 80" aria-hidden="true">
                <path pathLength="1" d="M8 10 C20 70 70 78 108 44 M96 38 L109 44 L100 56" fill="none" stroke="#c9b58a" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className={`orb ${playing ? "is-on" : ""}`}>
                <i /><i />
                <div className="orb__clip"><img src={heroImg} alt="" /></div>
              </div>
            </div>

            <div className="player" role="group" aria-label="Now playing">
              <div className="player__eq" aria-hidden="true">
                {[0, 1, 2, 3].map((n) => <i key={n} className={playing ? "on" : ""} style={{ animationDelay: `${n * 0.12}s` }} />)}
              </div>
              <div className="player__meta"><strong>{track.t}</strong><span>{track.a}</span></div>
              <div className="player__btns">
                <button onClick={() => step(-1)} aria-label="Previous track"><svg viewBox="0 0 16 16"><path d="M4 3v10M13 3L6 8l7 5z" fill="#f2f0eb" stroke="#f2f0eb" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>
                <button className="player__play" onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause" : "Play"}>
                  {playing
                    ? <svg viewBox="0 0 16 16"><rect x="3.5" y="3" width="3" height="10" fill="#121316" /><rect x="9.5" y="3" width="3" height="10" fill="#121316" /></svg>
                    : <svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z" fill="#121316" /></svg>}
                </button>
                <button onClick={() => step(1)} aria-label="Next track"><svg viewBox="0 0 16 16"><path d="M12 3v10M3 3l7 5-7 5z" fill="#f2f0eb" stroke="#f2f0eb" strokeWidth="1.5" strokeLinejoin="round" /></svg></button>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Crown detail (macro photo) ---- */}
        <section className="crown" id="crown">
          <div className="crown__media" ref={crownRef} data-reveal>
            <img src={crownImg} width="1200" height="2133" loading="lazy" alt="Close-up of the Vault One crown dial and aluminum ear cup" />
          </div>
          <div className="crown__copy" data-reveal>
            <h2>The crown.</h2>
            <p>Turn it for volume. Press it to pause. Every ridge is cut by hand, so the control feels as good as the sound.</p>
            <div className="stats">
              <Stat to={60} unit="h" label="Battery life" />
              <Stat to={40} unit="mm" label="Driver size" />
              <Stat to={48} unit="k/s" label="Noise sampling" />
            </div>
          </div>
        </section>

        {/* ---- Colorways ---- */}
        <section className="colors" id="colors">
          <div className="colors__copy" data-reveal>
            <h2 className="colors__title">Make it yours.</h2>
            <p className="colors__sub">Five finishes. Headband, cushions and aluminum cups are matched in every one.</p>
            <div className="colors__name" aria-live="polite">
              <span className="mask"><span className="mask__in" key={VARIANTS[variant].name}>{VARIANTS[variant].name}</span></span>
            </div>
            <p className="colors__note" key={VARIANTS[variant].name + "-note"}>{VARIANTS[variant].note}</p>
            <div className="swatches" role="radiogroup" aria-label="Choose a finish">
              {VARIANTS.map((v, i) => (
                <button key={v.name} role="radio" aria-checked={i === variant} aria-label={v.name} className={`swatch ${i === variant ? "is-on" : ""}`} style={{ "--sw": v.hex }} onClick={() => setVariant(i)}><i /></button>
              ))}
            </div>
            <a className="btn" href="#reserve"><span>Reserve in {VARIANTS[variant].name}</span></a>
          </div>
          <div className="colors__stage" data-reveal>
            {VARIANTS.map((v, i) => (
              <img key={v.name} className={i === variant ? "is-on" : ""} src={v.img} loading="lazy" alt={`Vault One in ${v.name}`} />
            ))}
          </div>
        </section>

        {/* ---- Features ---- */}
        <section className="features" id="features">
          <h2 className="features__title" data-reveal>Built for the part of the day that is yours.</h2>
          <ul className="features__list">
            {FEATURES.map(([h, p], i) => (
              <li key={h} className="feature" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <h3>{h}</h3>
                <p>{p}</p>
                <span className="feature__line" />
              </li>
            ))}
          </ul>
        </section>

        {/* ---- Reserve ---- */}
        <section className="reserve" id="reserve">
          <div className="reserve__inner" data-reveal>
            <h2>Midnight Black. From $499.</h2>
            <p>Leave your email and we will hold a pair in your name when the first batch ships.</p>
            <form className="reserve__form" onSubmit={(e) => { e.preventDefault(); if (email) setDone(true); }}>
              <label className="sr" htmlFor="email">Email address</label>
              <input id="email" type="email" required placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} disabled={done} />
              <button className={`btn ${done ? "btn--done" : ""}`} type="submit" disabled={done}>
                <span>{done ? "Reserved" : "Reserve yours"}</span>
                {done && <svg viewBox="0 0 16 16" aria-hidden="true"><path pathLength="1" d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#121316" strokeWidth="2" strokeLinecap="round" /></svg>}
              </button>
            </form>
            <p className="reserve__note" aria-live="polite">{done ? "You are on the list. Check your inbox." : "No payment needed to reserve."}</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p className="footer__word" aria-hidden="true">EchoVault</p>
        <div className="footer__row">
          <span>&copy; 2026 EchoVault</span>
          <span>Privacy</span><span>Terms</span><span>Support</span>
        </div>
      </footer>
    </>
  );
}