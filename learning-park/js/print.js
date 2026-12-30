/* 練習卷：直式考卷（A4 橫印、分上下兩欄、字 18 級以上、注音在字的右邊）和習字簿（A4 直印） */
"use strict";
const MM = 96 / 25.4, BAND_W = 274, PER = 9;
const u = (c, z, cls) => `<div class="u ${cls || ""}"><span class="k">${c === " " ? "&nbsp;" : esc(c)}</span>${zy(z)}</div>`;
const VC = { "，": "，", "「": "﹁", "」": "﹂", "（": "︵", "）": "︶", "；": "；" };
const units = (s, zs) => [...s].map((c, i) => u(VC[c] || c, zs && zs[i])).join("");
const col = (h, cls, w) => ({ h: `<div class="c ${cls || ""}"${w ? ` style="width:${w}mm"` : ""}>${h}</div>`, w: w || 11.2 });
const width = g => g.cols.reduce((a, c) => a + c.w, 0);
/* 同一題的直行不拆開；放不下就換下一欄。整個大題放得進一欄時，也不拆成兩欄 */
function flow(groups) {
  const pages = [[[]]]; let left = BAND_W;
  const nextBand = () => { const p = pages[pages.length - 1]; if (p.length < 2) p.push([]); else pages.push([[]]); left = BAND_W; };
  groups.forEach((g, k) => {
    let need = width(g);
    if (g.sec) { let all = need; for (let j = k + 1; j < groups.length && !groups[j].sec; j++) all += width(groups[j]); need = g.whole && all <= BAND_W ? all : need + (groups[k + 1] && !groups[k + 1].split ? width(groups[k + 1]) : 12); }
    if (left < BAND_W && (g.brk || (!g.split && need > left))) nextBand();
    g.cols.forEach(c => { if (c.w > left) nextBand(); const p = pages[pages.length - 1]; p[p.length - 1].push(c.h); left -= c.w; });
  });
  return pages.map((p, i) => `<div class="sheet land">${p.map(b => `<div class="band">${b.join("")}</div>`).join("")}<div class="pno">第 ${i + 1} 頁，共 ${pages.length} 頁</div></div>`);
}
const headCols = (title, ans) => {
  const n = [...title].length, h = Math.min(9.4, 92 / n), f = Math.min(24, Math.floor(h * 2.62));
  const a = [col(`<div class="tt" style="font-size:${f}pt">${[...title].map(c => `<div style="height:${h}mm">${c}</div>`).join("")}</div>`, "title", 14)];
  if (ans) a.push(col(`<div class="ans">${units("答案卷")}</div>`, "", 11.2));
  else ["班級", "姓名", "分數"].forEach(t => a.push(col(units(t) + '<div class="line"></div>', "info", 12)));
  return { cols: a };
};
/* 大題說明：用換行分直行，兩位數放在同一格 */
const sec = (t, whole) => ({ sec: true, whole, cols: t.split("\n").map(s => col((s.match(/\d+|[^\d]/g) || []).map(c => u(VC[c] || c)).join(""), "sec", 11.5)) });
const pad = '<div class="pad"></div>';
const paren = a => `<div class="par"><span>︵</span><i>${a || ""}</i><span>︶</span></div>`;
/* 把一句話切成直行：標點不放在行首，填空的括號不拆開 */
const HANG = /[，。、！？：；」）]/;
function cut(cells) {
  const out = []; let row = [], n = 0;
  cells.forEach((c, i) => {
    const nx = cells[i + 1];
    if (n + c.n > PER && !(HANG.test(c.c) && n + c.n <= PER + 1)) { out.push(row); row = []; n = 0; }
    else if (c.c === "「" && n === PER - 1 && nx) { out.push(row); row = []; n = 0; }
    row.push(c.h); n += c.n;
  });
  if (row.length) out.push(row); return out;
}
const cellsOf = s => [...s].map(c => ({ c, n: 1, h: u(VC[c] || c) }));
const sentence = (cells, num, a) => ({ cols: cut(cells).map((r, i) => col((i ? pad : `<div class="num">${num}</div>${paren(a)}`) + r.join(""))) });

