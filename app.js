const app = document.getElementById("app"),
  QUIZ_N = 10,
  EXAM_N = 25;
let S = {};
const get = (n) => LECTURES.find((l) => l.n == n);
LECTURES.sort((a, b) => a.n - b.n);
const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const esc = (s) =>
  String(s).replace(
    /[&<>]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c],
  );
const AK = Object.keys(AC)
  .sort((a, b) => b.length - a.length)
  .map((k) => k.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&"));
const AR = new RegExp(
  "(^|[^\\w/(-])(" + AK.join("|") + ")((?:e?s)?)(?![\\w-]|/| \\([A-Z])",
  "g",
);
const X = (s) =>
  esc(
    String(s).replace(AR, (m, pre, a, p) =>
      AC[a] ? pre + a + p + " (" + AC[a] + ")" : m,
    ),
  );
const TB = (d) =>
  '<table class="dt">' +
  d
    .split("|")
    .map((r, i) => {
      const tag = i ? "td" : "th";
      return (
        "<tr>" +
        r
          .split(",")
          .map((c) => {
            const m = c.match(/^(.*?)\{(\d+)\}$/),
              raw = m ? m[1] : c,
              span = m ? ' colspan="' + m[2] + '"' : "",
              txt = raw.trim() === "!" ? "" : esc(raw).replace(/\{c\}/g, ",");
            return `<${tag}${span}>${txt}</${tag}>`;
          })
          .join("") +
        "</tr>"
      );
    })
    .join("") +
  "</table>";
const GC = [
  "#cfe8ff",
  "#ffe0b3",
  "#d4f0c8",
  "#f6c9e0",
  "#e4d7ff",
  "#fff2a8",
  "#c9f0ef",
  "#ffd1d1",
];
const GG = (d) => {
  const sl = d.split("|").map((x) => {
    const a = x.split(":");
    return { n: a[0], f: +a[1], t: +a[2] };
  });
  const T = Math.max(...sl.map((s) => s.t));
  const u = Math.max(16, Math.min(46, 680 / T));
  const W = Math.round(T * u) + 44,
    H = 78;
  let g = "",
    last = -99;
  const tick = (t, force) => {
    const x = 20 + t * u;
    let o =
      '<line x1="' + x + '" y1="46" x2="' + x + '" y2="54" stroke="#555"/>';
    if (force || x - last >= 26) {
      o +=
        '<text x="' +
        x +
        '" y="68" font-size="11" text-anchor="middle" fill="#333">' +
        +t.toFixed(2) +
        "</text>";
      last = x;
    }
    return o;
  };
  sl.forEach((s, i) => {
    const x = 20 + s.f * u,
      w = (s.t - s.f) * u,
      idle = s.n === "idle",
      k = parseInt((s.n.match(/\d+/) || ["1"])[0]) || 1;
    g +=
      '<rect x="' +
      x +
      '" y="10" width="' +
      w +
      '" height="36" rx="3" fill="' +
      (idle ? "#eee" : GC[(k - 1 + 8) % 8]) +
      '" stroke="#555"' +
      (idle ? ' stroke-dasharray="4 3"' : "") +
      '/><text x="' +
      (x + w / 2) +
      '" y="33" font-size="' +
      (w < 20 ? 9 : 13) +
      '" text-anchor="middle" fill="#222">' +
      esc(s.n) +
      "</text>" +
      tick(s.f, i === 0);
  });
  g += tick(sl[sl.length - 1].t, true);
  return (
    '<div class="gantt"><svg role="img" aria-label="Gantt chart" width="' +
    W +
    '" height="' +
    H +
    '" viewBox="0 0 ' +
    W +
    " " +
    H +
    '" font-family="system-ui,sans-serif">' +
    g +
    "</svg></div>"
  );
};
const RG = (d) => {
  const p = d.split("|"),
    N = {};
  p[0].split(";").forEach((x) => {
    const a = x.split(":"),
      c = +a[4] || 0;
    N[a[1]] = {
      k: a[0],
      x: +a[2],
      y: +a[3],
      c,
      hh: a[0] === "P" ? 18 : Math.max(18, (c - 1) * 6 + 14),
    };
  });
  const V = Object.values(N),
    W = Math.max(...V.map((n) => n.x)) + 60,
    H = Math.max(...V.map((n) => n.y + n.hh)) + 68;
  const ep = (a, b) => {
    const dx = b.x - a.x,
      dy = b.y - a.y,
      dd = Math.hypot(dx, dy) || 1;
    let s = 18;
    if (a.k === "R")
      s = Math.min(22 / Math.abs(dx || 1e-9), a.hh / Math.abs(dy || 1e-9)) * dd;
    return [a.x + (dx / dd) * s, a.y + (dy / dd) * s];
  };
  let g =
      '<defs><marker id="arK" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#333"/></marker><marker id="arR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#c62828"/></marker></defs>',
    red = false;
  p[1].split(";").forEach((e) => {
    const m = e.match(/^(\w+)>(\w+):(\w+)$/),
      a = N[m[1]],
      b = N[m[2]],
      hi = m[3].includes("c"),
      rq = m[3].includes("r");
    if (hi) red = true;
    const s = ep(a, b),
      t = ep(b, a);
    g +=
      '<line x1="' +
      s[0].toFixed(1) +
      '" y1="' +
      s[1].toFixed(1) +
      '" x2="' +
      t[0].toFixed(1) +
      '" y2="' +
      t[1].toFixed(1) +
      '" stroke="' +
      (hi ? "#c62828" : "#333") +
      '" stroke-width="1.6"' +
      (rq ? ' stroke-dasharray="5 3"' : "") +
      ' marker-end="url(#' +
      (hi ? "arR" : "arK") +
      ')"/>';
  });
  for (const n in N) {
    const o = N[n];
    if (o.k === "P")
      g +=
        '<circle cx="' +
        o.x +
        '" cy="' +
        o.y +
        '" r="18" fill="#cfe8ff" stroke="#345"/><text x="' +
        o.x +
        '" y="' +
        (o.y + 4) +
        '" font-size="13" text-anchor="middle" fill="#222">' +
        esc(n) +
        "</text>";
    else {
      g +=
        '<rect x="' +
        (o.x - 22) +
        '" y="' +
        (o.y - o.hh) +
        '" width="44" height="' +
        2 * o.hh +
        '" rx="2" fill="#fff2cc" stroke="#345"/><text x="' +
        o.x +
        '" y="' +
        (o.y - o.hh - 5) +
        '" font-size="13" text-anchor="middle" fill="#222">' +
        esc(n) +
        "</text>";
      for (let i = 0; i < o.c; i++)
        g +=
          '<circle cx="' +
          o.x +
          '" cy="' +
          (o.y + (i - (o.c - 1) / 2) * 12) +
          '" r="3" fill="#333"/>';
    }
  }
  g +=
    '<text x="10" y="' +
    (H - 22) +
    '" font-size="11" fill="#444">dashed arrow: request edge; solid arrow: assignment edge</text><text x="10" y="' +
    (H - 8) +
    '" font-size="11" fill="#444">dots: instances of a resource type' +
    (red ? "; red: edge on a cycle" : "") +
    "</text>";
  return (
    '<div class="gantt"><svg role="img" aria-label="Resource allocation graph" width="' +
    Math.max(W, 380) +
    '" height="' +
    H +
    '" viewBox="0 0 ' +
    Math.max(W, 380) +
    " " +
    H +
    '" font-family="system-ui,sans-serif">' +
    g +
    "</svg></div>"
  );
};
const DG = (d) => {
  const parts = d.split("|"),
    dims = parts[0].split(":"),
    W = +dims[0] || 420,
    H = +dims[1] || 300;
  let g =
    '<defs><marker id="arD" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1.5L10 5L0 8.5z" fill="#222"/></marker></defs>';
  for (let i = 1; i < parts.length; i++) {
    const a = parts[i].split(":"),
      t = a[0];
    if (t === "C")
      g +=
        '<circle cx="' +
        +a[1] +
        '" cy="' +
        +a[2] +
        '" r="' +
        +a[3] +
        '" fill="#cfe8ff" stroke="#345" stroke-width="1.8"/><text x="' +
        +a[1] +
        '" y="' +
        (+a[2] + 5) +
        '" font-size="14" font-weight="600" text-anchor="middle" fill="#111">' +
        esc(a[4] || "") +
        "</text>";
    else if (t === "B") {
      const x = +a[1],
        y = +a[2],
        w = +a[3],
        h = +a[4],
        lbl = a[5] || "";
      g +=
        '<rect x="' +
        x +
        '" y="' +
        y +
        '" width="' +
        w +
        '" height="' +
        h +
        '" rx="3" fill="#fff2cc" stroke="#345" stroke-width="1.8"/>' +
        (lbl
          ? '<text x="' +
            (x + w / 2) +
            '" y="' +
            (y + h / 2 + 5) +
            '" font-size="14" font-weight="600" text-anchor="middle" fill="#111">' +
            esc(lbl) +
            "</text>"
          : "");
    } else if (t === "K")
      g +=
        '<circle cx="' + +a[1] + '" cy="' + +a[2] + '" r="4.5" fill="#111"/>';
    else if (t === "A")
      g +=
        '<line x1="' +
        +a[1] +
        '" y1="' +
        +a[2] +
        '" x2="' +
        +a[3] +
        '" y2="' +
        +a[4] +
        '" stroke="#222" stroke-width="1.7" marker-end="url(#arD)"/>';
  }
  return (
    '<div class="gantt"><svg role="img" aria-label="Resource allocation graph" width="' +
    W +
    '" height="' +
    H +
    '" viewBox="0 0 ' +
    W +
    " " +
    H +
    '" style="max-width:100%;height:auto" font-family="system-ui,sans-serif">' +
    g +
    "</svg></div>"
  );
};
const R = (s) =>
  String(s)
    .split(/(\{\{[TDGR]:.*?\}\})/)
    .map((p) =>
      /^\{\{[TDGR]:/.test(p)
        ? p[2] === "T"
          ? TB(p.slice(4, -2))
          : p[2] === "D"
            ? DG(p.slice(4, -2))
            : p[2] === "G"
              ? GG(p.slice(4, -2))
              : RG(p.slice(4, -2))
        : X(p),
    )
    .join("")
    .replace(/\n/g, "<br>")
    .replace(/<\/table><br>/g, "</table>")
    .replace(/<\/svg><\/div><br>/g, "</svg></div>");
const prep = (q, l) => ({
  q: q[0],
  o: shuffle(q[1].map((t, i) => ({ t, ok: q[2].includes(i) }))),
  e: q[3] || "",
  l: l.title,
  multi: q[2].length > 1,
});
const CQ = typeof CLASSQUIZZES !== "undefined" ? CLASSQUIZZES : [];
const CQH = () =>
  CQ.length
    ? "<h2>Class Quizzes</h2><p>Practice with the quizzes from class. The questions and answer options are shuffled every time you start.</p>" +
      CQ.map(
        (c) =>
          `<label><input type="checkbox" class="cq" value="${c.id}" onchange="cqSync()"> ${esc(c.title)} (${c.qs.length} questions)</label>`,
      ).join("") +
      `<label><input type="checkbox" id="cqall" onchange="cqAll(this.checked)"> <b>Combine all quizzes</b> (${CQ.reduce((a, c) => a + c.qs.length, 0)} questions)</label><p><button onclick="classQuiz()">Start class quiz</button></p>`
    : "";
const cqAll = (v) =>
  document.querySelectorAll(".cq").forEach((c) => (c.checked = v));
const cqSync = () => {
  const b = [...document.querySelectorAll(".cq")];
  document.getElementById("cqall").checked =
    b.length > 0 && b.every((c) => c.checked);
};
function classQuiz() {
  const ids = [...document.querySelectorAll(".cq:checked")].map(
    (x) => +x.value,
  );
  if (!ids.length) return alert("Select at least one class quiz.");
  classWith(ids);
}
function classWith(ids) {
  const sel = CQ.filter((c) => ids.includes(c.id));
  const qs = shuffle(
    sel.flatMap((c) => c.qs.map((q) => prep(q, { title: c.title }))),
  );
  run(
    sel.length === CQ.length && sel.length > 1
      ? "Class Quizzes: all combined"
      : sel.map((c) => c.title).join(" + "),
    qs,
    () => classWith(ids),
  );
}
const MT = typeof MIDTERM !== "undefined" ? MIDTERM : null;
const MTH = () =>
  MT
    ? "<h2>Midterm Practice Exam</h2><p>" +
      MT.mc.length +
      " multiple-choice questions and " +
      MT.wr.length +
      ' written questions from the practice set. Questions and answer options are shuffled each time. The answers and explanations appear only after you submit.</p><p>Multiple-choice questions: <select id="mtn"><option value="' +
      MT.mc.length +
      '">All ' +
      MT.mc.length +
      '</option><option value="45">45 random</option><option value="30">30 random</option></select> <label><input type="checkbox" id="mtw" checked> Include the ' +
      MT.wr.length +
      ' written questions (self-check, not scored)</label></p><p><button onclick="midterm()">Start midterm practice</button></p>'
    : "";
function midterm() {
  midWith(
    +document.getElementById("mtn").value,
    document.getElementById("mtw").checked,
  );
}
function midWith(n, w) {
  const qs = shuffle(MT.mc)
    .slice(0, n)
    .map((q) => prep(q, { title: q[4] }));
  S = {
    title: "Midterm Practice Exam",
    qs,
    w: w ? MT.wr : [],
    again: () => midWith(n, w),
  };
  drawMid();
}
function drawMid() {
  app.innerHTML =
    '<button onclick="home()">Home</button><h2>' +
    esc(S.title) +
    "</h2><p><i>Part I: each multiple-choice question has exactly one correct answer.</i></p>" +
    S.qs
      .map(
        (q, i) =>
          `<div class="q"><div><b>${i + 1}.</b> ${R(q.q)}</div>` +
          q.o
            .map(
              (o, j) =>
                `<label><input type="radio" name="m${i}" value="${j}"> ${"abcd"[j]}) ${X(o.t)}</label>`,
            )
            .join("") +
          "</div>",
      )
      .join("") +
    (S.w.length
      ? "<h2>Part II: Explain and Solve</h2><p><i>Write your answer in the box. After you submit you can compare it with the worked answer. These questions are not scored.</i></p>" +
        S.w
          .map(
            (x, i) =>
              `<div class="q"><div><b>${S.qs.length + i + 1}.</b> ${R(x.q)}</div><textarea id="w${i}" rows="5" placeholder="Show your reasoning here"></textarea></div>`,
          )
          .join("")
      : "") +
    '<button onclick="midSubmit()">Submit</button>';
  scrollTo(0, 0);
}
function midSubmit() {
  let s = 0;
  const h = S.qs
    .map((q, i) => {
      const sel = document.querySelector("[name=m" + i + "]:checked");
      const p = sel ? +sel.value : -1;
      const ok = p >= 0 && q.o[p].ok;
      s += ok ? 1 : 0;
      return `<div class="q ${ok ? "good" : "bad"}"><p><b>${i + 1}. ${ok ? "Correct" : "Incorrect"}</b></p><div>${R(q.q)}</div><p>Your answer: ${p >= 0 ? "abcd"[p] + ") " + X(q.o[p].t) : "none"}</p><p>Correct: ${q.o
        .map((o, j) => (o.ok ? "abcd"[j] + ") " + X(o.t) : ""))
        .filter(Boolean)
        .join(
          "; ",
        )}</p><p><b>Why:</b> ${R(q.e)}</p><small>${esc(q.l)}</small></div>`;
    })
    .join("");
  const w = S.w
    .map((x, i) => {
      const el = document.getElementById("w" + i);
      const mine = el && el.value ? el.value.trim() : "";
      return `<div class="q"><div><b>${S.qs.length + i + 1}.</b> ${R(x.q)}</div><p><b>Your answer:</b> ${mine ? esc(mine).replace(/\n/g, "<br>") : "(left blank)"}</p><p><b>Worked answer:</b></p><div>${R(x.a)}</div><small>${esc(x.t)}</small></div>`;
    })
    .join("");
  app.innerHTML =
    `<button onclick="home()">Home</button><button onclick="S.again()">Try again</button><h2>${esc(S.title)}: results</h2><p class="score">${s} / ${S.qs.length} (${Math.round((100 * s) / S.qs.length)}%)</p>` +
    h +
    (w ? "<h2>Part II: worked answers</h2>" + w : "");
  scrollTo(0, 0);
}
const FG = typeof FINAL_GUIDE !== "undefined" ? FINAL_GUIDE : [];
const FP = typeof FINAL_PRACTICE !== "undefined" ? FINAL_PRACTICE : null;
const FTH = () =>
  FG.length || FP
    ? "<h2>Final Exam — Study Guide &amp; Practice</h2>" +
      "<p>Study Guide (Lectures 14B–22 + Rapid Review) · 160 Topic Questions · 3 Mock Exams (40 pts each)</p>" +
      "<p>" +
      (FG.length
        ? '<button onclick="openFinalGuide()">Open Study Guide</button> '
        : "") +
      (FP
        ? '<button onclick="openFinalPractice(\'topics\')">Topic Bank (160)</button> ' +
          '<button onclick="openFinalPractice(\'mocks\')">Mock Exams (1–3)</button>'
        : "") +
      "</p>"
    : "";
function home() {
  app.innerHTML =
    "<h1>Study Guide</h1>" +
    LECTURES.map(
      (l) =>
        `<div class="row"><b>${esc(l.title)}</b><button onclick="cards(${l.n})">Flashcards</button><button onclick="quiz(${l.n})">Quiz</button></div>`,
    ).join("") +
    CQH() +
    "<h2>Exam</h2><p>Lectures to include:</p>" +
    LECTURES.map(
      (l) =>
        `<label><input type="checkbox" class="ex" value="${l.n}" checked> ${esc(l.title)}</label>`,
    ).join("") +
    `<p><button onclick="selAll(true)">Select all</button><button onclick="selAll(false)">Clear</button><button onclick="exam()">Start exam (${EXAM_N} questions)</button></p>` +
    MTH() +
    FTH();
}
const selAll = (v) =>
  document.querySelectorAll(".ex").forEach((c) => (c.checked = v));
function cards(n) {
  const l = get(n);
  S = { n, title: l.title, deck: l.cards, i: 0, f: false };
  drawCard();
}
function drawCard() {
  const c = S.deck[S.i];
  app.innerHTML = `<button onclick="home()">Home</button><h2>${esc(S.title)}: flashcards</h2><div class="card${/\n|\{\{T:/.test(S.f ? c[1] : c[0]) ? " steps" : ""}" onclick="S.f=!S.f;drawCard()"><div>${R(S.f ? c[1] : c[0])}</div><small>${S.f ? "Answer" : "Question"} - click to flip</small></div><p>${S.i + 1} / ${S.deck.length} <button onclick="mv(-1)">Prev</button><button onclick="mv(1)">Next</button><button onclick="S.deck=shuffle(S.deck);S.i=0;S.f=false;drawCard()">Shuffle</button>${S.i === S.deck.length - 1 ? `<button onclick="quiz(${S.n})">Go to quiz</button>` : ""}</p>`;
}
const mv = (d) => {
  S.i = (S.i + d + S.deck.length) % S.deck.length;
  S.f = false;
  drawCard();
};
function run(title, qs, again) {
  S = { title, qs, again };
  app.innerHTML =
    `<button onclick="home()">Home</button><h2>${esc(title)}</h2><p><i>Each question has one or more correct answers. It counts as correct only if you select exactly the right set.</i></p>` +
    qs
      .map(
        (q, i) =>
          `<div class="q"><div><b>${i + 1}.</b> ${R(q.q)}</div>` +
          q.o
            .map(
              (o, j) =>
                `<label><input type="checkbox" name="q${i}" value="${j}"> ${"abcdef"[j]}) ${X(o.t)}</label>`,
            )
            .join("") +
          "</div>",
      )
      .join("") +
    '<button onclick="submit()">Submit</button>';
  scrollTo(0, 0);
}
function quiz(n) {
  const l = get(n);
  run(
    l.title + ": quiz",
    shuffle(l.qs)
      .slice(0, QUIZ_N)
      .map((q) => prep(q, l)),
    () => quiz(n),
  );
}
function exam() {
  const ns = [...document.querySelectorAll(".ex:checked")].map((x) => +x.value);
  if (!ns.length) return alert("Select at least one lecture.");
  examWith(ns);
}
function examWith(ns) {
  const pools = shuffle(
    ns.map((n) => {
      const l = get(n);
      return shuffle(l.qs).map((q) => prep(q, l));
    }),
  );
  const out = [];
  while (out.length < EXAM_N && pools.some((p) => p.length))
    for (const p of pools)
      if (out.length < EXAM_N && p.length) out.push(p.pop());
  run("Exam", shuffle(out), () => examWith(ns));
}
function submit() {
  let s = 0;
  const h = S.qs
    .map((q, i) => {
      const p = [...document.querySelectorAll("[name=q" + i + "]:checked")].map(
        (x) => +x.value,
      );
      const ok = q.o.every((o, j) => o.ok === p.includes(j));
      s += ok;
      return `<div class="q ${ok ? "good" : "bad"}"><p><b>${i + 1}. ${ok ? "Correct" : "Incorrect"}</b></p><div>${R(q.q)}</div><p>Your answer: ${p.map((j) => "abcdef"[j] + ") " + X(q.o[j].t)).join("; ") || "none"}</p><p>Correct: ${q.o
        .map((o, j) => (o.ok ? "abcd"[j] + ") " + X(o.t) : ""))
        .filter(Boolean)
        .join(
          "; ",
        )}</p><p><b>Why:</b> ${R(q.e)}</p><small>${esc(q.l)}</small></div>`;
    })
    .join("");
  app.innerHTML =
    `<button onclick="home()">Home</button><button onclick="S.again()">Try again</button><h2>${esc(S.title)}: results</h2><p class="score">${s} / ${S.qs.length} (${Math.round((100 * s) / S.qs.length)}%)</p>` +
    h;
  scrollTo(0, 0);
}
home();
document.addEventListener("keydown", (e) => {
  if (!S.deck || !document.querySelector(".card")) return;
  if (e.key === "ArrowRight") mv(1);
  else if (e.key === "ArrowLeft") mv(-1);
  else if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    S.f = !S.f;
    drawCard();
  }
});

function openFinalGuide() {
  let selectedId = "all";
  let query = "";
  const collapsed = {};

  function renderGuide() {
    const intro = (FG[0] && FG[0].body) || "";
    const matches = FG.filter((ch) => {
      if (ch.id === "intro") return false;
      if (selectedId !== "all" && ch.id !== selectedId) return false;
      if (!query) return true;
      return (
        ch.title.toLowerCase().includes(query) ||
        ch.body.toLowerCase().includes(query)
      );
    });

    app.innerHTML =
      '<button onclick="home()">Home</button>' +
      "<h2>CSCI 34000 — Final Exam Study Guide</h2>" +
      `<p>${esc(intro).replace(/\n/g, "<br>")}</p>` +
      '<div class="q">' +
      '<p><select id="fgSec">' +
      '<option value="all">All Sections</option>' +
      FG.filter((ch) => ch.id !== "intro")
        .map(
          (ch) =>
            `<option value="${esc(ch.id)}"${ch.id === selectedId ? " selected" : ""}>${esc(ch.title)}</option>`,
        )
        .join("") +
      "</select></p>" +
      `<p><input type="text" id="fgSearch" value="${esc(query)}" placeholder="Filter by keyword (e.g., Peterson, Banker, TLB, MAC, RSA)..." style="width:100%;box-sizing:border-box"></p>` +
      "</div>" +
      (matches.length
        ? matches
            .map((ch) => {
              const closed = !!collapsed[ch.id];
              const bodyHtml = closed
                ? ""
                : ch.body
                    .split(/\n{2,}/)
                    .map((b) => b.trim())
                    .filter(Boolean)
                    .map((b) => `<p>${esc(b).replace(/\n/g, "<br>")}</p>`)
                    .join("");
              return (
                `<div class="q">` +
                `<div class="row"><b>${esc(ch.title)}</b><button data-tog="${esc(ch.id)}">${closed ? "Expand" : "Collapse"}</button></div>` +
                bodyHtml +
                `</div>`
              );
            })
            .join("")
        : '<div class="q">No study guide sections match that filter.</div>');

    document.getElementById("fgSec").onchange = (e) => {
      selectedId = e.target.value;
      renderGuide();
    };
    const searchEl = document.getElementById("fgSearch");
    searchEl.oninput = (e) => {
      query = e.target.value.trim().toLowerCase();
      const pos = e.target.selectionStart;
      renderGuide();
      const next = document.getElementById("fgSearch");
      next.focus();
      next.setSelectionRange(pos, pos);
    };
    document.querySelectorAll("[data-tog]").forEach((btn) => {
      btn.onclick = () => {
        const id = btn.getAttribute("data-tog");
        collapsed[id] = !collapsed[id];
        renderGuide();
      };
    });
  }

  renderGuide();
  scrollTo(0, 0);
}

function openFinalPractice(initialMode) {
  let mode = initialMode || "topics";
  let topicIdx = 0;
  let mockIdx = 0;
  let revealed = {};
  let mockPoints = {};

  function renderPractice() {
    let navHtml =
      '<button onclick="home()">Home</button> ' +
      `<button id="fpTopics"${mode === "topics" ? ' style="font-weight:bold"' : ""}>Topic Bank (160)</button> ` +
      `<button id="fpMocks"${mode === "mocks" ? ' style="font-weight:bold"' : ""}>Mock Exams (1–3)</button> ` +
      '<button id="fpReset">Reset Reveals &amp; Score</button>' +
      "<h2>Final Exam Practice</h2>";

    if (mode === "topics") {
      navHtml +=
        '<p><select id="fpTopicSel">' +
        FP.topics
          .map(
            (t, i) =>
              `<option value="${i}"${i === topicIdx ? " selected" : ""}>${esc(t.title)} (${t.qs.length} questions)</option>`,
          )
          .join("") +
        "</select></p>";
    } else {
      navHtml +=
        "<p>" +
        FP.mocks
          .map(
            (m, i) =>
              `<button data-mock="${i}"${i === mockIdx ? ' style="font-weight:bold"' : ""}>${esc(m.title)}</button>`,
          )
          .join(" ") +
        "</p>";
    }

    let bodyHtml = "";
    if (mode === "topics") {
      const cur = FP.topics[topicIdx];
      bodyHtml = cur.qs
        .map((item) => {
          const k = "t_" + item.n;
          const open = !!revealed[k];
          return (
            `<div class="q">` +
            `<p><b>Question ${item.n} · ${esc(cur.title)}</b></p>` +
            `<p>${esc(item.q).replace(/\n/g, "<br>")}</p>` +
            `<p><button data-rev="${k}">${open ? "Hide answer" : "Reveal answer"}</button></p>` +
            (open
              ? `<p><b>Answer:</b> ${esc(item.a).replace(/\n/g, "<br>")}</p>`
              : "") +
            `</div>`
          );
        })
        .join("");
    } else {
      const cur = FP.mocks[mockIdx];
      let earned = 0;
      let totalPts = 0;
      cur.qs.forEach((item) => {
        totalPts += item.pts;
        const mk = "m" + cur.id + "_" + item.n;
        if (typeof mockPoints[mk] === "number") earned += mockPoints[mk];
      });

      bodyHtml =
        `<p class="score">${esc(cur.title)} — ${esc(cur.meta)} | Self-Score: ${earned} / ${totalPts} pts</p>` +
        cur.qs
          .map((item) => {
            const mk = "m" + cur.id + "_" + item.n;
            const open = !!revealed[mk];
            const step = item.pts >= 4 ? 2 : 1;
            const ptsBtns = [];
            for (let s = 0; s <= item.pts; s += step) {
              ptsBtns.push(
                `<button data-mk="${mk}" data-pts="${s}"${mockPoints[mk] === s ? ' style="font-weight:bold"' : ""}>${s} pt</button>`,
              );
            }
            return (
              `<div class="q">` +
              `<p><b>Question ${item.n} (${item.pts} ${item.pts === 1 ? "pt" : "pts"})</b></p>` +
              `<p>${esc(item.q).replace(/\n/g, "<br>")}</p>` +
              `<p><button data-rev="${mk}">${open ? "Hide solution" : "Reveal solution"}</button></p>` +
              (open
                ? `<p><b>Solution:</b> ${esc(item.a).replace(/\n/g, "<br>")}</p>` +
                  `<p>Credit earned: ${ptsBtns.join(" ")}</p>`
                : "") +
              `</div>`
            );
          })
          .join("");
    }

    app.innerHTML = navHtml + bodyHtml;

    document.getElementById("fpTopics").onclick = () => {
      mode = "topics";
      renderPractice();
    };
    document.getElementById("fpMocks").onclick = () => {
      mode = "mocks";
      renderPractice();
    };
    document.getElementById("fpReset").onclick = () => {
      revealed = {};
      mockPoints = {};
      renderPractice();
    };

    const tSel = document.getElementById("fpTopicSel");
    if (tSel) {
      tSel.onchange = (e) => {
        topicIdx = +e.target.value || 0;
        renderPractice();
      };
    }
    document.querySelectorAll("[data-mock]").forEach((b) => {
      b.onclick = () => {
        mockIdx = +b.getAttribute("data-mock");
        renderPractice();
      };
    });
    document.querySelectorAll("[data-rev]").forEach((b) => {
      b.onclick = () => {
        const k = b.getAttribute("data-rev");
        revealed[k] = !revealed[k];
        renderPractice();
      };
    });
    document.querySelectorAll("[data-mk]").forEach((b) => {
      b.onclick = () => {
        const mk = b.getAttribute("data-mk");
        mockPoints[mk] = +b.getAttribute("data-pts");
        renderPractice();
      };
    });
  }

  renderPractice();
  scrollTo(0, 0);
}
