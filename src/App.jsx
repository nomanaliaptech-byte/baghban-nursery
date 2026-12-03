import { useState, useEffect, useRef, createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useParams, useLocation, useSearchParams } from "react-router-dom";
import "./App.css";

/* ============ SETTINGS (yahan apni info badlein) ============ */
const PHONE = "0300-1234567";
const WA = "923001234567"; // 92 + number (bina 0 ke)
const BANK = { bank: "Bank Al Habib", title: "Noman Ali Zafar", number: "117600950055420" };
/* Photos: pehle product ki apni photo, phir category ki photo, phir naram placeholder.
   Product:  public/images/products/<naam>.jpg   (jaise snake-plant.jpg)
   Category: public/images/categories/<sub>.jpg  (jaise indoor.jpg, outdoor.jpg ...) */
const catImg = (sub) => `/images/categories/${sub}.jpg`;
const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;

/* ============ NAVIGATION (menu + sub pages yahin se bante hain) ============ */
const NAV = [
  { label: "Plants", path: "/plants", kids: [["Indoor Plants", "indoor"], ["Outdoor Plants", "outdoor"], ["Fruit Plants", "fruit"], ["Flowering & Roses", "flowering"], ["Palms", "palms"], ["Succulents & Cactus", "succulents"], ["Herbs", "herbs"]] },
  { label: "Pots & Care", path: "/care", kids: [["Pots & Planters", "pots"], ["Soil & Compost", "soil"], ["Fertilizers", "fertilizer"], ["Pesticides", "pesticides"], ["Seeds & Lawn", "seeds"]] },
  { label: "Gifts & Sets", path: "/gifts", kids: [["Plant Sets", "sets"], ["Under Rs 2,500", "under-2500"], ["Corporate Gifts", "corporate"]] },
  { label: "Landscaping", path: "/landscaping", kids: [["Home Gardens", "garden"], ["Lawn Making", "lawn"], ["Rooftop & Terrace", "rooftop"], ["Office Plant Rental", "office"]] },
  { label: "Our Work", path: "/projects" },
  { label: "Plant Finder", path: "/finder" },
];

/* ============ PRODUCTS: [naam, urdu, price, section, sub, emoji, light] ============ */
const P = [
  ["Snake Plant", "سنیک پلانٹ", 1800, "plants", "indoor", "🌿", "low"],
  ["Money Plant", "منی پلانٹ", 1200, "plants", "indoor", "🍃", "low"],
  ["Peace Lily", "پیس للی", 2500, "plants", "indoor", "🌼", "low"],
  ["ZZ Plant", "زیڈ زیڈ", 3500, "plants", "indoor", "🌱", "low"],
  ["Boston Fern", "فرن", 1800, "plants", "indoor", "🌿", "bright"],
  ["Aglaonema", "ایگلونیما", 2800, "plants", "indoor", "🪴", "low"],
  ["Bougainvillea", "بوگن ویلیا", 1500, "plants", "outdoor", "🌸", "bright"],
  ["Jasmine (Chameli)", "چمبیلی", 900, "plants", "outdoor", "🤍", "bright"],
  ["Gulmohar", "گلمہر", 1800, "plants", "outdoor", "🌳", "bright"],
  ["Curtain Creeper", "سہرا بیل", 1100, "plants", "outdoor", "🌿", "bright"],
  ["Guava (Sardar)", "امرود", 2200, "plants", "fruit", "🍐", "bright"],
  ["Lemon", "لیموں", 1900, "plants", "fruit", "🍋", "bright"],
  ["Mango (Grafted)", "آم", 3200, "plants", "fruit", "🥭", "bright"],
  ["Mulberry (Shahtoot)", "شہتوت", 1600, "plants", "fruit", "🫐", "bright"],
  ["Rose (Red)", "گلاب", 800, "plants", "flowering", "🌹", "bright"],
  ["Rose (Yellow)", "گلاب", 800, "plants", "flowering", "🌼", "bright"],
  ["Hibiscus", "گڑھل", 950, "plants", "flowering", "🌺", "bright"],
  ["Areca Palm", "اریکا پام", 3000, "plants", "palms", "🌴", "bright"],
  ["Yellow Cane Palm", "کین پام", 2500, "plants", "palms", "🌴", "bright"],
  ["Aloe Vera", "ایلو ویرا", 700, "plants", "succulents", "🪴", "bright"],
  ["Grafted Cactus", "کیکٹس", 650, "plants", "succulents", "🌵", "bright"],
  ["Jade Plant", "جیڈ", 1100, "plants", "succulents", "🌱", "bright"],
  ["Mint (Pudina)", "پودینہ", 300, "plants", "herbs", "🌿", "bright"],
  ["Basil (Tulsi)", "تلسی", 350, "plants", "herbs", "🌿", "bright"],
  ["Ceramic Pot (Medium)", "", 1500, "care", "pots", "🏺", ""],
  ["Hanging Planter", "", 900, "care", "pots", "🪴", ""],
  ["Potting Soil 5kg", "", 800, "care", "soil", "🟤", ""],
  ["Organic Compost 5kg", "", 700, "care", "soil", "♻️", ""],
  ["Plant Booster Fertilizer", "", 1500, "care", "fertilizer", "🧪", ""],
  ["Neem Oil Spray", "", 850, "care", "pesticides", "🧴", ""],
  ["Bermuda Grass Seed", "", 2900, "care", "seeds", "🌾", ""],
  ["Flower Seeds Mix", "", 400, "care", "seeds", "🌻", ""],
  ["Starter Set (3 Plants)", "", 4500, "gifts", "sets", "🎁", ""],
  ["Snake Plant Pair", "", 2200, "gifts", "sets", "🎁", ""],
  ["Lucky Bamboo", "", 2000, "gifts", "under-2500", "🎍", ""],
  ["Desk Plant Gift Box", "", 3800, "gifts", "corporate", "💼", ""],
];