/* 同一張卷子裡，盡量不讓別題的字洩漏答案 */
function sheetWords(n, ans) {
  const list = shuffleSeed(scopeChars()).slice(0, n), secret = new Set(list.filter((_, k) => k % 2 === 0).map(e => e.c)), qs = [[], []];
  list.forEach((e, k) => {
    const kind = k % 2, ws = e.w.slice(k % e.w.length).concat(e.w.slice(0, k % e.w.length)), w = ws.find(x => ![...x[0]].some(c => c !== e.c && secret.has(c))) || ws[0], i = [...w[0]].indexOf(e.c), z = w[1][i];
    qs[kind].push([...w[0]].map((c, j) => j !== i ? u(c, kind ? "" : w[1][j]) : kind ? `<div class="u boxed"><span class="k">${c}</span><span class="zbox">${ans ? zy(z) : ""}</span></div>` : `<div class="u boxed"><span class="box ${ans ? "ans" : ""}">${ans ? c : ""}</span>${zy(z)}</div>`).join(""));
  });
  const g = [];
  [["看注音，寫國字", qs[0]], ["看國字，寫注音", qs[1]]].forEach(([t, a], k) => {
    if (!a.length) return; g.push({ ...sec(`${t}（共${a.length}題）`, true), brk: k > 0 });
    for (let i = 0; i < a.length; i += 2) g.push({ cols: [col([0, 1].map(j => a[i + j] ? `<div class="half"><div class="num">${i + j + 1}</div>${a[i + j]}</div>` : "").join(""), "wq", 20)] });
  });
  return g;
}
async function sheetTypo(n, ans) {
  const D = await getJSON("data/typo.json"), seen = new Set(), used = new Set(), qs = [];
  for (const q of shuffleSeed(scope.flatMap(k => D[k]))) { const key = q.s.slice(0, q.i) + q.r + q.s.slice(q.i + 1); if (qs.length < n && !seen.has(key) && !used.has(q.r)) { seen.add(key); used.add(q.r); qs.push(q); } }
  return [sec(`改錯字（共${qs.length}題）\n把正確的字寫在括號裡`), ...qs.map((q, k) => {
    const cs = cellsOf(q.s); if (ans) cs[q.i].h = `<div class="u"><span class="k wrongc">${q.s[q.i]}</span></div>`;
    return sentence(cs, k + 1, ans ? q.r : "");
  })];
}
const CODE = [..."ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ"];
async function sheetIdiom(n, ans, fill) {
  const D = await getJSON("data/idioms.json"), all = shuffleSeed(scope.flatMap(k => D[k - 1])).slice(0, Math.min(n, CODE.length)), key = new Map(all.map((d, i) => [d.w, CODE[i]]));
  const g = [sec("從下面的成語選出答案，\n把代號寫在括號裡"), { split: true, cols: all.map(d => col(`<div class="u"><span class="k code">${key.get(d.w)}</span></div><div style="height:2mm"></div>${units(d.w)}`)) }];
  g.push(sec(`${fill ? "看句子" : "看意思"}，選成語（共${all.length}題）`));
  const gap = { c: "口", n: 3, h: '<div class="gap"><span>︵</span><span>︶</span></div>' };
  shuffleSeed(all, 7).forEach((d, k) => { const p = fill ? d.s.split(d.w) : null; g.push(sentence(fill ? [...cellsOf(p[0]), gap, ...cellsOf(p.slice(1).join(d.w))] : cellsOf(d.m), k + 1, ans ? key.get(d.w) : "")); });
  return g;
}
/* 題目卷和答案卷要一樣：用同一個種子洗牌 */
let seed = 1;
function shuffleSeed(a, off) { let s = (seed * 9301 + 49297 + (off || 0) * 233) % 233280; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* 習字簿：筆順小圖＋注音＋描紅三格＋空白格 */
async function sheetTrace(items, title) {
  const rows = [], miss = [];
  for (const { c, z } of items) {
    const st = await strokesOf(c).catch(() => null); if (!st) miss.push(c);
    const isZ = /[ㄅ-ㄩ]/.test(c), g = cls => st ? glyph(st, cls) : `<span class="t" style="color:${cls === "stroke-k" ? "#111" : "#cfcfcf"}">${esc(c)}</span>`;
    rows.push(`<div class="prow"><div class="mini">${st ? st.slice(0, 27).map((_, k) => stepSvg(st, k)).join("") : ""}</div><div class="cells"><div class="g">${g("stroke-k")}</div>${isZ ? "" : `<div class="gz">${zy(z)}</div>`}${[1, 2, 3].map(() => `<div class="g">${g("stroke-g")}</div>`).join("")}${Array(isZ ? 6 : 5).fill('<div class="g"></div>').join("")}</div></div>`);
  }
  const pages = []; for (let i = 0; i < rows.length; i += 9) pages.push(rows.slice(i, i + 9));
  return { miss, html: pages.map((p, i) => `<div class="sheet port"><div class="phead"><span>${esc(title)}</span><span>班級＿＿＿ 姓名＿＿＿＿＿</span></div>${p.join("")}<div class="pno">第 ${i + 1} 頁，共 ${pages.length} 頁</div></div>`) };
}

/* 螢幕預覽：縮到畫面寬度；列印時還原成 A4 */
function preview(el, sheets, orient) {
  let st = $("#pagecss"); if (!st) { st = document.createElement("style"); st.id = "pagecss"; document.head.append(st); }
  st.textContent = `@page{size:A4 ${orient};margin:0}`;
  el.innerHTML = `<div class="sheets">${sheets.map(s => `<div class="shell">${s}</div>`).join("")}</div>`; fit();
}
function fit() { $$(".shell").forEach(s => { const p = s.firstElementChild, w = p.offsetWidth, h = p.offsetHeight, k = Math.min(1, s.parentElement.clientWidth / w) || 1; p.style.transform = `scale(${k})`; s.style.width = w * k + "px"; s.style.height = h * k + "px"; }); }
addEventListener("resize", fit);
function doPrint(msg) {
  if (window.claude && window.claude.use) { msg.textContent = "這裡是 Claude 裡的預覽，不能直接列印。放到自己的網址以後，按這個鈕就會打開列印。"; return; }
  msg.textContent = "列印時請選 A4、實際大小（100%），邊界選「無」。"; const f = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(); f.then(() => window.print());
}

const PT = [["trace", "習字簿"], ["words", "國字和注音"], ["typo", "改錯字"], ["idiomM", "成語：看意思"], ["idiomS", "成語：看句子"]];
let pt = store.get("ptype", "trace"), pns = store.get("pnums", {}), pans = false;
async function drawPrint() {
  const el = $("#view-print"), counts = pt === "words" ? [20, 30, 40] : [10, 15, 20, 30], pn = pns[pt] || 20;
  el.innerHTML = `<h1 class="page">印練習卷</h1>${scopeBar()}<section class="panel noprint"><h2>要印哪一種？</h2><div class="nav" role="group" aria-label="練習卷種類">${PT.map(([k, t]) => `<button data-pt="${k}" aria-current="${k === pt ? "page" : "false"}">${t}</button>`).join("")}</div>
  <div class="controls">${pt === "trace" ? "" : `<label class="sw">題數 <select id="pn">${counts.map(c => `<option ${c === pn ? "selected" : ""}>${c}</option>`).join("")}</select></label><label class="sw"><input type="checkbox" id="pans" ${pans ? "checked" : ""}>看答案卷</label><button class="btn" id="pre">換一批題目</button>`}<button class="btn primary" id="pgo">列印</button></div>
  <p class="hint printmsg" id="pmsg">${pt === "trace" ? "A4 直印。每個字有筆順、三格描紅和五格空白。" : "A4 橫印，直式排版，題目由右到左。先印題目卷，再勾「看答案卷」印答案。"}</p></section><div id="pview"></div>`;
  $$("[data-pt]", el).forEach(b => b.onclick = () => { pt = b.dataset.pt; store.set("ptype", pt); drawPrint(); });
  if ($("#pn")) { $("#pn").onchange = e => { pns[pt] = +e.target.value; store.set("pnums", pns); drawPrint(); }; $("#pans").onchange = e => { pans = e.target.checked; drawPrint(); }; $("#pre").onclick = () => { seed++; drawPrint(); }; }
  $("#pgo").onclick = () => doPrint($("#pmsg"));
  const v = $("#pview"), my = drawPrint.job = {}; v.innerHTML = `<p class="panel">正在排版…</p>`;
  try {
    const all = scope.length === 1 ? `第${CN[scope[0]]}課` : scope.every((n, i) => !i || n === scope[i - 1] + 1) ? `第${CN[scope[0]]}至${CN[scope[scope.length - 1]]}課` : "";
    if (pt === "trace") { const r = await sheetTrace(scopeChars(), `${all}生字習字簿`); if (my === drawPrint.job) preview(v, r.html, "portrait"); return; }
    const g = pt === "words" ? sheetWords(pn, pans) : pt === "typo" ? await sheetTypo(pn, pans) : await sheetIdiom(pn, pans, pt === "idiomS");
    if (my === drawPrint.job) preview(v, flow([headCols(`國語${all}練習卷`, pans), ...g]), "landscape");
  } catch (e) { v.innerHTML = `<p class="panel">練習卷暫時排不出來，請重新整理再試。</p>`; }
}

/* ---- 自己出題 ---- */
let READ = null, ctab = store.get("ctab", "char");
async function drawCustom() {
  const el = $("#view-custom"), isC = ctab === "char";
  el.innerHTML = `<h1 class="page">自己出題</h1><section class="panel noprint"><div class="nav" role="group" aria-label="題型">${[["char", "生字描寫單"], ["sent", "照樣造句"]].map(([k, t]) => `<button data-ct="${k}" aria-current="${k === ctab ? "page" : "false"}">${t}</button>`).join("")}</div>
  ${isC ? `<label for="ctext"><b>想練哪些字？</b></label><textarea id="ctext" rows="2" maxlength="200" placeholder="直接打字或貼上，最多 54 個字">${esc(store.get("customText", "蝸牛奔短"))}</textarea><div id="creads" class="row" style="margin-top:.6rem"></div>`
      : `<label for="cs"><b>一行寫一個例句</b></label><textarea id="cs" rows="4" maxlength="600">${esc(store.get("customSent", "媽媽一邊煮飯，一邊唱歌。\n因為下雨了，所以我們不能去公園。"))}</textarea><label class="sw">每句留幾行 <select id="cl">${[1, 2, 3].map(n => `<option ${n === store.get("clines", 2) ? "selected" : ""}>${n}</option>`).join("")}</select></label>`}
  <div class="controls"><button class="btn primary" id="cgo">列印</button></div><p class="hint printmsg" id="cmsg">${isC ? "不同讀音的字，可以在上面換注音。打的字不會傳出去；園區沒有收的字，會到網路上找筆順。" : "打的句子只留在這台裝置，不會傳出去。"}</p></section><div id="cview"></div>`;
  $$("[data-ct]", el).forEach(b => b.onclick = () => { ctab = b.dataset.ct; store.set("ctab", ctab); drawCustom(); });
  $("#cgo").onclick = () => doPrint($("#cmsg"));
  let t = 0; const later = f => () => { clearTimeout(t); t = setTimeout(f, 450); };
  if (!isC) {
    const f = () => {
      const a = $("#cs").value.split("\n").map(s => s.trim()).filter(Boolean).slice(0, 20), n = +$("#cl").value; store.set("customSent", $("#cs").value); store.set("clines", n);
      const per = Math.max(1, Math.floor(250 / (24 + n * 16))), pages = []; for (let i = 0; i < a.length; i += per) pages.push(a.slice(i, i + per));
      preview($("#cview"), pages.map((p, i) => `<div class="sheet port"><div class="phead"><span>照樣造句</span><span>班級＿＿＿ 姓名＿＿＿＿＿</span></div>${p.map((s, k) => `<div style="margin:6mm 0 0;font-size:20pt;line-height:1.5">${i * per + k + 1}. ${esc(s)}</div>${'<div class="wl"></div>'.repeat(n)}`).join("")}<div class="pno">第 ${i + 1} 頁，共 ${pages.length} 頁</div></div>`), "portrait");
    };
    $("#cs").oninput = later(f); $("#cl").onchange = f; f(); return;
  }
  const pickZ = {}; let R = READ;
  const f = async () => {
    const s = $("#ctext").value; store.set("customText", s); const cs = [...new Set([...s].filter(c => /[\u4e00-\u9fff\u3400-\u4dbfㄅ-ㄩ]/.test(c)))].slice(0, 54), v = $("#cview"), my = drawCustom.job = {};
    if (!R) { try { R = READ = await getJSON("data/readings.json"); } catch (e) { R = {}; } }
    const rs = c => { const a = (R[c] || "").split(",").filter(Boolean); const z = CHAR[c] && CHAR[c].z; return z ? [z, ...a.filter(x => x !== z)] : a; };
    if (!$("#creads")) return;
    $("#creads").innerHTML = cs.filter(c => rs(c).length > 1).map(c => `<label class="sw">${c} <select data-rz="${c}">${rs(c).map(z => `<option ${pickZ[c] === z ? "selected" : ""}>${z}</option>`).join("")}</select></label>`).join("");
    $$("[data-rz]").forEach(x => x.onchange = () => { pickZ[x.dataset.rz] = x.value; f(); });
    if (!cs.length) { v.innerHTML = ""; return; }
    const r = await sheetTrace(cs.map(c => ({ c, z: pickZ[c] || rs(c)[0] || "" })), "生字描寫單"); if (my !== drawCustom.job || !$("#cview")) return;
    preview(v, r.html, "portrait"); $("#cmsg").textContent = r.miss.length ? `「${r.miss.join("")}」找不到筆順，先用一般字型代替，請對照課本。` : "可以換注音、改字，改好會自動更新。";
  };
  $("#ctext").oninput = later(f); f();
}
