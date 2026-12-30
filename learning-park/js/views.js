/* 畫面：首頁、生字、筆順、測驗、改錯字、注音、錯題本 */
"use strict";
let scope = store.get("scope", [1]).filter(n => n >= 1 && n <= 12); if (!scope.length) scope = [1];
let showZy = store.get("zy", false);
const inScope = () => LESSONS.filter(l => scope.includes(l.n));
const scopeChars = () => { const s = new Set(); return inScope().flatMap(l => l.chars.map(e => ({ ...e, n: l.n }))).filter(e => !s.has(e.c) && s.add(e.c)); };
function scopeName() {
  if (scope.length === 12) return "全部 12 課";
  if (scope.length === 1) return `第 ${scope[0]} 課　${LESSONS[scope[0] - 1].t}`;
  const run = scope.length > 2 && scope.every((n, i) => !i || n === scope[i - 1] + 1);
  return run ? `第 ${scope[0]} 到 ${scope[scope.length - 1]} 課` : `第 ${scope.join("、")} 課`;
}
const lessonBtns = () => LESSONS.map(l => `<button class="lesson" data-n="${l.n}" aria-pressed="${scope.includes(l.n)}"><b>第${CN[l.n]}課</b><span>${esc(l.t)}</span></button>`).join("");
function setScope(a) { scope = a.slice().sort((x, y) => x - y); store.set("scope", scope); }

/* ---- 首頁 ---- */
const DOORS = [
  ["chars", "字", "生字總覽", "看生字、注音、部首、筆畫和語詞，點一下就會唸。", "#C2306E"],
  ["strokes", "筆", "筆順練習", "看一筆一筆怎麼寫，再照著描、自己寫。", "#6B3FA0"],
  ["quiz", "測", "生字小測驗", "看注音選國字、選注音、選部首，一次十題。", "#C9571B"],
  ["typo", "錯", "改錯字", "找出句子裡的錯字，再選出正確的字。", "#2C7FA6"],
  ["idioms", "成", "成語小達人", "66 個成語，有插圖、讀音和小測驗。", "#B0245F"],
  ["poems", "詩", "唐詩筆順練習", "朗讀九首唐詩，點一個字就能練筆順。", "#5A4FB0"],
  ["print", "印", "印練習卷", "習字簿、國字注音、改錯字、成語，附答案卷。", "#24794A"],
  ["custom", "自", "自己出題", "打上想練的字或句子，馬上排成練習單。", "#A8461C"],
  ["zhuyin", "ㄅ", "注音專區", "37 個注音符號的筆順和例字，可以印來描。", "#1F6E79"]
];
function drawHome() {
  const S = window.SITE, d = new Date();
  const wrong = store.get("book", []).length;
  $("#view-home").innerHTML = `
  <header class="cover">
    <div class="sticker-wrap">${S.drawing ? `<img class="sticker" src="img/drawing.webp" width="240" height="240" alt="孩子畫的${esc(S.name || "小兔子")}">` : `<img class="sticker" src="img/icon.svg" width="240" height="240" alt="">`}
      ${S.name ? `<span class="bubble">嗨！我是${esc(S.name)}</span>` : ""}</div>
    <div class="cover-text"><h1 class="cover-title">
      ${S.name ? `<span class="cover-name">${esc(S.name)}${S.heart ? `<span class="heart" aria-hidden="true"><svg viewBox="0 0 120 112"><path d="M60 104C20 76 6 54 8 32 11 10 40 2 60 28 80 2 109 10 112 32 114 54 100 76 60 104Z" fill="#F2558F" stroke="#4A2366" stroke-width="6" stroke-linejoin="round"/><path d="M26 34q4-13 17-13" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/></svg></span>` : ""}</span>` : ""}
      <span class="cover-cells">${[..."超棒學習園區"].map(c => `<span class="tzg">${c}</span>`).join("")}</span></h1>
      <p class="cover-ask">今天想練什麼呢？</p>
      <p class="cover-date">${d.getMonth() + 1}月${d.getDate()}日 星期${"日一二三四五六"[d.getDay()]}</p></div>
  </header>
  <section class="pickhome panel"><h2>先選課次</h2><div class="lessons" data-scope>${lessonBtns()}</div>
    <div class="row" style="margin-top:.8rem"><button class="btn" data-all="1">全選</button><button class="btn" data-all="0">只選第一課</button><span class="hint">可以選好幾課。範圍：${esc(S.book)}。</span></div></section>
  <div class="doors">${DOORS.map(([v, c, t, p, col]) => `<button class="door" data-go="${v}" style="--c:${col}"><span class="door-side" aria-hidden="true"><span class="tzg">${c}</span></span><span class="door-body"><span class="door-title">${t}</span><span class="door-desc">${p}</span></span></button>`).join("")}
    ${wrong ? `<button class="door" data-go="book" style="--c:#C6362F"><span class="door-side" aria-hidden="true"><span class="tzg">記</span></span><span class="door-body"><span class="door-title">錯題本</span><span class="door-desc">有 ${wrong} 個字答錯過，再練一次。</span></span></button>` : ""}</div>
  <p class="foot">${S.drawing ? `<span>${esc(S.drawingNote)}</span><br>` : ""}<button class="foot-link" data-go="about">關於本站、資料來源和隱私</button></p>`;
}