const LAND = {
  garden: ["Home Gardens", "🏡", "Complete garden design for your house: layout, plant selection, planting and maintenance.", ["Site visit and design plan", "Plants chosen for your sunlight", "Planting and soil preparation", "Monthly maintenance option"]],
  lawn: ["Lawn Making", "🌾", "Imported grass, proper levelling and feeding so your lawn stays green through the year.", ["Levelling and soil prep", "Bermuda or winter grass seeding", "Lawn food schedule", "Seed quantity worked out for your marla"]],
  rooftop: ["Rooftop & Terrace", "🏙️", "Light, weather-ready planting for terraces and rooftops, with pots, drainage and irrigation.", ["Weight-safe planter layout", "Drip irrigation", "Heat-tolerant plants", "Fruit and herb corners"]],
  office: ["Office Plant Rental", "🏢", "Healthy plants delivered to your office and looked after by our team every month.", ["Plants matched to office light", "Monthly care visits", "Free replacement of weak plants", "Reception and desk options"]],
};

const REVIEWS = [
  ["Plants arrived fresh and well packed. Even the leaves were intact.", "Ayesha K.", "Karachi"],
  ["They helped me pick a plant for a dark room. It is still thriving.", "Hamza R.", "Karachi"],
  ["Our lawn is green again in winter. Clear advice, fair price.", "Bilal A.", "Hyderabad"],
  ["The rooftop garden they made is the best part of our house.", "Mahnoor S.", "Karachi"],
];
const FAQ = [
  ["Do you deliver across Pakistan?", "Yes. We deliver to all major cities by courier. Delivery usually takes 2 to 5 working days."],
  ["What if my plant arrives damaged?", "Send us a photo on WhatsApp within 24 hours and we will arrange a replacement."],
  ["Can I pay cash on delivery?", "Yes. You can also pay online by card, bank transfer, Easypaisa or JazzCash."],
  ["Do you do landscaping outside Karachi?", "Send us your city and area on WhatsApp and we will tell you if we can visit."],
];
const SLIDES = [
  ["Bring nature home", "Healthy indoor plants, delivered to your door.", "/plants/indoor", "Shop indoor plants", "linear-gradient(120deg,#244a36,#5d8f6a)"],
  ["Build your dream garden", "Outdoor, fruit and flowering plants for every season.", "/plants/outdoor", "Shop outdoor plants", "linear-gradient(120deg,#2d5a3d,#8fae6a)"],
  ["Landscaping, done right", "Lawns, rooftops and full gardens by our own team.", "/landscaping", "Get a free quote", "linear-gradient(120deg,#244a36,#7fa88a)"],
  ["Gifts that keep growing", "Plant sets for every occasion, wrapped and ready.", "/gifts", "Explore gifts", "linear-gradient(120deg,#5b4a2a,#c9a24d)"],
];

/* ============ CART (cart ka saara logic yahan hai) ============ */
const CartCtx = createContext(null);
const useCart = () => useContext(CartCtx);
function CartProvider({ children }) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem("baghban-cart")) || {}; } catch { return {}; } });
  const [toast, setToast] = useState("");
  useEffect(() => { try { localStorage.setItem("baghban-cart", JSON.stringify(cart)); } catch { /* ignore */ } }, [cart]);
  const setQty = (name, qty) => {
    if (qty > (cart[name] || 0)) { setToast(`${name} added to cart`); clearTimeout(window.__bt); window.__bt = setTimeout(() => setToast(""), 1800); }
    setCart((c) => { const n = { ...c }; if (qty <= 0) delete n[name]; else n[name] = qty; return n; });
  };
  const items = P.filter((p) => cart[p[0]]).map((p) => ({ p, qty: cart[p[0]] }));
  const count = items.reduce((a, i) => a + i.qty, 0);
  const total = items.reduce((a, i) => a + i.qty * i.p[2], 0);
  return (
    <CartCtx.Provider value={{ cart, setQty, items, count, total, clear: () => setCart({}) }}>
      {children}
      <div className={"toast" + (toast ? " show" : "")} role="status">{toast}</div>
    </CartCtx.Provider>
  );
}

