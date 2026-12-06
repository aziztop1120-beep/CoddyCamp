import { useState } from "react";
import "./cc.css";
const R = { home: "#/", shop: "#/coinshop", course: "#/courses", login: "#/login", tasks: "#/tasks" };
const go = p => { location.hash = R[p]; };
const SHOP = [
  ["Kepka","Kepka logotipli",4000,"🧢"],["Mouse Bluetooth","Mouse Bluetooth Metoo E0",5000,"🖱️"],
  ["Fleshka","USB Fleshka 16GB",6000,"💾"],["Termos","Termos logotipli",9000,"🧴"],
  ["Airpods T05","Airpods Inkax T05",11000,"🎧"],["Power Bank","Power Bank NPB002-10",12000,"🔋"],
  ["Ryukzak","Ryukzak",14000,"🎒"],["Futbolka (blue)","Futbolka logotipli (blue)",15000,"👕"],
  ["Futbolka (orange)","Futbolka logotipli",15000,"👕"],["Smart Watch","Smart Watch LW239",16000,"⌚"],
  ["Kitob: Atom odatlar","Kitob: Atom odatlar",19000,"📘"],["Klaviatura T-Wolf","Klaviatura T-Wolf",20000,"⌨️"],
  ["Klaviatura KM800","Klaviatura K-snake KM800",22000,"⌨️"],["Airpods Max","Airpods Max",22000,"🎧"],
  ["Claude Pro","Claude Pro (1month)",27000,"✨"],["50% Chegirma","50% to'lov uchun chegirma (1 martalik)",50000,"🏷️"],
  ["Yandex Lite 2","Yandex Lite 2",83000,"🔊"],["Redmi 15C","Redmi 15C",100000,"📱"],
  ["Honor Pad X7","Honor Pad X7",180000,"📲"],["Lenovo ThinkPad L580","Lenovo ThinkPad L580",250000,"💻"],
  ["Macbook Air M3","Macbook Air M3",400000,"💻"],["iPhone 16Pro","iPhone 16Pro",500000,"📱"],
];
const CC_COURSES = [["AI startup",32,"AI STARTUP","#7fd8c3"],["AQLLI KOMPYUTER",100,"AQLLI KOMPYUTER","#5ec4e0"],["Typing",100,"TYPING","#f6c9a4"]];
const COINS = [["Testlarni birinchi urinishda 100% to'g'ri bajarsangiz: 30 coin","Ahamiyat bering, coinlar urinish soni kamaygan sari kamayadi."],
  ["Amaliy mashg'ulotni muvaffaqiyatli bajarsangiz: 70 coin","Har bir to'liq va sifatli bajarilgan topshiriq sizni mukofotga yaqinlashtiradi."],
  ["Do'stingizni o'quv kursimizga taklif qilsangiz: 1000 coin","Platformamizga do'stingizni taklif eting va birgalikda o'rganing!"]];

const Logo = () => (<div className="cc-logo"><svg width="38" height="34" viewBox="0 0 38 34"><path d="M12 2l-11 11 8 8 5-5-3-3 6-6zM26 32l11-11-8-8-5 5 3 3-6 6z" fill="#f4511e"/></svg>
  <div><b>CoddyCamp</b><small>IT Academy</small></div></div>);
const Robot = ({ size = 160, thumb }) => (<div className="robot" style={{ "--s": size + "px" }}>
  <div className="head"><div className="face"><i/><i/><b/></div></div><div className="cc-body">{thumb && <span className="thumb">👍</span>}</div></div>);
const Bolt = () => <span className="bolt">⚡</span>;
const Coin = () => <span className="coin">🪙</span>;

export function Header({ page, me, logout }) {
  return (<header className="hdr">
    <div className="logo-btn" onClick={() => go("home")}><Logo /></div>
    <nav className="pill-nav">
      <a className={page === "courses" ? "act" : ""} onClick={() => go("course")}>Kurslar</a>
      <a className={page === "coinshop" ? "act" : ""} onClick={() => go("shop")}>CoinShop</a>
      <a className={page === "tasks" ? "act" : ""} onClick={() => go("tasks")}>Vazifalar</a>
      <button className="arena">🏆 Start Up Arena Senior</button></nav>
    <div className="sp" />
    <div className="cc-stat"><Bolt />20233</div><div className="cc-stat"><Coin />4448</div>
    {["🛒","❄️","🔔","🕘","👤"].map((i, k) => <button key={k} className="round" onClick={() => k === 4 && (me ? logout() : go("login"))}>{i}</button>)}
    <button className="mentor">🎓 Mentor band qilish</button></header>);
}

