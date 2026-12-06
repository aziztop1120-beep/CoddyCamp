import { useState, useEffect, useRef } from "react";
import "./index.css";
import { Header, CCHome, Shop } from "./cc.jsx";
import { MENTORS, COURSES, TASKS } from "./data.js";
import { findCourse, findMentor, lessonsOf, fmtPrice, initials, stars, normPhone, fmtPhoneInput, LS, SS } from "./utils.js";

const go = h => { location.hash = h; };
function useHash() {
  const [h, setH] = useState(location.hash);
  useEffect(() => { const f = () => setH(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  return h;
}
function usePersist(key, init, store = LS) {
  const [v, setV] = useState(() => store.get(key, init));
  useEffect(() => { store.set(key, v); }, [v]);
  return [v, setV];
}

const Head = ({ eyebrow, title, text }) => (<div className="section-head"><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>);
function CourseCard({ c }) {
  return (<article className="card course-card" onClick={() => go("#/course/" + c.id)}>
    <div className="course-cover" style={{ background: c.color }}>{c.cover}<span className="lvl">{c.level.split(" ")[0]}</span></div>
    <div className="tag">{c.cat}</div><h3>{c.title}</h3>
    <div className="course-meta"><span>▶ {lessonsOf(c).length} dars</span><span>⏱ {c.duration}</span><span>★ {c.rating}</span></div>
    <p className="muted" style={{ fontSize: ".9rem", margin: 0 }}>{c.desc.slice(0, 90)}…</p>
    <div className="course-foot"><div className="price">{fmtPrice(c.price)}<small>{fmtPrice(c.old)}</small></div><span className="btn btn-primary btn-sm">Batafsil</span></div></article>);
}
function MentorCard({ m, full }) {
  return (<div className="card mentor-card" onClick={() => go("#/mentors")}>
    <div className="mentor-avatar">{initials(m.name)}</div><h3 style={{ marginBottom: 2 }}>{m.name}</h3><div className="role">{m.role}</div>
    <div className="muted" style={{ fontSize: ".82rem", marginTop: 4 }}>{m.exp}</div>
    {full ? <><p className="bio">{m.bio}</p><div style={{ textAlign: "left", marginTop: 10 }}>{m.tags.map(t => <span className="tag" key={t}>{t}</span>)}</div></>
      : <p className="bio">{m.bio.slice(0, 70)}…</p>}</div>);
}

function Courses() {
  const cats = ["Barcha", "Frontend", "Backend", "Mobile", "Algoritm", "Dizayn", "Til"];
  const [cat, setCat] = useState("Barcha"), [q, setQ] = useState("");
  const list = COURSES.filter(c => (cat === "Barcha" || c.cat === cat) && (!q || c.title.toLowerCase().includes(q.toLowerCase()) || c.desc.toLowerCase().includes(q.toLowerCase())));
  return (<section className="section"><div className="container">
    <Head eyebrow="Kurslar" title="O'zingiz uchun yo'lni tanlang" text="Barcha kurslar noldan boshlanadi va real loyiha bilan tugaydi. Chegirma mavjud." />
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center", marginBottom: 24 }}>
      {cats.map(c => <button key={c} className={"btn btn-sm cat-chip " + (cat === c ? "btn-primary active" : "btn-ghost")} onClick={() => setCat(c)}>{c}</button>)}</div>
    <div className="field" style={{ maxWidth: 380, margin: "0 auto 30px" }}><input type="text" placeholder="Kurs qidirish..." value={q} onChange={e => setQ(e.target.value)} /></div>
    <div className="grid grid-3">{list.length ? list.map(c => <CourseCard key={c.id} c={c} />)
      : <div className="empty" style={{ gridColumn: "1/-1" }}><div className="big">🔍</div>Kurs topilmadi</div>}</div></div></section>);
}

function CourseDetail({ id, me, enr, enroll, prog }) {
  const c = findCourse(id);
  if (!c) return <NotFound />;
  const m = findMentor(c.mentor), ls = lessonsOf(c), done = prog[c.id] || [], enrolled = enr.includes(c.id);
  const pct = ls.length ? Math.round(done.length / ls.length * 100) : 0;
  return (<>
    <div className="container"><div className="crumb"><a className="breadcrumbs-link" href="#/">Bosh sahifa</a> / <a className="breadcrumbs-link" href="#/courses">Kurslar</a> / <span>{c.title}</span></div></div>
    <section className="section-tight"><div className="container detail-grid"><div>
      <div className="detail-hero"><div className="tag" style={{ background: "rgba(255,255,255,.16)", color: "#fff" }}>{c.cat}</div>
        <h1 style={{ marginTop: 10 }}>{c.title}</h1>
        <div className="meta"><span>▶ {ls.length} dars</span><span>⏱ {c.duration}</span><span>★ {c.rating} ({c.students})</span><span>👥 {m.name}</span></div>
        <p style={{ color: "rgba(255,255,255,.85)" }}>{c.desc}</p>
        {enrolled && <div className="alert alert-ok" style={{ background: "rgba(16,185,129,.2)", color: "#a7f3d0", borderColor: "rgba(16,185,129,.4)", marginTop: 18 }}>✔ Siz bu kursga yozilgansiz. Davom etish: {pct}%</div>}</div>
      <div style={{ marginTop: 26 }}><h2 style={{ fontSize: "1.4rem", marginBottom: 14 }}>Kurs dasturi</h2>
        {c.modules.map((mod, mi) => <details className="curriculum-module" open={mi === 0} key={mod.title}>
          <summary><div className="mhead"><span className="mn">{mi + 1}</span><span>{mod.title}</span></div>
            <span className="badge badge-indigo">{mod.lessons.filter(l => done.includes(l.id)).length}/{mod.lessons.length}</span></summary>
          {mod.lessons.map(l => { const d = done.includes(l.id);
            return <div key={l.id} className={"lesson-row" + (d ? " done" : "")} onClick={() => go(`#/lesson/${c.id}/${l.id}`)}>
              <span className={"lic " + l.type}>{l.type === "video" ? "▶" : l.type === "task" ? "✎" : "?"}</span><span className="lt">{l.title}</span>
              {d && <span className="check">✔</span>}<span className="ldur">{l.dur}</span></div>; })}</details>)}</div></div>
      <aside className="sticky-card"><div className="card">
        <div className="course-cover" style={{ height: 120, background: c.color, margin: "-24px -24px 18px", borderRadius: "var(--r) var(--r) 0 0" }}>{c.cover}</div>
        <div className="price" style={{ fontSize: "1.6rem" }}>{fmtPrice(c.price)}</div>
        <div className="muted" style={{ fontSize: ".85rem", textDecoration: "line-through" }}>{fmtPrice(c.old)}</div>
        <div className="badge badge-orange" style={{ margin: "8px 0 16px" }}>20% chegirma</div>
        {enrolled ? <a href={`#/lesson/${c.id}/${ls[0].id}`} className="btn btn-primary btn-block">Kursni davom ettirish →</a>
          : <button className="btn btn-primary btn-block" onClick={() => me ? enroll(c.id) : go("#/login")}>Kursga yozilish</button>}
        <a href="#/register" className="btn btn-ghost btn-block" style={{ marginTop: 10 }}>Bepul sinab ko'rish</a>
        <ul style={{ margin: "22px 0 0", fontSize: ".9rem" }}>{[`${ls.length} ta video va amaliy dars`, "Haftalik live session", "Mentor bilan Discord chat", "Yakuniy loyiha va sertifikat", "6 oylik kirish"].map(t => <li key={t} style={{ padding: "7px 0" }}>✔ {t}</li>)}</ul>
      </div></aside></div></section></>);
}

function Pin({ value, onChange }) {
  const refs = useRef([]);
  return (<div className="pin-input">{[0, 1, 2, 3].map(i => <input key={i} ref={el => refs.current[i] = el} className="pin-box" type="tel" inputMode="numeric" maxLength={1}
    aria-label={`PIN ${i + 1} xona`} value={(value[i] || "").trim()}
    onChange={e => { const ch = e.target.value.replace(/\D/g, "").slice(0, 1); const a = Array.from({ length: 4 }, (_, k) => value[k] || " "); a[i] = ch || " "; onChange(a.join("").replace(/ +$/, "")); if (ch && i < 3) refs.current[i + 1].focus(); }}
    onKeyDown={e => { if (e.key === "Backspace" && !value[i] && i > 0) refs.current[i - 1].focus(); if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1].focus(); if (e.key === "ArrowRight" && i < 3) refs.current[i + 1].focus(); }}
    onPaste={e => { e.preventDefault(); onChange(e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 4)); refs.current[3].focus(); }} />)}</div>);
}
const Phone = ({ value, onChange }) => (<div className="phone-input"><span className="phone-prefix">+998</span>
  <input type="tel" required inputMode="numeric" placeholder="90 123 45 67" maxLength={13} autoComplete="tel" value={value} onChange={e => onChange(fmtPhoneInput(e.target.value))} /></div>);

function Login({ users, me, setMe }) {
  const [phone, setPhone] = useState(""), [pin, setPin] = useState(""), [al, setAl] = useState(null);
  useEffect(() => { if (me) go("#/"); else if (!users.length) go("#/register"); }, []);
  const submit = e => { e.preventDefault();
    if (normPhone(phone).length !== 9) return setAl(["bad", "Telefon raqamni to'liq kiriting (+998 dan keyin 9 xona)."]);
    if (pin.length !== 4) return setAl(["bad", "PIN kod 4 xonali bo'lishi kerak."]);
    const u = users.find(x => normPhone(x.phone) === normPhone(phone));
    if (!u || u.pin !== pin) return setAl(["bad", "Telefon raqam yoki PIN noto'g'ri. Qayta urinib ko'ring."]);
    setMe({ name: u.name, phone: u.phone, pin: u.pin }); setAl(["ok", "Muvaffaqiyatli kirildi! Yo'naltirilmoqda..."]); setTimeout(() => go("#/"), 700); };
  return (<div className="auth-wrap"><div className="auth-card"><h2>Tizimga kirish 👋</h2>
    <div className="sub">Davom etish uchun telefon raqamingiz va 4 xonali PIN kodni kiriting.</div>
    {al && <div className={"alert alert-" + al[0]}>{al[1]}</div>}
    <form onSubmit={submit}><div className="field"><label>Telefon raqam</label><Phone value={phone} onChange={setPhone} /></div>
      <div className="field"><label>4 xonali PIN kod</label><Pin value={pin} onChange={setPin} /><div className="muted" style={{ fontSize: ".78rem", marginTop: 6 }}>Ro'yxatdan o'tishda o'rnatgan 4 xonali raqamingiz.</div></div>
      <button className="btn btn-primary btn-block" type="submit">Kirish</button></form>
    <div className="divider">yoki</div><a href="#/register" className="btn btn-ghost btn-block">Boshqa raqam bilan ro'yxatdan o'tish</a></div></div>);
}
function Register({ users, setUsers, me, setMe }) {
  const [name, setName] = useState(""), [phone, setPhone] = useState(""), [pin, setPin] = useState(""), [pin2, setPin2] = useState(""), [al, setAl] = useState(null);
  useEffect(() => { if (me) go("#/"); }, []);
  const submit = e => { e.preventDefault(); const bad = m => setAl(["bad", m]);
    if (!name.trim()) return bad("Ism familiyani kiriting.");
    if (normPhone(phone).length !== 9) return bad("Telefon raqamni to'liq kiriting (+998 dan keyin 9 xona).");
    if (users.some(x => normPhone(x.phone) === normPhone(phone))) return bad("Bu telefon raqam allaqachon ro'yxatdan o'tgan. Kirish sahifasiga o'ting.");
    if (!/^\d{4}$/.test(pin)) return bad("PIN kod 4 xonali raqam bo'lishi kerak.");
    if (pin !== pin2) return bad("PIN kodlar mos kelmadi.");
    const u = { name: name.trim(), phone: normPhone(phone), pin }; setUsers([...users, u]); setMe(u);
    setAl(["ok", `Akkaunt yaratildi! Xush kelibsiz, ${u.name.split(" ")[0]}.`]); setTimeout(() => go("#/"), 900); };
  return (<div className="auth-wrap"><div className="auth-card"><h2>Ro'yxatdan o'tish 🚀</h2>
    <div className="sub">{users.length ? "Yangi akkaunt yarating — telefon va 4 xonali PIN kod bilan." : "Birinchi foydalanuvchi — akkaunt yarating. Telefon va 4 xonali PIN bilan har safar kirasiz."}</div>
    {al && <div className={"alert alert-" + al[0]}>{al[1]}</div>}
    <form onSubmit={submit}><div className="field"><label>Ism familiya</label><input type="text" required placeholder="Jasur Tursunov" autoComplete="name" value={name} onChange={e => setName(e.target.value)} /></div>
      <div className="field"><label>Telefon raqam</label><Phone value={phone} onChange={setPhone} /></div>
      <div className="field"><label>4 xonali PIN kod</label><Pin value={pin} onChange={setPin} /><div className="muted" style={{ fontSize: ".78rem", marginTop: 6 }}>Kirish uchun 4 xonali raqam — uni eslab qoling.</div></div>
      <div className="field"><label>PIN kodni qayta kiriting</label><Pin value={pin2} onChange={setPin2} /></div>
      <button className="btn btn-primary btn-block" type="submit">Ro'yxatdan o'tish</button></form>
    {users.length > 0 && <><div className="divider">yoki</div><a href="#/login" className="btn btn-ghost btn-block">Akkauntingiz bormi? Kirish</a></>}</div></div>);
}

function Tasks({ st, setSt }) {
  const P = { pending: ["Topshirilmadi", "#fef2f2", "#b91c1c"], submitted: ["Yuborildi", "#fffbeb", "#b45309"], graded: ["Baholandi", "#ecfdf5", "#047857"] };
  return (<section className="section"><div className="container"><Head eyebrow="Vazifalar" title="Amaliy topshiriqlar" text="Kurs vazifalarini bajarib baholang. Topshiring, feedback oling, ball to'plang." />
    <div style={{ maxWidth: 760, margin: "0 auto" }}>{TASKS.map(t => { const c = findCourse(t.course), s = st[t.id] || t.status, [lb, bg, fg] = P[s];
      return <div className="task-card" key={t.id}><div className="ti">{c.cover}</div><div className="body"><h4>{t.title}</h4><div className="meta">{c.title} · Muddat: {t.deadline} · {t.points} ball</div></div>
        <span className="pill" style={{ background: bg, color: fg }}>{lb}</span>
        {s === "pending" && <button className="btn btn-primary btn-sm" onClick={() => setSt({ ...st, [t.id]: "submitted" })}>Yuklash</button>}</div>; })}</div></div></section>);
}
const Mentors = () => (<section className="section"><div className="container"><Head eyebrow="Mentorlar" title="Tajribali jamoa" text="Har bir mentor o'z sohasida 5+ yil ishlagan va real kompaniyalarda tajriba to'plagan." />
  <div className="grid grid-3">{MENTORS.map(m => <MentorCard key={m.id} m={m} full />)}</div></div></section>);
const NotFound = () => (<div className="empty" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}><div><div className="big" style={{ fontSize: "5rem" }}>404</div><h2>Sahifa topilmadi</h2><a href="#/" className="btn btn-primary" style={{ marginTop: 14 }}>Bosh sahifaga</a></div></div>);
const Soon = ({ t }) => (<div className="empty" style={{ minHeight: "50vh", display: "grid", placeItems: "center" }}><div><div className="big">🛠️</div><h2>{t}</h2><p className="muted">Bu sahifa keyingi bosqichda qo'shiladi.</p><a href="#/" className="btn btn-primary">Bosh sahifaga</a></div></div>);

export default function App() {
  const hash = useHash();
  const [users, setUsers] = usePersist("users", []);
  const [me, setMe] = usePersist("session", null, SS);
  const [enr, setEnr] = usePersist("enroll", []);
  const [prog, setProg] = usePersist("progress", {});
  const [tasks, setTasks] = usePersist("tasks", {});
  const parts = hash.replace(/^#\/?/, "").split("/"), page = parts[0];
  useEffect(() => { scrollTo(0, 0); }, [hash]);
  const enroll = cid => { if (!enr.includes(cid)) setEnr([...enr, cid]); if (!prog[cid]) setProg({ ...prog, [cid]: [] }); };
  const logout = () => { setMe(null); go("#/login"); };
  let view;
  if (page === "") view = <CCHome me={me} />;
  else if (page === "coinshop") view = <Shop />;
  else if (page === "courses") view = <Courses />;
  else if (page === "course") view = <CourseDetail id={parts[1]} me={me} enr={enr} enroll={enroll} prog={prog} />;
  else if (page === "login") view = <Login users={users} me={me} setMe={setMe} />;
  else if (page === "register") view = <Register users={users} setUsers={setUsers} me={me} setMe={setMe} />;
  else if (page === "tasks") view = <Tasks st={tasks} setSt={setTasks} />;
  else if (page === "mentors") view = <Mentors />;
  else if (["lesson", "dashboard", "about", "contact", "admin"].includes(page)) view = <Soon t={{ lesson: "Dars sahifasi", dashboard: "Kabinet", about: "Biz haqimizda", contact: "Bog'lanish", admin: "Admin" }[page]} />;
  else view = <NotFound />;
  const auth = page === "login" || page === "register";
  return (<>{!auth && <Header page={page} me={me} logout={logout} />}<div id="app" className="main-wrap">{view}</div></>);
}