function Stepper({ name }) {
  const { cart, setQty } = useCart();
  const q = cart[name] || 0;
  return (
    <div className="stepper">
      <button onClick={() => setQty(name, q - 1)} aria-label="Remove one">−</button>
      <span>{q}</span>
      <button onClick={() => setQty(name, q + 1)} aria-label="Add one">+</button>
    </div>
  );
}

/* ============ HELPERS ============ */
const hue = (t) => [...t].reduce((a, c) => a + c.charCodeAt(0), 0);

function Fan({ angles, len, color, w = 12, y = 105 }) {
  return angles.map((a, i) => (
    <g key={i} transform={`rotate(${a} 100 ${y})`}>
      <path d={`M100 ${y} C${100 - w} ${y - len * 0.45} ${100 - w * 0.6} ${y - len * 0.85} 100 ${y - len} C${100 + w * 0.6} ${y - len * 0.85} ${100 + w} ${y - len * 0.45} 100 ${y}Z`} fill={color} opacity={i % 2 ? 0.85 : 1} />
    </g>
  ));
}

function Reveal({ children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); o.disconnect(); } }, { threshold: 0.12 });
    o.observe(ref.current);
    return () => o.disconnect();
  }, []);
  return <div ref={ref} className={"reveal" + (on ? " in" : "")}>{children}</div>;
}