/* ---- 換課次 ---- */
let scopeOpen = false;
function scopeBar() {
  return `<div class="scope noprint"><b>${esc(scopeName())}</b><button class="btn" data-scope-toggle aria-expanded="${scopeOpen}">${scopeOpen ? "選好了" : "換課次"}</button></div>
  ${scopeOpen ? `<section class="panel scopepanel noprint"><div class="lessons" data-scope>${lessonBtns()}</div><div class="row" style="margin-top:.8rem"><button class="btn" data-all="1">全選</button><button class="btn" data-all="0">只選第一課</button></div></section>` : ""}`;
}

/* ---- 生字總覽 ---- */
function card(e) {
  return `<article class="card" data-c="${e.c}"><div class="big">${cz(e.c, e.z)}</div>
  <div class="meta">部首 <b>${e.r}</b><br>共 <b>${e.s}</b> 畫</div><p>${esc(e.m)}</p>
  <div class="words">${e.w.map((w, i) => `<button class="word" data-say="${esc(w[0])}" aria-label="唸：${esc(w[0])}">${word(w[0], w[1])}</button>`).join("")}</div>
  <div class="row"><button class="btn" data-saychar="${e.c}">唸這個字</button><button class="btn" data-stroke="${e.c}">看筆順</button></div></article>`;
}
function drawChars() {
  $("#view-chars").innerHTML = `<h1 class="page">生字總覽</h1>${scopeBar()}` + inScope().map(l => {
    const main = l.chars.slice(0, l.main), ex = l.chars.slice(l.main), hd = (t, s) => `<div class="lhead"><h2>${t}</h2><span>${s}</span></div>`;
    return (main.length ? hd(`第${CN[l.n]}課　${esc(l.t)}`, `${main.length} 個生字`) + `<div class="cards">${main.map(card).join("")}</div>` : "")
      + (ex.length ? hd(`第${CN[l.n]}課　${main.length ? "容易混淆的字" : esc(l.t)}`, main.length ? `${ex.length} 個字` : `字形辨別 ${ex.length} 個字`) + `<div class="cards">${ex.map(card).join("")}</div>` : "");
  }).join("");
}

