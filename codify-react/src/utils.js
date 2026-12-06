import { COURSES, MENTORS } from "./data.js";
export const findCourse = id => COURSES.find(c => c.id === id);
export const findMentor = id => MENTORS.find(m => m.id === id);
export const lessonsOf = c => c.modules.flatMap(m => m.lessons);
export const fmtPrice = n => n.toLocaleString("ru-RU") + " so\u2018m";
export const initials = n => n.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase();
export const stars = n => "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
export const normPhone = s => String(s || "").replace(/\D/g, "").replace(/^998/, "").slice(-9);
export const fmtPhoneInput = v => { let d = v.replace(/\D/g, ""); if (d.startsWith("998")) d = d.slice(3);
  return d.slice(0, 9).replace(/(\d{2})(\d{3})(\d{2})(\d{2})/, "$1 $2 $3 $4"); };
const mk = st => ({
  get(k, d) { try { const v = JSON.parse(st.getItem("codify_" + k)); return v === null ? d : v; } catch { return d; } },
  set(k, v) { try { st.setItem("codify_" + k, JSON.stringify(v)); } catch {} },
});
export const LS = mk(localStorage);
export const SS = mk(sessionStorage);