function Count({ to, suffix = "" }) {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now();
      const tick = (t) => { const k = Math.min((t - t0) / 1600, 1); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    o.observe(ref.current);
    return () => o.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}

/* Photo na ho to box ke shade ke mutabiq halki (tonal) tasveer */
function PhArt({ sub }) {
  const leaf = "#6f9a7c", pot = "#8fb09a", pale = "#f3f6ea";
  const Pot = <g fill={pot}><path d="M74 104h52l-7 34H81z" /><rect x="70" y="99" width="60" height="9" rx="3" /></g>;
  let body;
  if (sub === "outdoor" || sub === "fruit") body = <g className="sway"><rect x="96" y="70" width="8" height="42" fill={pot} /><circle cx="100" cy="52" r="30" fill={leaf} /><circle cx="78" cy="68" r="20" fill={leaf} opacity=".85" /><circle cx="122" cy="68" r="20" fill={leaf} opacity=".85" /></g>;
  else if (sub === "palms") body = <><g className="sway"><Fan angles={[-75, -45, -15, 15, 45, 75]} len={86} color={leaf} w={7} /></g>{Pot}</>;
  else if (["soil", "fertilizer", "pesticides", "seeds"].includes(sub)) body = <g><rect x="72" y="40" width="56" height="88" rx="10" fill={pot} /><circle cx="100" cy="84" r="18" fill={pale} opacity=".75" /><path d="M100 94c-8-8-6-18 0-24 6 6 8 16 0 24z" fill={leaf} /></g>;
  else if (["sets", "under-2500", "corporate"].includes(sub)) body = <><g className="sway"><Fan angles={[-30, 0, 30]} len={40} color={leaf} y={78} /></g><g fill={pot}><rect x="66" y="84" width="68" height="46" rx="4" /><rect x="62" y="74" width="76" height="14" rx="4" /></g><rect x="96" y="74" width="8" height="56" fill={pale} opacity=".75" /></>;
  else if (sub === "pots") body = <><g className="sway"><Fan angles={[-30, 0, 30]} len={30} color={leaf} y={98} /></g><g transform="translate(100 120) scale(1.35) translate(-100 -120)">{Pot}</g></>;
  else { const sc = sub === "succulents"; body = <><g className="sway"><Fan angles={sc ? [-42, -21, 0, 21, 42] : [-48, -24, 0, 24, 48]} len={sc ? 46 : 66} w={sc ? 9 : 12} color={leaf} /></g>{Pot}</>; }
  return <svg className="phart" viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="100" cy="140" rx="46" ry="5" fill={leaf} opacity=".18" />{body}</svg>;
}

function Thumb({ p }) {
  const [stage, setStage] = useState(0);
  const slug = p[0].toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const cat = NAV.flatMap((n) => n.kids || []).find((k) => k[1] === p[4])?.[0] || "";
  if (stage > 1) return <div className="thumb"><div className="ph"><PhArt sub={p[4]} /><small>{cat}</small></div></div>;
  const src = stage === 0 ? `/images/products/${slug}.jpg` : catImg(p[4]);
  return <div className="thumb"><img key={stage} src={src} alt={p[0]} loading="lazy" onError={() => setStage(stage + 1)} /></div>;
}

function Card({ p }) {
  const { cart, setQty } = useCart();
  const h = hue(p[0]);
  const tag = h % 5 === 0 ? "Best seller" : h % 7 === 0 ? "New" : "";
  return (
    <article className="card">
      <div className="media">{tag && <span className="badge">{tag}</span>}<Thumb p={p} /></div>
      <h3>{p[0]}</h3>
      {p[1] && <small>{p[1]}</small>}
      <div className="prow">
        <b>Rs {p[2].toLocaleString()}</b>
        {cart[p[0]] ? <Stepper name={p[0]} /> : <button className="add" onClick={() => setQty(p[0], 1)} aria-label={`Add ${p[0]} to cart`}>+ Add</button>}
      </div>
    </article>
  );
}

function PageHead({ title, text, crumbs }) {
  return (
    <div className="pagehead">
      <div className="wrap">
        <p className="crumbs">{crumbs.map((c, i) => <span key={i}>{c[1] ? <Link to={c[1]}>{c[0]}</Link> : c[0]}{i < crumbs.length - 1 && " / "}</span>)}</p>
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </div>
  );
}

/* ============ HEADER + SLIDER ============ */
const EYE = ["New season arrivals", "Garden favourites", "The landscaping studio", "The gift edit"];

function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(null);
  const [sc, setSc] = useState(false);
  const { pathname } = useLocation();
  const { count } = useCart();
  useEffect(() => { setOpen(false); setMega(null); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { const f = () => setSc(window.scrollY > 40); f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <header className={"header" + (sc ? " sc" : "")}>
      <div className="topbar">Free delivery across Pakistan · Cash on delivery · WhatsApp {PHONE}</div>
      <div className="bar wrap">
        <Link to="/" className="logo" aria-label="Baghban Nursery home"><img src="/images/logo.png" alt="Baghban Nursery" /></Link>
        <Link to="/cart" className="cartbtn" aria-label="Cart">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 8h14l-1.2 11H6.2z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
          {count > 0 && <i>{count}</i>}
        </Link>
        <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? "✕" : "☰"}</button>
        <nav className={"menu" + (open ? " open" : "")}>
          {NAV.map((n) => (
            <div key={n.path} className="item" onMouseEnter={() => setMega(n.path)} onMouseLeave={() => setMega(null)}>
              <NavLink to={n.path}>{n.label}{n.kids && " ▾"}</NavLink>
              {n.kids && (
                <div className={"mega" + (mega === n.path ? " show" : "")}>
                  {n.kids.map(([l, s]) => <Link key={s} to={`${n.path}/${s}`}>{l}</Link>)}
                </div>
              )}
            </div>
          ))}
          <a className="btn sm wabtn" href={wa("Hi Baghban Nursery, ")} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </div>
    </header>
  );
}

function Slider() {
  const [i, setI] = useState(0);
  const go = (d) => setI((x) => (x + d + SLIDES.length) % SLIDES.length);
  useEffect(() => { const t = setInterval(() => go(1), 6500); return () => clearInterval(t); }, []);
  return (
    <section className="slider">
      {SLIDES.map((s, n) => (
        <div key={n} className={"slide" + (n === i ? " active" : "")}>
          <div className="bg" style={{ backgroundImage: `url(/images/slide${n + 1}.jpg), ${s[4]}` }} />
          <div className="shade" />
          <svg className="heroart" viewBox="0 0 400 300" aria-hidden="true">
            <g className="sway" opacity=".22" transform="translate(230 0)"><Fan angles={[-62, -36, -10, 16, 42, 66]} len={250} color="#fff" w={34} y={300} /></g>
            <g className="sway slow" opacity=".3" transform="translate(120 20)"><Fan angles={[-50, -25, 0, 25, 50]} len={190} color="#e9b32e" w={26} y={300} /></g>
          </svg>
          <div className="caption wrap">
            <span className="eyebrow">{EYE[n]}</span>
            <h1>{s[0]}</h1>
            <p>{s[1]}</p>
            <div className="ctas"><Link className="btn gold" to={s[2]}>{s[3]}</Link><a className="btn ghost light" href={wa("Hi Baghban Nursery, ")} target="_blank" rel="noreferrer">Chat with us</a></div>
          </div>
        </div>
      ))}
      <button className="arrow l" onClick={() => go(-1)} aria-label="Previous">‹</button>
      <button className="arrow r" onClick={() => go(1)} aria-label="Next">›</button>
      <div className="dots">{SLIDES.map((_, n) => <button key={n} className={n === i ? "on" : ""} onClick={() => setI(n)} aria-label={`Slide ${n + 1}`} />)}</div>
      <div className="progress"><i key={i} /></div>
    </section>
  );
}

function ToTop() {
  const [on, setOn] = useState(false);
  useEffect(() => { const f = () => setOn(window.scrollY > 600); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f); }, []);
  return <button className={"totop" + (on ? " show" : "")} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button>;
}

/* ============ PAGES ============ */
function DeptArt() {
  return (
    <svg className="deptart" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g transform="translate(150 0)"><g className="sway" opacity=".17"><Fan angles={[-60, -35, -10, 15, 40, 65]} len={250} color="#fff" w={34} y={300} /></g></g>
      <g transform="translate(40 30)"><g className="sway slow" opacity=".14"><Fan angles={[-50, -25, 0, 25, 50]} len={190} color="#e6cb82" w={26} y={300} /></g></g>
    </svg>
  );
}