/* ---- 筆順 ---- */
let cur = store.get("cur", ""), mode = "watch", anim = 0;
const written = new Set(store.get("written", []));
function drawStrokes() {
  const list = scopeChars(); if (!list.some(e => e.c === cur)) cur = list[0].c;
  $("#view-strokes").innerHTML = `<h1 class="page">筆順練習</h1>${scopeBar()}
  <div class="panel"><div class="stroke-layout"><div class="boardbox" id="bd1"></div><div class="info" id="info"></div></div></div>
  <section class="panel"><h2>選一個字</h2><div class="picker-grid">${list.map(e => `<button class="pick" data-pick="${e.c}" aria-current="${e.c === cur}">${e.c}${written.has(e.c) ? "<i>✓</i>" : ""}</button>`).join("")}</div>
  <p class="hint">自己寫完一個字，格子右上角會出現紅色的勾。</p></section>`;
  showChar();
}
async function showChar() {
  const e = CHAR[cur], my = cur; store.set("cur", cur);
  $$("#view-strokes .pick").forEach(b => b.setAttribute("aria-current", b.dataset.pick === cur));
  $("#info").innerHTML = `<div class="info-head"><div class="big-char">${cz(e.c, e.z)}</div><div class="row"><button class="btn" data-saychar="${e.c}">唸這個字</button></div></div>
    <div class="facts"><span class="fact">部首 <b>${e.r}</b></span><span class="fact">共 <b>${e.s}</b> 畫</span></div>
    <p style="margin:0">${esc(e.m)}</p><div class="words">${e.w.map(w => `<button class="word" data-say="${esc(w[0])}" aria-label="唸：${esc(w[0])}">${word(w[0], w[1])}</button>`).join("")}</div>
    <div><p class="small-head">筆順表</p><div class="order-strip" id="strip"></div></div>`;
  let st = null; try { st = await strokesOf(e.c); } catch (x) {}
  if (my !== cur || !$("#strip")) return;
  if (!st) { $("#bd1").innerHTML = `<p>「${e.c}」的筆順暫時讀不到，請重新整理再試。</p>`; return; }
  $("#strip").innerHTML = st.map((_, k) => stepSvg(st, k, true)).join("");
  board($("#bd1"), st, () => { if (!written.has(e.c)) { written.add(e.c); store.set("written", [...written]); const b = $(`#view-strokes .pick[data-pick="${e.c}"]`); if (b && !$("i", b)) b.insertAdjacentHTML("beforeend", "<i>✓</i>"); } });
}
/* 筆順板：看筆順、照著描（檢查順序和方向）、自己寫 */
function board(box, st, onDone) {
  const my = ++anim; let k = 0, playing = false;
  box.innerHTML = `<div class="modes" role="group" aria-label="練習方式">${[["watch", "看筆順"], ["trace", "照著描"], ["write", "自己寫"]].map(([m, t]) => `<button data-mode="${m}" aria-pressed="${m === mode}">${t}</button>`).join("")}</div>
  <div class="board"><svg class="guide" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="var(--grid-soft)" stroke-width=".5" stroke-dasharray="2 2" fill="none"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></g></svg>
  <svg class="char" viewBox="${VB}" role="img" aria-label="筆順板"></svg></div>
  <div class="step-label" aria-live="polite"></div><div class="controls"></div>`;
  const svg = $(".char", box), lab = $(".step-label", box), ctl = $(".controls", box), bd = $(".board", box), uid = "s" + my;
  const ghost = on => st.map((s, i) => `<path class="${i < k ? "ink" : "ghost"}" d="${s[0]}" ${i < k || on ? "" : 'visibility="hidden"'}/>`).join("");
  const paint = on => { svg.innerHTML = ghost(on); };
  function one(i) {
    return new Promise(res => {
      const t = st[i][1]; let d = "M" + t[0] + " " + t[1]; for (let q = 2; q < t.length; q += 2) d += "L" + t[q] + " " + t[q + 1];
      svg.innerHTML = st.map((s, j) => `<path class="${j < i ? "ink" : "ghost"}" d="${s[0]}"/>`).join("") + `<clipPath id="${uid}-${i}"><path d="${st[i][0]}"/></clipPath><path clip-path="url(#${uid}-${i})" d="${d}" fill="none" stroke="var(--red)" stroke-width="330" stroke-linecap="round" stroke-linejoin="round"/>`;
      const p = svg.lastElementChild, len = p.getTotalLength() || 1, ms = matchMedia("(prefers-reduced-motion:reduce)").matches ? 1 : 260 + len * .45, t0 = performance.now();
      p.style.strokeDasharray = len + 400; 
      const step = now => { if (my !== anim) return res(false); const f = Math.min(1, (now - t0) / ms); p.style.strokeDashoffset = (len + 400) * (1 - f); f < 1 ? requestAnimationFrame(step) : setTimeout(() => res(my === anim), 120); };
      requestAnimationFrame(step);
    });
  }
  async function play() {
    if (playing) return; playing = true; k = 0;
    for (let i = 0; i < st.length; i++) { lab.textContent = `第 ${i + 1} 筆，共 ${st.length} 筆`; if (!await one(i)) return; }
    k = st.length; paint(true); playing = false; lab.textContent = `寫好了，一共 ${st.length} 筆。`;
  }
  async function next() { if (playing) return; playing = true; if (k >= st.length) k = 0; lab.textContent = `第 ${k + 1} 筆，共 ${st.length} 筆`; if (!await one(k)) return; k++; paint(true); playing = false; }
  if (mode === "watch") {
    k = st.length; paint(true); lab.textContent = "按「播放」看怎麼寫。";
    ctl.innerHTML = `<button class="btn primary" data-a="play">播放</button><button class="btn" data-a="next">下一筆</button>`;
    $("[data-a=play]", ctl).onclick = play; $("[data-a=next]", ctl).onclick = next;
  } else {
    const hint = mode === "trace"; let miss = 0, pts = null, line = null; bd.classList.add("write"); paint(hint);
    const say = () => { lab.textContent = k < st.length ? `${hint ? "照著描" : "自己寫"}：第 ${k + 1} 筆，共 ${st.length} 筆` : "寫完了，好棒！"; };
    const show = () => { const p = svg.children[k]; if (p) { p.setAttribute("class", "now"); p.removeAttribute("visibility"); setTimeout(() => { if (my === anim) paint(hint); }, 900); } };
    ctl.innerHTML = `<button class="btn" data-a="hint">提示這一筆</button><button class="btn" data-a="redo">重寫</button>`;
    $("[data-a=hint]", ctl).onclick = show; $("[data-a=redo]", ctl).onclick = () => { k = 0; miss = 0; paint(hint); say(); };
    say();
    const at = ev => { const r = svg.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * 2050, (ev.clientY - r.top) / r.height * 2050]; };
    bd.onpointerdown = ev => { if (k >= st.length) return; ev.preventDefault(); try { bd.setPointerCapture(ev.pointerId); } catch (e) {} pts = [at(ev)]; svg.insertAdjacentHTML("beforeend", '<polyline class="mine"/>'); line = svg.lastElementChild; };
    bd.onpointermove = ev => { if (!pts) return; pts.push(at(ev)); line.setAttribute("points", pts.map(p => p.join(",")).join(" ")); };
    bd.onpointerup = bd.onpointercancel = () => {
      if (!pts) return; const t = st[k][1], a = pts[0], b = pts[pts.length - 1], s = [t[0], t[1]], e = [t[t.length - 2], t[t.length - 1]], D = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
      pts = null; const ok = D(a, s) < 420 && D(b, e) < 480 && D(a, s) + D(b, e) <= D(a, e) + D(b, s) + 60;
      if (ok) { k++; miss = 0; paint(hint); say(); if (k === st.length && !hint) onDone && onDone(); }
      else { miss++; paint(hint); lab.textContent = "這一筆的位置或方向不太一樣，再試一次。"; if (miss >= 2) show(); }
    };
  }
  $(".modes", box).onclick = ev => { const b = ev.target.closest("[data-mode]"); if (b) { mode = b.dataset.mode; board(box, st, onDone); } };
}

