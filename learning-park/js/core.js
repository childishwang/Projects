/* 共用工具：設定、存取、注音、筆順、朗讀 */
"use strict";
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem("park-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("park-" + k, JSON.stringify(v)); } catch (e) {} }
};
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CN = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];

/* ---- 注音：直排放在字的右邊，聲調再靠右 ---- */
function zy(z, cls) {
  if (!z) return "";
  const light = z.includes("˙"); let t = "", s = z.replace("˙", "");
  if (/[ˊˇˋ]$/.test(s)) { t = s.slice(-1); s = s.slice(0, -1); }
  return `<span class="zy ${cls || ""}" aria-hidden="true"><span class="col">${light ? '<span class="light">˙</span>' : ""}${[...s].map(x => `<span>${x}</span>`).join("")}</span><span class="tone">${t}</span></span>`;
}
const cz = (c, z) => `<span class="cz"><span>${esc(c)}</span>${zy(z)}</span>`;
const word = (w, zs) => [...w].map((c, i) => cz(c, zs[i])).join("");

/* ---- 資料 ---- */
const cache = {};
function getJSON(p) {
  return cache[p] || (cache[p] = fetch(p).then(r => { if (!r.ok) throw new Error(p); return r.json(); }).catch(e => { delete cache[p]; throw e; }));
}
let LESSONS = [], CHAR = {};
async function loadLessons() {
  LESSONS = await getJSON("data/lessons.json");
  LESSONS.forEach(l => l.chars.forEach(e => { if (!CHAR[e.c]) CHAR[e.c] = { ...e, n: l.n }; }));
}

/* ---- 筆順：[外框路徑, [x,y,x,y…]] ---- */
const STROKES = {};
async function strokesOf(c) {
  if (STROKES[c]) return STROKES[c];
  if (/[ㄅ-ㄩ]/.test(c)) Object.assign(STROKES, await getJSON("data/strokes/zhuyin.json"));
  else if (CHAR[c]) Object.assign(STROKES, await getJSON(`data/strokes/L${CHAR[c].n}.json`));
  else {
    /* 園區沒有收的字，才到網路上的 g0v 筆順資料拿 */
    const hex = c.codePointAt(0).toString(16);
    try {
      const d = await getJSON(`https://cdn.jsdelivr.net/gh/g0v/zh-stroke-data@master/json/${hex}.json`);
      const P = p => Math.round(p.x) + " " + Math.round(p.y);
      STROKES[c] = d.map(s => [s.outline.map(o => o.type === "Q" ? "Q" + P(o.begin) + " " + P(o.end) : o.type === "C" ? "C" + P(o.begin) + " " + P(o.mid) + " " + P(o.end) : o.type + P(o)).join(" ") + "Z",
        s.track.flatMap(p => [Math.round(p.x), Math.round(p.y)])]);
    } catch (e) { return null; }
  }
  return STROKES[c] || null;
}
const VB = "0 0 2050 2050";
const glyph = (st, cls) => `<svg viewBox="${VB}" class="${cls || ""}" aria-hidden="true">${st.map(s => `<path d="${s[0]}"/>`).join("")}</svg>`;
const stepSvg = (st, k, ghost) => `<svg viewBox="${VB}" aria-hidden="true">${st.map((s, j) => j > k && !ghost ? "" : `<path class="${j < k ? "ink k" : j === k ? "now n" : "ghost"}" d="${s[0]}"/>`).join("")}</svg>`;

/* ---- 朗讀：在 Claude 裡先用 Claude 語音；其他地方用手機或電腦內建的中文語音 ---- */
const TTS = (() => {
  const syn = window.speechSynthesis; let claude = null, voice = null, unlocked = false, job = 0, keep = null;
  if (window.claude && window.claude.use) window.claude.use("tts").then(t => { claude = t; }).catch(() => {});
  function pick() {
    const vs = syn ? syn.getVoices().filter(v => /^zh/i.test(v.lang) || /cmn/i.test(v.lang)) : [];
    const sc = v => (/TW|Hant/i.test(v.lang) ? 100 : /HK|yue/i.test(v.lang) ? -200 : 0) + (/premium|enhanced|natural|增強|優質/i.test(v.name) ? 30 : 0) + (/google|yating|hsiao|美佳|meijia|mei-jia/i.test(v.name) ? 15 : 0);
    voice = vs.sort((a, b) => sc(b) - sc(a))[0] || null;
  }
  if (syn) { pick(); try { syn.addEventListener("voiceschanged", pick); } catch (e) { syn.onvoiceschanged = pick; } }
  /* iPhone 靜音模式：先循環播一段無聲音訊，語音才聽得到 */
  function unlock() {
    if (unlocked) return; unlocked = true;
    try {
      const n = 8000, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, s) => [...s].forEach((c, i) => { b[o + i] = c.charCodeAt(0); });
      w(0, "RIFF"); v.setUint32(4, 36 + n, true); w(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, "data"); v.setUint32(40, n, true); b.fill(128, 44);
      keep = new Audio(URL.createObjectURL(new Blob([b], { type: "audio/wav" }))); keep.loop = true; keep.play().catch(() => {});
    } catch (e) {}
  }
  function device(text, my) {
    if (!syn) return note("這個瀏覽器沒有朗讀功能。");
    if (!voice) pick();
    const wait = syn.speaking || syn.pending ? 140 : 0; if (wait) syn.cancel();
    const go = again => {
      if (my !== job) return;
      const u = new SpeechSynthesisUtterance(text); u.lang = "zh-TW"; if (voice) u.voice = voice; u.rate = 0.85;
      let on = false; u.onstart = () => { on = true; }; const end = () => { if (keep && my === job) { keep.pause(); unlocked = false; } }; u.onend = end; u.onerror = end;
      syn.speak(u);
      setTimeout(() => { if (!on && my === job && !again) { syn.cancel(); setTimeout(() => go(true), 140); } }, 1500);
    };
    wait ? setTimeout(() => go(false), wait) : go(false);
  }
  return {
    say(text) {
      const my = ++job; unlock();
      if (!claude) return device(text, my);
      let t = setTimeout(() => { claude = null; device(text, my); }, 8000), off = () => clearTimeout(t);
      try { const un = claude.onState && claude.onState(s => { if (s.state === "speaking") off(); }); } catch (e) {}
      claude.speak(text, { language: "zh-TW", rate: 0.9 }).then(off).catch(e => { off(); if (my !== job || (e && /stopped|replaced/.test(e.code))) return; claude = null; device(text, my); });
    },
    stop() { job++; try { claude && claude.stop(); } catch (e) {} if (syn) syn.cancel(); }
  };
})();
/* 單字用「等待，等待的待」這種唸法，破音字才不會唸錯 */
const sayChar = e => TTS.say(`${e.w[0][0]}，${e.w[0][0]}的，${e.c}。`);

let noteT = 0;
function note(msg) { const el = $("#toast"); el.textContent = msg; el.hidden = false; clearTimeout(noteT); noteT = setTimeout(() => { el.hidden = true; }, 4500); }