const DEPTS = [
  ["plants", "Plants", "Indoor, outdoor, fruit and flowering plants, grown and checked by us.", "/plants", "d1"],
  ["care", "Pots & Care", "Pots, soil, fertilizer and everything that keeps plants healthy.", "/care", "d2"],
  ["gifts", "Gifts & Sets", "Wrapped plant sets for birthdays, weddings and offices.", "/gifts", "d3"],
  ["landscaping", "Landscaping", "Lawns, rooftops and complete gardens, designed and planted by our own team.", "/landscaping", "d4"],
];
const NEEDS = [["Low light", "Bedrooms & offices", "/plants?light=low"], ["Bright & sunny", "Balconies & gardens", "/plants?light=bright"], ["Flowering", "Colour all year", "/plants/flowering"], ["Fruit trees", "Grow your own", "/plants/fruit"], ["Gift sets", "Ready to give", "/gifts"]];

function Home() {
  return (
    <>
      <Slider />
      <div className="trust wrap">
        {[["🚚", "Free delivery", "Across Pakistan"], ["💵", "Cash on delivery", "Or pay online"], ["🌿", "Arrives healthy", "Photo within 24 hours, we replace it"], ["💬", "Expert advice", "On WhatsApp every day"]].map((t) => <div key={t[1]}><span>{t[0]}</span><b>{t[1]}</b><small>{t[2]}</small></div>)}
      </div>
      {/* NOTE: ye numbers namoona hain, apne asli numbers likhein */}
      <section className="stats"><div className="wrap">
        {[[250, "+", "Plants & products"], [2000, "+", "Happy customers"], [15, "+", "Cities delivered"]].map((x) => <div key={x[2]}><b><Count to={x[0]} suffix={x[1]} /></b><span>{x[2]}</span></div>)}
      </div></section>
      <section className="wrap sec"><Reveal>
        <h2>Find what you need</h2>
        <div className="bento">
          {DEPTS.map((d) => {
            const n = NAV.find((x) => x.path === d[3]);
            return (
              <div key={d[0]} className={"dept " + d[4]}>
                <img src={`/images/categories/${d[0]}.jpg`} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} />
                <DeptArt />
                <div className="dbody">
                  <h3>{d[1]}</h3>
                  <p>{d[2]}</p>
                  <div className="dpills">{n.kids.slice(0, 7).map(([l, k]) => <Link key={k} to={`${n.path}/${k}`}>{l}</Link>)}</div>
                  <Link className="dmore" to={d[3]}>Shop all →</Link>
                </div>
              </div>
            );
          })}
        </div>
        <div className="needs">{NEEDS.map((x) => <Link key={x[0]} to={x[2]} className="need"><b>{x[0]}</b><small>{x[1]}</small></Link>)}</div>
      </Reveal></section>
      <section className="wrap sec"><Reveal>
        <h2>Most loved right now</h2>
        <div className="grid">{[0, 2, 5, 11, 14, 17, 19, 33].map((n) => <Card key={n} p={P[n]} />)}</div>
        <p className="center"><Link className="btn ghost" to="/plants">See all plants</Link></p>
      </Reveal></section>
      <section className="band"><Reveal><div className="wrap split">
        <div><h2>Not sure which plant to get?</h2><p>Tell us where the plant will live and how much light it gets. You get a short list that will actually survive there.</p><Link className="btn gold" to="/finder">Find my plant</Link></div>
        <div className="big"><span>Find<br />your<br />plant</span></div>
      </div></Reveal></section>
      <section className="wrap sec"><Reveal>
        <h2>Landscaping by our own team</h2>
        <div className="grid4">{Object.entries(LAND).map(([k, v]) => <Link key={k} to={`/landscaping/${k}`} className="svc"><span>{v[1]}</span><h3>{v[0]}</h3><p>{v[2]}</p></Link>)}</div>
      </Reveal></section>
      <section className="wrap sec"><Reveal>
        <h2>Why Baghban over a local nursery</h2>
        <table className="cmp"><tbody>
          <tr><th></th><th>Baghban</th><th>Local nursery</th></tr>
          <tr><td>Getting it home</td><td>Delivered free</td><td>You arrange transport</td></tr>
          <tr><td>Advice after buying</td><td>WhatsApp, every day</td><td>Go back and ask</td></tr>
          <tr><td>If it arrives damaged</td><td>Photo in 24 hours, we replace it</td><td>Check before you leave</td></tr>
        </tbody></table>
      </Reveal></section>
      <section className="wrap sec"><Reveal>
        <h2>What customers say</h2>
        <div className="grid4">{REVIEWS.map((r) => <blockquote key={r[1]}><p>“{r[0]}”</p><cite>{r[1]}, {r[2]}</cite></blockquote>)}</div>
      </Reveal></section>
      <section className="wrap sec narrow"><Reveal>
        <h2>Questions</h2>
        {FAQ.map((f) => <details key={f[0]}><summary>{f[0]}</summary><p>{f[1]}</p></details>)}
      </Reveal></section>
    </>
  );
}