/* ---- 錯題本 ---- */
const book = { all: () => store.get("book", []), add(c) { const b = this.all().filter(x => x !== c); b.unshift(c); store.set("book", b.slice(0, 200)); }, del(c) { store.set("book", this.all().filter(x => x !== c)); } };
function drawBook() {
  const b = book.all().filter(c => CHAR[c]);
  $("#view-book").innerHTML = `<h1 class="page">錯題本</h1><section class="panel"><h2>${b.length ? `${b.length} 個字要再加強` : "目前沒有錯題"}</h2>
  ${b.length ? `<div class="picker-grid">${b.map(c => `<button class="pick" data-stroke="${c}">${c}</button>`).join("")}</div><div class="controls"><button class="btn primary" id="bookquiz">考這些字</button><button class="btn" id="bookprint">印成習字簿</button></div><p class="hint">測驗時第一次就答對，這個字會自動移出錯題本。</p>` : `<p class="hint">小測驗或改錯字答錯的字，會自動收進來。</p><div class="controls"><button class="btn primary" data-go="quiz">去做小測驗</button></div>`}</section>`;
  const q = $("#bookquiz"); if (q) q.onclick = () => { go("quiz"); startQuiz(b.map(c => CHAR[c])); };
  const p = $("#bookprint"); if (p) p.onclick = () => { store.set("customText", b.slice(0, 27).join("")); go("custom"); };
}

