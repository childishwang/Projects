/* 切換畫面與共用點擊 */
"use strict";
const VIEWS = { home: ["首頁", drawHome], chars: ["生字", drawChars], strokes: ["筆順", drawStrokes], quiz: ["小測驗", drawQuiz], typo: ["改錯字", drawTypo], idioms: ["成語", null], poems: ["唐詩", null], print: ["印練習卷", drawPrint], custom: ["自己出題", drawCustom], zhuyin: ["注音", drawZhuyin], book: ["錯題本", drawBook], about: ["", drawAbout] };
let view = "home";
function show(v) {
  if (!VIEWS[v]) v = "home"; view = v; anim++; TTS.stop();
  Object.keys(VIEWS).forEach(k => { const m = $("#view-" + k); m.hidden = k !== v; m.classList.toggle("printing", k === v); if (k !== v && k !== "idioms" && k !== "poems") m.innerHTML = ""; });
  $("#bar").hidden = v === "home";
  $$("#nav button").forEach(b => { const on = b.dataset.go === v; b.setAttribute("aria-current", on ? "page" : "false"); if (on) b.scrollIntoView({ block: "nearest", inline: "center" }); });
  const f = $(`#view-${v} iframe`); if (f && !f.src) f.src = f.dataset.src;
  if (VIEWS[v][1]) VIEWS[v][1]();
  document.title = (VIEWS[v][0] && v !== "home" ? VIEWS[v][0] + "｜" : "") + (window.SITE.name || "") + "超棒學習園區";
  scrollTo(0, 0);
}
function go(v) { if (location.hash.slice(1) === v) show(v); else location.hash = v; if (view !== v) show(v); }
document.addEventListener("click", e => {
  const t = e.target.closest("[data-go],[data-n],[data-all],[data-scope-toggle],[data-say],[data-saychar],[data-stroke],[data-pick],[data-zy]"); if (!t) return; const d = t.dataset;
  if (d.go) return go(d.go);
  if ("scopeToggle" in d) { scopeOpen = !scopeOpen; const y = scrollY; VIEWS[view][1](); scrollTo(0, y); return; }
  if (d.n && t.classList.contains("lesson")) { const n = +d.n; const s = scope.includes(n) ? scope.filter(x => x !== n) : [...scope, n]; if (!s.length) return note("至少要選一課。"); setScope(s); return redraw(); }
  if (d.all) { setScope(d.all === "1" ? LESSONS.map(l => l.n) : [1]); return redraw(); }
  if (d.saychar) return sayChar(CHAR[d.saychar]);
  if (d.say) return TTS.say(d.say);
  if (d.stroke) { cur = d.stroke; const n = CHAR[cur].n; if (!scopeChars().some(x => x.c === cur)) setScope([...scope, n]); return go("strokes"); }
  if (d.pick) { cur = d.pick; showChar(); if (innerWidth < 760) $("#bd1").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  if (d.zy) { zc = d.zy; showZhuyin(); if (innerWidth < 760) $("#bd2").scrollIntoView({ behavior: "smooth", block: "start" }); }
});
function redraw() { const y = scrollY; VIEWS[view][1](); scrollTo(0, y); }
addEventListener("hashchange", () => { const v = location.hash.slice(1) || "home"; if (v !== view) show(v); });
$("#homeImg").src = window.SITE.drawing ? "img/drawing.webp" : "img/icon.svg";
$("#nav").innerHTML = ["chars", "strokes", "quiz", "typo", "idioms", "poems", "print", "custom", "zhuyin", "book"].map(k => `<button data-go="${k}">${VIEWS[k][0]}</button>`).join("");
loadLessons().then(() => show(location.hash.slice(1) || "home")).catch(() => { $("#view-home").innerHTML = '<p class="panel">課次資料讀不到，請檢查網路後重新整理。</p>'; });