function Listing({ section, sub, light }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("");
  let items = P.filter((p) => p[3] === section && (!sub || p[4] === sub) && (!light || p[6] === light) && p[0].toLowerCase().includes(q.toLowerCase()));
  if (sort) items = [...items].sort((a, b) => (sort === "low" ? a[2] - b[2] : b[2] - a[2]));
  return (
    <>
      <div className="tools">
        <input placeholder="Search in this page" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={sort} onChange={(e) => setSort(e.target.value)}><option value="">Sort: Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
      </div>
      {items.length ? <div className="grid">{items.map((p) => <Card key={p[0]} p={p} />)}</div> : <p className="empty">Nothing here yet. Message us on WhatsApp and we will find it for you.</p>}
    </>
  );
}

function Section() {
  const { section, sub } = useParams();
  const [sp] = useSearchParams();
  const light = sp.get("light");
  const n = NAV.find((x) => x.path === "/" + section);
  const k = sub && n?.kids?.find((x) => x[1] === sub);
  if (!n || !n.kids || (sub && !k)) return <NotFound />;
  return (
    <>
      <PageHead title={light ? (light === "low" ? "Low-light plants" : "Bright & sunny plants") : k ? k[0] : n.label} crumbs={[["Home", "/"], [n.label, k ? n.path : null], ...(k ? [[k[0]]] : [])]} />
      <div className="wrap sec">
        <div className="chips">{n.kids.map(([l, s]) => <NavLink key={s} to={`${n.path}/${s}`}>{l}</NavLink>)}</div>
        <Listing section={section} sub={sub} light={light} />
      </div>
    </>
  );
}