/* ---- 生字小測驗 ---- */
const RADS = [..."人口土女子寸小山巾广彳心手日木水火牛犬玉田目石示禾竹米糸羊耳肉舟艸虫衣言貝足車辵邑酉金門阜雨食馬魚鳥冫刀力又大宀弓攴止"];
let Q = null;
function makeQ(e, pool) {
  const kind = shuffle(["char", "char", "zy", "rad"])[0], w = shuffle(e.w)[0], i = [...w[0]].indexOf(e.c);
  if (kind === "char") {
    const same = pool.filter(x => x.c !== e.c && !w[0].includes(x.c));
    const near = shuffle(same.filter(x => x.z.replace(/[ˊˇˋ˙]/g, "") === e.z.replace(/[ˊˇˋ˙]/g, ""))), grp = LESSONS.flatMap(l => l.shape).filter(g => g.includes(e.c)).join("").replace(new RegExp(e.c, "g"), "");
    const o = [...new Set([...shuffle([...new Set(grp)]), ...near.map(x => x.c), ...shuffle(same).map(x => x.c)])].filter(c => !w[0].includes(c)).slice(0, 3);
    return { kind, e, w, i, a: e.c, o: shuffle([e.c, ...o]) };
  }
  if (kind === "zy") {
    const z = w[1][i], base = z.replace(/[ˊˇˋ˙]/g, ""), tones = ["", "ˊ", "ˇ", "ˋ"].map(t => base + t).filter(x => x !== z);
    const o = [shuffle(tones)[0], ...shuffle(pool.map(x => x.z).filter(x => x !== z && x.replace(/[ˊˇˋ˙]/g, "") !== base))];
    return { kind, e, w, i, a: z, o: shuffle([z, ...[...new Set(o)].slice(0, 3)]) };
  }
  return { kind, e, w, i, a: e.r, o: shuffle([e.r, ...shuffle(RADS.filter(r => r !== e.r && r !== e.c)).slice(0, 3)]) };
}
function drawQuiz() {
  const n = scopeChars().length;
  $("#view-quiz").innerHTML = `<h1 class="page">生字小測驗</h1>${scopeBar()}<div class="quizbox panel" id="qbox"><h2>準備好了嗎？</h2><p>從 ${n} 個字裡抽題，有看注音選國字、選注音、選部首三種。</p><div class="controls"><button class="btn primary" id="q10">考 10 題</button><button class="btn" id="qall">考 ${Math.min(n, 30)} 題</button></div></div>`;
  $("#q10").onclick = () => startQuiz(shuffle(scopeChars()).slice(0, 10)); $("#qall").onclick = () => startQuiz(shuffle(scopeChars()).slice(0, 30));
}
function startQuiz(list) { const pool = Object.values(CHAR); Q = { qs: shuffle(list).slice(0, 30).map(e => makeQ(e, pool)), n: 0, ok: 0, bad: [], list }; stepQuiz(); }
function stepQuiz() {
  const box = $("#qbox"), q = Q.qs[Q.n]; if (!q) return endQuiz(box, Q, () => startQuiz(Q.list));
  const chars = [...q.w[0]], stem = chars.map((c, i) => i !== q.i ? cz(c, q.w[1][i]) : q.kind === "char" ? `<span class="cz"><span class="blank">？</span>${zy(q.w[1][i])}</span>` : `<span class="cz"><span class="blank">${c}</span></span>`).join("");
  const ask = { char: "看注音，選出空格裡的國字。", zy: `「${q.e.c}」在這個詞裡怎麼唸？`, rad: `「${q.e.c}」的部首是哪一個？` }[q.kind]; let first = true;
  box.innerHTML = `<p class="hint">第 ${Q.n + 1} 題，共 ${Q.qs.length} 題</p><div class="prog"><i style="width:${Q.n / Q.qs.length * 100}%"></i></div><p class="ask">${ask}</p><div class="stem">${stem}</div>
  <div class="opts">${q.o.map(o => `<button class="opt" data-o="${o}">${q.kind === "zy" ? `<span class="cz" style="font-size:3.4rem" aria-label="${o}">${zy(o)}</span>` : o}</button>`).join("")}</div><div class="fb" aria-live="polite"></div><button class="btn primary" id="qnext" hidden>${Q.n + 1 < Q.qs.length ? "下一題" : "看成績"}</button>`;
  $$(".opt", box).forEach(b => b.onclick = () => {
    if (b.dataset.o !== q.a) { b.classList.add("wrong"); b.disabled = true; if (first) { first = false; Q.bad.push(q); book.add(q.e.c); } const fb = $(".fb", box); fb.className = "fb oops"; fb.innerHTML = "<b>不是這個</b>，再想想看。"; return; }
    b.classList.add("right"); $$(".opt", box).forEach(x => { x.disabled = true; }); if (first) { Q.ok++; book.del(q.e.c); }
    const fb = $(".fb", box); fb.className = "fb good"; fb.innerHTML = `<b>答對了！</b>${esc(q.w[0])}的「${q.e.c}」：${esc(q.e.m)}`; const nx = $("#qnext"); nx.hidden = false; nx.focus();
    if (q.kind === "char") $(".stem .blank", box).textContent = q.a;
  });
  $("#qnext").onclick = () => { Q.n++; stepQuiz(); };
}
function endQuiz(box, R, again) {
  const n = R.qs.length, p = R.ok / n;
  box.innerHTML = `<p class="hint">測驗完成</p><div class="score">${R.ok} / ${n} 題第一次就答對</div><p>${p === 1 ? "全部答對，太厲害了！" : p >= .8 ? "很棒！把下面幾個字再看一次就更熟了。" : "別急，先看看下面的字，再挑戰一次。"}</p>
  ${R.bad.length ? `<ul class="review">${R.bad.map(q => q.s ? `<li>${esc(q.s.slice(0, q.i))}<b>${q.r}</b>${esc(q.s.slice(q.i + 1))}</li>` : `<li><b>${q.e.c}</b>　${esc(q.w[0])}：${esc(q.e.m)}</li>`).join("")}</ul>` : ""}
  <div class="controls"><button class="btn primary" id="again">再考一次</button>${R.bad.length ? `<button class="btn" data-go="book">看錯題本</button>` : ""}<button class="btn" data-go="home">回首頁</button></div>`;
  $("#again").onclick = again;
}