export function CCHome({ me }) {
  const [tab, setTab] = useState(0);
  const pod = [["Abdulloh S",20666,2,"silver"],["Kamronbek A",40758,1,"gold"],["Azizbek X",20233,3,"bronze"]];
  return (<main className="page">
    <section className="cc-top">
      <div className="welcome"><h1>Salom! {me ? me.name : "Mehmon"}</h1>
        <div className="chips"><span><Bolt />20233</span><span><Coin />4448</span></div><div className="rob"><Robot size={190} thumb/></div></div>
      <aside className="lessons"><div className="lh"><b>Darslaringiz</b><button className="mentor sm">📅 Davomat</button></div>
        {[["Routing","02:00 30 Noyabr • 17:00-18:30"],["PostgreSQL so'rovlari","02:00 2 Dekabr • 17:00-18:30"]].map(([t, d]) =>
          <div className="lrow" key={t}><span className="ok">✓</span><div className="lcard"><b>{t}</b><small>{d}</small></div></div>)}</aside></section>
    <section className="banner"><div className="bn1">START UP<br/>ARENA</div>
      <div className="bn2"><div className="date">📅 13.12.2026</div><div className="warn">⚠️ Ishtirok etish uchun shaxsiy LMS akkaunti orqali ro'yxatdan o'tishingiz kerak</div></div>
      <div className="voucher"><b>VOUCHER</b><span>3 000 000 SO'M</span></div></section>
    <h2>Sizning kurslaringiz</h2>
    <section className="courses">{CC_COURSES.map(([n, p, t, c]) => (
      <div className="course" key={n} onClick={() => go("course")}><div className="cimg" style={{ background: c }}><Robot size={110}/><div className="ctitle">{t}</div></div>
        <div className="crow"><span>{n}</span><b>{p}%</b></div></div>))}</section>
    <div className="lbh"><h2>Leaderboard</h2><div className="seg">{["Guruh","Filial","Barcha"].map((s, i) =>
      <button key={s} className={tab === i ? "on" : ""} onClick={() => setTab(i)}>{s}</button>)}</div></div>
    <section className="lb"><div className="me"><div className="av"><Robot size={60}/><span className="rank">3-o'rin</span></div>
      <div className="pts">20233 <small>point</small></div><p>Oxirgi reyting o'zgarishi: Bugun</p></div>
      <div className="podium">{pod.map(([n, p, r, k]) => <div key={n} className={"pc " + k}><div className="pav"><Robot size={50}/><span>{n}</span></div><i>#{r}</i><b>{p} points</b></div>)}</div></section>
  </main>);
}

export function Shop() {
  return (<main className="page">
    <section className="cc-hero"><div><h1>CoddyCamp IT academy</h1>
      <p>CoddyCamp IT akademiyasida darslarga qatnashing, topshiriqlarni bajaring va faol bo'lib, qimmatbaho sovg'alarni qo'lga kiriting!</p>
      <div className="btns"><button className="mentor" onClick={() => document.getElementById("gifts").scrollIntoView({ behavior: "smooth" })}>Sovg'alar →</button><button className="gray">Video qo'llanma ▷</button></div></div>
      <div className="poster"><b>8-17 YOSH<br/>BOLALAR UCHUN</b><span>IT KASBLAR AKADEMIYASI</span></div></section>
    <section className="how"><div className="howl"><h2>Coin"larni qanday qo'lga kiritsa bo'ladi:</h2><Robot size={170}/></div>
      <div className="howr">{COINS.map(([t, d]) => <div className="ccard" key={t}><span className="bigcoin">🪙</span><div><b>{t}</b><small>{d}</small></div></div>)}</div></section>
    <section className="shop" id="gifts"><div className="sh"><h2>Sovg'alar sotib oling</h2><small>{SHOP.length} ta sovg'a</small></div>
      <div className="cc-grid">{SHOP.map(([n, d, p, e]) => (<div className="gift" key={n}><div className="gimg">{e}</div>
        <b>{n}</b><small>{d}</small><strong>{p} coins</strong></div>))}</div></section>
  </main>);
}