function QuoteForm({ type }) {
  const [f, setF] = useState({ name: "", area: "", size: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = () => window.open(wa(`Hi Baghban Nursery, I need a quote for ${type}. Name: ${f.name}. Area: ${f.area}. Size: ${f.size}.`), "_blank");
  return (
    <div className="form">
      <h3>Get a free quote</h3>
      <input placeholder="Your name" value={f.name} onChange={set("name")} />
      <input placeholder="Area / city" value={f.area} onChange={set("area")} />
      <input placeholder="Size (marla / kanal / sq ft)" value={f.size} onChange={set("size")} />
      <button className="btn" onClick={send}>Send on WhatsApp</button>
    </div>
  );
}

/* ====== OUR WORK ======
   SAMPLE projects hain: apne asli projects yahan likhein.
   id     = photo ke naam ka hissa:  public/images/projects/<id>-1.jpg, <id>-2.jpg ...
   photos = us project ki kitni photos hain
   type   = garden | lawn | rooftop | office                                              */
const PROJECTS = [
  { id: "lawn-makeover", title: "Front Lawn Makeover", type: "lawn", place: "Karachi", size: "10 marla", text: "Levelling, new soil and Bermuda grass, with a feeding schedule for the whole year.", photos: 3 },
  { id: "rooftop-terrace", title: "Rooftop Terrace Garden", type: "rooftop", place: "Karachi", size: "1,200 sq ft", text: "Weight-safe planters, drip irrigation and heat-tolerant plants for a usable green terrace.", photos: 3 },
  { id: "family-garden", title: "Family Home Garden", type: "garden", place: "Karachi", size: "1 kanal", text: "Complete garden design with a seating area, flowering borders and shade trees.", photos: 4 },
  { id: "office-greens", title: "Office Reception Greens", type: "office", place: "Karachi", size: "Reception and desks", text: "Low-light plants matched to the office, with monthly care visits.", photos: 2 },
  { id: "fruit-corner", title: "Backyard Fruit Corner", type: "garden", place: "Karachi", size: "5 marla", text: "Guava, lemon and herbs planted for a small family kitchen garden.", photos: 3 },
  { id: "winter-lawn", title: "Winter Lawn Renewal", type: "lawn", place: "Karachi", size: "1 kanal", text: "Over-seeding and feeding to keep the lawn green through winter.", photos: 2 },
];

function ProjImg({ p, n = 1 }) {
  const [bad, setBad] = useState(false);
  const map = { garden: "outdoor", lawn: "seeds", rooftop: "palms", office: "indoor" };
  if (bad) return <div className="ph"><PhArt sub={map[p.type]} /><small>Photo coming soon</small></div>;
  return <img src={`/images/projects/${p.id}-${n}.jpg`} alt={p.title} loading="lazy" onError={() => setBad(true)} />;
}

function Lightbox({ p, onClose }) {
  const [i, setI] = useState(1);
  const n = p.photos;
  const next = () => setI((x) => (x % n) + 1);
  const prev = () => setI((x) => ((x - 2 + n) % n) + 1);
  useEffect(() => {
    const k = (e) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  });
  return (
    <div className="lb" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="lbbox" onClick={(e) => e.stopPropagation()}>
        <button className="lbx" onClick={onClose} aria-label="Close">✕</button>
        <div className="lbimg">
          <ProjImg key={i} p={p} n={i} />
          {n > 1 && <><button className="lbn l" onClick={prev} aria-label="Previous photo">‹</button><button className="lbn r" onClick={next} aria-label="Next photo">›</button><span className="lbcount">{i} / {n}</span></>}
        </div>
        <div className="lbtext">
          <small>{LAND[p.type][0]} · {p.place} · {p.size}</small>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <a className="btn sm" href={wa(`Hi Baghban Nursery, I like your project "${p.title}". I want something similar.`)} target="_blank" rel="noreferrer">Get a similar quote</a>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  const [f, setF] = useState("all");
  const [open, setOpen] = useState(null);
  const list = PROJECTS.filter((p) => f === "all" || p.type === f);
  return (
    <>
      <PageHead title="Our Work" text="Real gardens, lawns and rooftops planted by our own team." crumbs={[["Home", "/"], ["Our Work"]]} />
      <div className="wrap sec">
        <div className="chips">
          <button className={f === "all" ? "on" : ""} onClick={() => setF("all")}>All</button>
          {Object.entries(LAND).map(([k, v]) => <button key={k} className={f === k ? "on" : ""} onClick={() => setF(k)}>{v[0]}</button>)}
        </div>
        <div className="pgrid">
          {list.map((p) => (
            <button key={p.id} className="proj" onClick={() => setOpen(p)}>
              <div className="pimg"><ProjImg p={p} /></div>
              <div className="pinfo"><small>{LAND[p.type][0]}</small><h3>{p.title}</h3><span>{p.place} · {p.size}</span></div>
            </button>
          ))}
        </div>
        <div className="cta">
          <h2>Want a garden like this?</h2>
          <p>Send us your area and size on WhatsApp and we will visit, measure and share a plan with a price.</p>
          <Link className="btn" to="/landscaping">Get a free quote</Link>
        </div>
      </div>
      {open && <Lightbox p={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function Landscaping() {
  const { sub } = useParams();
  const d = sub && LAND[sub];
  if (sub && !d) return <NotFound />;
  return (
    <>
      <PageHead title={d ? d[0] : "Landscaping"} text={d ? d[2] : "From a small lawn to a full garden, our team designs, plants and looks after it."} crumbs={[["Home", "/"], ["Landscaping", d ? "/landscaping" : null], ...(d ? [[d[0]]] : [])]} />
      <div className="wrap sec">
        {!d ? (
          <>
            <div className="grid4">{Object.entries(LAND).map(([k, v]) => <Link key={k} to={`/landscaping/${k}`} className="svc"><span>{v[1]}</span><h3>{v[0]}</h3><p>{v[2]}</p></Link>)}</div>
            <p><Link className="btn ghost" to="/projects">See our work</Link></p>
            <h2>How it works</h2>
            <ol className="steps"><li>Send us your area and size on WhatsApp.</li><li>We visit, measure and share a plan with a price.</li><li>We plant, and you approve the result.</li></ol>
          </>
        ) : (
          <>
            <div className="split">
              <div><h2>What is included</h2><ul className="ticks">{d[3].map((x) => <li key={x}>{x}</li>)}</ul></div>
              <QuoteForm type={d[0]} />
            </div>
            <div className="chips">{Object.entries(LAND).map(([k, v]) => <NavLink key={k} to={`/landscaping/${k}`}>{v[0]}</NavLink>)}</div>
          </>
        )}
        {!d && <QuoteForm type="landscaping" />}
      </div>
    </>
  );
}

function Finder() {
  const [where, setWhere] = useState("");
  const [light, setLight] = useState("");
  const indoor = ["indoor", "succulents", "herbs"];
  const res = P.filter((p) => p[3] === "plants" && (where === "in" ? indoor.includes(p[4]) : !indoor.includes(p[4])) && (!light || p[6] === light || where === "out"));
  const Pick = ({ v, set, cur, label }) => <button className={"pick" + (cur === v ? " on" : "")} onClick={() => set(v)}>{label}</button>;
  return (
    <>
      <PageHead title="Plant Finder" text="Two quick questions, then a short list that will do well in your space." crumbs={[["Home", "/"], ["Plant Finder"]]} />
      <div className="wrap sec">
        <h2>Where will it live?</h2>
        <div className="picks"><Pick v="in" set={setWhere} cur={where} label="Inside the house" /><Pick v="out" set={setWhere} cur={where} label="Garden / outside" /></div>
        {where === "in" && <><h2>How much light?</h2><div className="picks"><Pick v="low" set={setLight} cur={light} label="Low light (bedroom, office)" /><Pick v="bright" set={setLight} cur={light} label="Bright window" /></div></>}
        {where && (where === "out" || light) && <><h2>Good picks for you</h2><div className="grid">{res.map((p) => <Card key={p[0]} p={p} />)}</div></>}
      </div>
    </>
  );
}

function About() {
  return (
    <>
      <PageHead title="About Baghban Nursery" crumbs={[["Home", "/"], ["About"]]} />
      <div className="wrap sec narrow">
        <p>Baghban Nursery grows and sells healthy plants, and designs gardens that suit Pakistani weather. Every plant is checked before it leaves us.</p>
        <p>We deliver across Pakistan, answer your plant questions on WhatsApp, and replace anything that arrives damaged.</p>
        <h2>Meet our horticulturist</h2>
        <p>Our expert looks after soil, nutrition and pests, and plans every landscaping job. Write your own story and add a photo here.</p>
      </div>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageHead title="Contact us" crumbs={[["Home", "/"], ["Contact"]]} />
      <div className="wrap sec narrow">
        <p>WhatsApp or call: <b>{PHONE}</b></p>
        <p>Open every day, 10 AM to 6 PM. Replace this with your address.</p>
        <a className="btn" href={wa("Hi Baghban Nursery, ")} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
      </div>
    </>
  );
}

function Cart() {
  const { items, count, total, clear, setQty } = useCart();
  const [f, setF] = useState({ name: "", phone: "", city: "", address: "", pay: "Cash on delivery" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const ready = f.name && f.phone && f.address;
  const send = () => {
    const lines = items.map((i) => `• ${i.p[0]} x ${i.qty} = Rs ${(i.p[2] * i.qty).toLocaleString()}`).join("\n");
    const msg = `New order from Baghban website\n\n${lines}\n\nTotal: Rs ${total.toLocaleString()} (delivery free)\nPayment: ${f.pay}\n\nName: ${f.name}\nPhone: ${f.phone}\nCity: ${f.city}\nAddress: ${f.address}`;
    window.open(wa(msg), "_blank");
  };
  return (
    <>
      <PageHead title="Your cart" crumbs={[["Home", "/"], ["Cart"]]} />
      <div className="wrap sec">
        {!count ? (
          <div className="center"><p className="empty">Your cart is empty. Add a plant to start your order.</p><Link className="btn" to="/plants">Shop plants</Link></div>
        ) : (
          <div className="cartgrid">
            <div>
              {items.map(({ p, qty }) => (
                <div className="line" key={p[0]}>
                  <div className="lthumb">{p[0][0]}</div>
                  <div className="linfo"><b>{p[0]}</b><small>Rs {p[2].toLocaleString()} each</small></div>
                  <Stepper name={p[0]} />
                  <b className="ltotal">Rs {(p[2] * qty).toLocaleString()}</b>
                  <button className="rm" onClick={() => setQty(p[0], 0)} aria-label="Remove">✕</button>
                </div>
              ))}
              <button className="link" onClick={clear}>Clear cart</button>
            </div>
            <div className="form">
              <h3>Checkout</h3>
              <p className="sum"><span>Subtotal ({count} items)</span><b>Rs {total.toLocaleString()}</b></p>
              <p className="sum"><span>Delivery</span><b>Free</b></p>
              <p className="sum tot"><span>Total</span><b>Rs {total.toLocaleString()}</b></p>
              <input placeholder="Full name *" value={f.name} onChange={set("name")} />
              <input placeholder="Phone number *" value={f.phone} onChange={set("phone")} />
              <input placeholder="City" value={f.city} onChange={set("city")} />
              <input placeholder="Full delivery address *" value={f.address} onChange={set("address")} />
              <select value={f.pay} onChange={set("pay")}><option>Cash on delivery</option><option>Bank transfer (Bank Al Habib)</option></select>
              {f.pay !== "Cash on delivery" && (
                <div className="bank">
                  <b>Transfer Rs {total.toLocaleString()} to:</b>
                  <p>{BANK.bank}<br />Account title: {BANK.title}<br />Account number: <code>{BANK.number}</code></p>
                  <button className="link" onClick={() => navigator.clipboard?.writeText(BANK.number)}>Copy account number</button>
                  <small>After paying, send the payment screenshot on WhatsApp. We confirm your order once we see the payment.</small>
                </div>
              )}
              <button className="btn" disabled={!ready} onClick={send}>Place order on WhatsApp</button>
              {!ready && <small>Fill name, phone and address to continue.</small>}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function NotFound() {
  return <div className="wrap sec center"><h1>Page not found</h1><p>This page does not exist. Go back to the shop.</p><Link className="btn" to="/">Home</Link></div>;
}

function Footer() {
  return (
    <footer className="footer"><div className="wrap fgrid">
      <div><div className="logo"><img src="/images/logo.png" alt="Baghban Nursery" /></div><p>Healthy plants and gardens, delivered across Pakistan.</p></div>
      {NAV.slice(0, 4).map((n) => <div key={n.path}><b>{n.label}</b>{n.kids.map(([l, s]) => <Link key={s} to={`${n.path}/${s}`}>{l}</Link>)}</div>)}
      <div><b>Company</b><Link to="/projects">Our Work</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/finder">Plant Finder</Link></div>
    </div><p className="copy">© {new Date().getFullYear()} Baghban Nursery</p></footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/finder" element={<Finder />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/landscaping" element={<Landscaping />} />
          <Route path="/landscaping/:sub" element={<Landscaping />} />
          <Route path="/:section" element={<Section />} />
          <Route path="/:section/:sub" element={<Section />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ToTop />
      <a className="float" href={wa("Hi Baghban Nursery, ")} target="_blank" rel="noreferrer" aria-label="WhatsApp">💬</a>
      </CartProvider>
    </BrowserRouter>
  );
}