/* ---- 改錯字 ---- */
let T = null; const PUN = /[，。？！、「」：；]/, VP = { "「": "﹁", "」": "﹂" };
async function drawTypo() {
  const el = $("#view-typo"); let D; try { D = await getJSON("data/typo.json"); } catch (e) { el.innerHTML = `<h1 class="page">改錯字</h1><p class="panel">題目暫時讀不到，請重新整理再試。</p>`; return; }
  const pool = scope.flatMap(n => D[n].map(q => ({ ...q, n })));
  el.innerHTML = `<h1 class="page">改錯字</h1>${scopeBar()}<div class="quizbox panel" id="tbox"><h2>每一句都藏了一個錯字</h2><p>先點出寫錯的字，再選出正確的字。這個範圍有 ${pool.length} 題。</p><label class="sw"><input type="checkbox" id="tzy" ${showZy ? "checked" : ""}>顯示注音</label><div class="controls"><button class="btn primary" id="t10">考 10 題</button><button class="btn" id="t20">考 20 題</button></div></div>`;
  $("#tzy").onchange = e => { showZy = e.target.checked; store.set("zy", showZy); };
  const start = k => { const seen = new Set(), key = q => q.s.slice(0, q.i) + q.r + q.s.slice(q.i + 1), qs = []; for (const q of shuffle(pool)) if (qs.length < k && !seen.has(key(q))) { seen.add(key(q)); qs.push(q); } T = { qs, n: 0, ok: 0, bad: [], k }; stepTypo(); };
  T = null; $("#t10").onclick = () => start(10); $("#t20").onclick = () => start(20); drawTypo.start = start;
}
function typoOpts(q) {
  const w = q.s[q.i], o = q.o.slice(), more = shuffle(LESSONS[q.n - 1].chars.map(e => e.c)).filter(c => c !== q.r && c !== w && !o.includes(c) && !q.s.includes(c));
  return shuffle([q.r, ...o.concat(more).slice(0, 3)]);
}
function stepTypo() {
  const box = $("#tbox"), q = T.qs[T.n]; if (!q) return endQuiz(box, T, () => drawTypo.start(T.k));
  const PER = 8, it = [...q.s].map((c, i) => PUN.test(c) ? `<span class="p"><span class="sq">${VP[c] || c}</span>${showZy ? '<span class="zy"></span>' : ""}</span>` : `<button data-i="${i}" aria-label="${c}"><span class="sq">${c}</span>${showZy ? zy(q.z[i]) : ""}</button>`), cols = []; for (let i = 0; i < it.length; i += PER) cols.push(it.slice(i, i + PER).join(""));
  let first = true, miss = 0, found = false;
  box.innerHTML = `<p class="hint">第 ${T.n + 1} 題，共 ${T.qs.length} 題</p><div class="prog"><i style="width:${T.n / T.qs.length * 100}%"></i></div><p class="ask">哪一個字寫錯了？點點看。</p>
  <div class="sent">${cols.map((c, i) => `<div class="vc"><div class="hd">${i ? "" : "<span></span>"}</div>${c}</div>`).join("")}</div><div class="opts" hidden></div><div class="fb" aria-live="polite"></div><button class="btn primary" id="tnext" hidden>${T.n + 1 < T.qs.length ? "下一題" : "看成績"}</button>`;
  const ask = $(".ask", box), opts = $(".opts", box), fb = $(".fb", box), fail = () => { if (first) { first = false; T.bad.push(q); book.add(q.r); } };
  const reveal = () => {
    found = true; const b = $(`.sent [data-i="${q.i}"]`, box); b.classList.add("found"); $$(".sent button", box).forEach(x => { x.disabled = true; }); ask.textContent = miss >= 2 ? "錯字圈起來了，選出正確的字。" : "找到了！選出正確的字。"; fb.textContent = "";
    opts.hidden = false; opts.innerHTML = typoOpts(q).map(o => `<button class="opt" data-o="${o}">${o}</button>`).join("");
    $$(".opt", opts).forEach(x => x.onclick = () => {
      if (x.dataset.o !== q.r) { x.classList.add("wrong"); x.disabled = true; fail(); fb.className = "fb oops"; fb.innerHTML = "<b>不是這個</b>，再想想看。"; return; }
      x.classList.add("right"); $$(".opt", opts).forEach(y => { y.disabled = true; }); $(".hd span", box).textContent = q.r; if (first) { T.ok++; book.del(q.r); }
      const e = CHAR[q.r]; fb.className = "fb good"; fb.innerHTML = `<b>${first ? "全對！" : "改對了！"}</b>「${q.r}」${e ? `部首是${e.r}，像「${esc(e.w[0][0])}」。${esc(e.m)}` : ""}`; const nx = $("#tnext"); nx.hidden = false; nx.focus();
    });
  };
  $$(".sent button", box).forEach(b => b.onclick = () => { if (found) return; if (+b.dataset.i === q.i) return reveal(); miss++; fail(); b.classList.remove("miss"); void b.offsetWidth; b.classList.add("miss"); fb.className = "fb oops"; fb.textContent = "這個字沒有錯，再找找看。"; if (miss >= 2) reveal(); });
  $("#tnext").onclick = () => { T.n++; stepTypo(); };
}

/* ---- 注音專區 ---- */
const ZY = { "ㄅ": "包子", "ㄆ": "蘋果", "ㄇ": "帽子", "ㄈ": "飛機", "ㄉ": "大象", "ㄊ": "兔子", "ㄋ": "牛奶", "ㄌ": "老虎", "ㄍ": "果汁", "ㄎ": "恐龍", "ㄏ": "花朵", "ㄐ": "機器人", "ㄑ": "鉛筆", "ㄒ": "西瓜", "ㄓ": "蜘蛛", "ㄔ": "車子", "ㄕ": "獅子", "ㄖ": "熱狗", "ㄗ": "嘴巴", "ㄘ": "草莓", "ㄙ": "三角形", "ㄚ": "爸爸", "ㄛ": "波浪", "ㄜ": "白鵝", "ㄝ": "葉子", "ㄞ": "愛心", "ㄟ": "杯子", "ㄠ": "貓咪", "ㄡ": "猴子", "ㄢ": "山羊", "ㄣ": "森林", "ㄤ": "糖果", "ㄥ": "風箏", "ㄦ": "耳朵", "ㄧ": "衣服", "ㄨ": "烏龜", "ㄩ": "金魚" };
let zc = "ㄅ";
function drawZhuyin() {
  const g = [["聲符", "ㄅㄆㄇㄈㄉㄊㄋㄌㄍㄎㄏㄐㄑㄒㄓㄔㄕㄖㄗㄘㄙ"], ["韻符", "ㄚㄛㄜㄝㄞㄟㄠㄡㄢㄣㄤㄥㄦ"], ["介符", "ㄧㄨㄩ"]];
  $("#view-zhuyin").innerHTML = `<h1 class="page">注音專區</h1><div class="panel"><div class="stroke-layout"><div class="boardbox" id="bd2"></div><div class="info" id="zinfo"></div></div></div>
  <section class="panel">${g.map(([t, s]) => `<h3 style="margin-top:.4rem">${t}</h3><div class="zgrid">${[...s].map(c => `<button data-zy="${c}" aria-current="${c === zc}">${c}</button>`).join("")}</div>`).join("")}<div class="controls"><button class="btn primary" id="zprint">印注音描寫單</button></div></section>`;
  $("#zprint").onclick = () => { store.set("customText", Object.keys(ZY).join("")); go("custom"); };
  showZhuyin();
}
async function showZhuyin() {
  const c = zc, w = ZY[c]; $$("[data-zy]").forEach(b => b.setAttribute("aria-current", b.dataset.zy === c));
  $("#zinfo").innerHTML = `<div class="info-head"><div class="big-char">${c}</div><button class="btn" data-say="${w}">聽「${w}」</button></div><p style="margin:0;font-size:1.3rem">${w}的讀音裡有「${c}」。</p><div><p class="small-head">筆順表</p><div class="order-strip" id="zstrip"></div></div>`;
  const st = await strokesOf(c).catch(() => null); if (c !== zc || !$("#zstrip") || !st) return;
  $("#zstrip").innerHTML = st.map((_, k) => stepSvg(st, k, true)).join(""); board($("#bd2"), st);
}

/* ---- 關於 ---- */
function drawAbout() {
  const S = window.SITE;
  $("#view-about").innerHTML = `<h1 class="page">關於本站</h1><section class="panel about">
  <h2>這是什麼</h2><p>家長自己做的國小國語練習網站，不用登入，也不收費。課次對照${esc(S.book)}，不是出版社或教育部的官方網站，內容請以課本和老師教的為準。</p>
  <h3>資料來源和授權</h3><ul>
  <li>筆順：教育部《常用國字標準字體筆順學習網》，由 g0v 的 zh-stroke-data 整理成資料。「芯」沒有現成資料，由「艹」和「心」組合而成。</li>
  <li>讀音核對、唐詩頁的字義：教育部《重編國語辭典修訂本》，採創用 CC 姓名標示、禁止改作 3.0 臺灣授權，資料由 g0v 萌典整理。</li>
  <li>生字解釋、造詞、成語解釋、例句和改錯字題目：本站自己編寫。</li>
  <li>字型：芫荽 Iansui，SIL Open Font License 1.1。</li>
  <li>唐詩頁的筆順動畫：Hanzi Writer，MIT 授權。少數教育部常用字表沒有的字，用 hanzi-writer-data（Arphic Public License）補上，頁面上會註明。</li>
  <li>成語讀音：語音合成的錄音，不是真人；其他朗讀用你手機或電腦內建的語音。</li></ul>
  <h3>隱私</h3><ul><li>沒有帳號、沒有廣告，也沒有流量統計。</li><li>選的課次、星星和錯題本只存在你這台裝置的瀏覽器裡，清除瀏覽資料就會不見。</li><li>字型從 Google Fonts 下載；在「自己出題」或唐詩的生字庫輸入本站沒有收的字時，會到 jsDelivr 下載那個字的筆順，唐詩生字庫也會向萌典查那個字的解釋。</li></ul>
  <h3>更新紀錄</h3><ul><li>${esc(S.updated)}：第一版。</li></ul></section>`;
}
