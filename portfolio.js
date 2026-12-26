"use strict";
const $ = (id) => document.getElementById(id);
const main = $("main"),
  key = document.body.dataset.page;
const gh = "https://github.com/parthpandya5/";
const projects = [
  [
    "forge",
    "Forge Platform",
    "forge-platform",
    "Deploy a service, inspect its build logs, and roll back a release.",
    "Go · Kubernetes · PostgreSQL",
  ],
  [
    "pandasblocks",
    "PandasBlocks",
    "PandasBlocks",
    "Connect data blocks and train a classifier right in your browser.",
    "Python · React Flow · FastAPI",
  ],
  [
    "helix",
    "Helix Runtime",
    "helix-runtime",
    "Explore how an inference engine stores tokens and speeds up prompts.",
    "C++20 · CMake · CPU inference",
  ],
];
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
function art(n) {
  const color = ["#518cff", "#29d9bd", "#aa80ff"][n];
  const shapes = [
    repeat(
      3,
      (i) =>
        `<g transform="translate(180 ${123 - i * 28})"><path d="M-83 0V8L0 48L83 8V0" fill="#14326a" stroke="#538cff"/><path d="M-83 0L0 -40L83 0L0 40Z" fill="url(#shine0)" stroke="#a3cfff"/><circle cx="57" cy="16" r="2" fill="white"/></g>`,
    ) +
      '<path d="M157 66l23-11 23 11-23 11zM157 73l23 11 23-11" stroke="white" fill="none" stroke-width="3"/>',
    '<path d="M76 92 C128 92 115 53 180 53 S231 92 284 92 M76 92 C128 92 115 131 180 131 S231 92 284 92" fill="none" stroke="#48dec6" stroke-width="2"/>' +
      repeat(
        4,
        (i) =>
          `<g transform="translate(${[76, 180, 180, 284][i]} ${[92, 53, 131, 92][i]})"><rect x="-23" y="-23" width="46" height="46" rx="10" fill="#103333" stroke="#53eacb"/><path d="${["M-10 -9h20v18h-20zM-10 -3h20M-3 -3v12", "M-11 -9h22L3 1v7l-6 3V1z", "M-10 9V0M0 9v-18M10 9V-4", "M-7 -10L10 0 -7 10Z"][i]}" stroke="#a2ffec" stroke-width="2" fill="none"/></g>`,
      ),
    repeat(59, (i) => {
      const a = i * 0.235,
        y = 92 + 36 * Math.sin(a),
        z = 92 - 36 * Math.sin(a),
        x = 35 + i * 5;
      return `<path d="M${x} ${y}V${z}" stroke="#9860ff" opacity=".58" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="#d5bcff"/><circle cx="${x}" cy="${z}" r="2.6" fill="#9462ff"/>`;
    }),
  ];
  return `<svg class="art" viewBox="0 0 360 184" aria-hidden="true"><defs><radialGradient id="glow${n}"><stop stop-color="${color}" stop-opacity=".23"/><stop offset="1" stop-color="${color}" stop-opacity=".02"/></radialGradient><linearGradient id="shine${n}" x2="1" y2="1"><stop stop-color="#87bbff"/><stop offset=".6" stop-color="#296af3"/><stop offset="1" stop-color="#133480"/></linearGradient><pattern id="dots${n}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r=".7" fill="${color}" opacity=".35"/></pattern></defs><rect width="360" height="184" fill="url(#glow${n})"/><rect width="360" height="184" fill="url(#dots${n})"/>${shapes[n]}</svg>`;
}
function terrain() {
  const el = $("mountains"),
    ctx = el.getContext("2d");
  function draw() {
    const w = el.clientWidth,
      h = el.clientHeight,
      d = Math.min(devicePixelRatio, 2);
    el.width = w * d;
    el.height = h * d;
    ctx.scale((d * w) / 700, (d * h) / 470);
    const glow = ctx.createRadialGradient(390, 235, 5, 390, 235, 290);
    glow.addColorStop(0, "#12388680");
    glow.addColorStop(1, "#0b245000");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 700, 470);
    for (let i = 1; i < 380; i++) {
      ctx.fillStyle = "rgba(165,205,255," + 0.4 * Math.sin(i) ** 2 + ")";
      ctx.fillRect((i * 231.23) % 700, 45 + ((i * i * 114.3) % 327), 1.6, 1.6);
    }
    let prev = [];
    for (let j = 0; j <= 62; j++) {
      const v = j / 62,
        pts = [];
      for (let i = 0; i <= 100; i++) {
        const x = i * 7,
          u = x + v * 80,
          peak = (center, width) => Math.exp(-(((u - center) / width) ** 2));
        const z =
          160 * peak(435, 89) +
          81 * peak(287, 83) +
          69 * peak(600, 85) +
          13 * Math.sin(u / 22 + v * 9) +
          9 * Math.cos(u / 13 - v * 5);
        const y =
          232 +
          v * 173 -
          z * Math.exp(-(((v - 0.32) / 0.39) ** 2)) +
          13 * Math.sin(u / 52 + v * 11);
        pts.push([x, y]);
      }
      ctx.beginPath();
      pts.forEach((p) => ctx.lineTo(...p));
      ctx.lineTo(700, 480);
      ctx.lineTo(0, 480);
      ctx.fillStyle = "#090b10";
      ctx.fill();
      const a = Math.sin((Math.PI * (j + 1)) / 64) ** 0.65;
      ctx.strokeStyle = "rgba(65,129,255," + a * 0.89 + ")";
      ctx.lineWidth = 1;
      ctx.beginPath();
      pts.forEach((p) => ctx.lineTo(...p));
      ctx.stroke();
      if (j) {
        ctx.beginPath();
        pts.forEach((p, i) => {
          ctx.moveTo(...prev[i]);
          ctx.lineTo(...p);
        });
        ctx.strokeStyle = "rgba(46,113,255," + a * 0.53 + ")";
        ctx.stroke();
      }
      if (j % 3 === 0)
        pts.forEach(([x, y], i) => {
          if (i % 3 === 0) {
            ctx.fillStyle = "rgba(169,221,255," + a + ")";
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        });
      prev = pts;
    }
  }
  new ResizeObserver(draw).observe(el);
}
const jobs = [
  [
    "Conduent",
    "Jun – Aug 2026",
    "Co-developed AI prompts to map business logic in legacy MCP3 code and generate technical design documents for C# modernization. Helped resolve 11 discrepancies and presented the workflow to the CIO and CTO.",
  ],
  [
    "SAMA Wellness",
    "Jan – Mar 2026",
    "Fine-tuned BERT on GoEmotions for a wellness chatbot. Built FastAPI endpoints backed by PostgreSQL and used Gemini and retrieval only when the conversation needed extra context.",
  ],
  [
    "Parabolic",
    "May – Aug 2025",
    "Centralized microservice logs in Elasticsearch with Logstash and built Kibana dashboards to help engineers trace errors across services.",
  ],
];
function experience(resume) {
  main.innerHTML = `<div class="intro"><a class="back" href="../">← Home</a><h1>${resume ? "Parth Pandya" : "Experience"}</h1>
 <p>Rutgers University · Computer Science · May 2027 · GPA 3.7/4.0</p>
 ${resume ? '<p><a href="mailto:pandyanparth@gmail.com">pandyanparth@gmail.com</a> · <a href="' + gh + '">github.com/parthpandya5</a></p><div class="actions"><button class="primary" id="print">Print / Save PDF ↓</button></div>' : "<p>Seeking full-time software engineering roles starting Summer 2027.</p>"}</div>
 ${jobs.map(([name, date, body]) => `<article class="job"><div><small>${date}</small><h3>${name}</h3></div><div><p><strong>Software Engineering Intern</strong></p><p>${body}</p></div></article>`).join("")}
 ${resume ? "<h2>Selected projects</h2>" + projects.map(([id, name, , , stack], i) => `<article class="job"><div><h3><a href="../${id}/">${name} ↗︎</a></h3><small>${stack}</small></div><p>${["Built a deployment control plane with worker leases, retries and artifact rollback. Measured 6,483 requests/s at 6 ms p95 on a local single-project listing benchmark.", "Built a visual ML editor with 35+ blocks, dependency resolution, cycle detection and errors reported per node.", "Implemented causal attention, paged KV caching and continuous batching. Bulk prefill cut median CPU trace time 15.8–51.3% on three synthetic workloads."][i]}</p></article>`).join("") : '<a class="btn" href="../resume/">View resume ↗︎</a>'}`;
  if (resume) $("print").onclick = () => window.print();
}
function home() {
  main.innerHTML = `<div class="hero"><canvas id="mountains" aria-hidden="true"></canvas>
 <div class="status">Available for full-time roles · Summer 2027</div>
 <h1>Parth Pandya<em>.</em></h1>
 <p class="lead">I build infrastructure, developer tools, and AI systems. I’m studying computer science at Rutgers and graduating in May 2027.</p>
 <div class="actions"><a class="btn primary" href="#projects">Explore projects ↓</a><a class="btn" href="${gh}">GitHub ↗︎</a><a class="btn" href="mailto:pandyanparth@gmail.com">Email me</a></div></div>
 <section id="projects"><div class="eyebrow">01 / Work</div><h2>Selected projects</h2>
 <div class="grid">${projects.map(([id, name, , desc, stack], i) => `<a class="card" href="./${id}/">${art(i)}<div class="copy"><div class="row"><h3>${name}</h3><em>↗︎</em></div><p>${desc}</p><span class="tag">${stack}</span></div></a>`).join("")}</div></section>
 <section><div class="eyebrow">02 / Experience</div><div class="row"><h2>Where I’ve worked</h2><a class="back" href="./experience/">View experience ↗︎</a></div><br>${jobs.map(([name, date]) => `<a class="row" style="padding:17px 0;border-top:1px solid var(--line)" href="./experience/"><strong>${name}</strong><small>${date}</small></a>`).join("")}</section>`;
  terrain();
  if (location.hash === "#projects")
    $("projects").scrollIntoView({ behavior: "instant" });
}
function forge() {
  main.insertAdjacentHTML(
    "beforeend",
    `<div class="panel"><div class="row"><h2>Deployment simulator</h2><span class="tag">Sandbox · simulated logs</span></div><p>Release a sample service, then roll back to the previous image without rebuilding it. No cluster is connected.</p><div id="stages" class="flow"></div><pre id="logs"></pre><div class="row"><div id="live" role="status"></div><div class="row"><button id="rollback">Roll back</button><button class="primary" id="deploy">Deploy v2</button></div></div></div>
 <section><h2>How Forge recovers</h2><p>The Go worker leases a PostgreSQL job and sends heartbeats. If it stops, the lease can expire and another worker can retry the job. A rollback reuses the last working image and waits for Kubernetes readiness before marking it live.</p>
 <div class="grid">${["32.127 s|First deployment", "18.948 s|Redeployment", "8.386 s|Artifact rollback"].map((x) => `<div class="panel"><h2>${x.split("|")[0]}</h2><p>${x.split("|")[1]}</p></div>`).join("")}</div><p>One local end-to-end run. <a href="${gh}forge-platform/blob/main/docs/BENCHMARKS.md">Benchmark methodology ↗︎</a></p></section>`,
  );
  const stages = [
    "Queued",
    "Cloning",
    "Building",
    "Pushing",
    "Deploying",
    "Verifying",
    "Live",
  ];
  function ready(v) {
    $("live").textContent = "●  forge-demo / v" + v + " live";
    $("deploy").disabled = v === 2;
    $("rollback").disabled = v === 1;
  }
  function show(i, rollback) {
    $("stages").innerHTML = stages
      .map((s, j) =>
        rollback && j > 0 && j < 4
          ? ""
          : `<span class="${j <= i ? "on" : ""}">${s}</span>`,
      )
      .join("");
  }
  ready(1);
  show(6, false);
  $("logs").textContent =
    "$ forge status\n✓ forge-demo:v1 is healthy\n\nReady for a new release.";
  function run(v) {
    $("deploy").disabled = $("rollback").disabled = true;
    $("live").textContent = v === 2 ? "Deploying v2…" : "Restoring v1…";
    $("logs").textContent =
      v === 2
        ? "$ forge deploy forge-demo:v2"
        : "$ forge rollback forge-demo:v1";
    const steps = v === 2 ? [0, 1, 2, 3, 4, 5, 6] : [0, 4, 5, 6];
    const messages = [
      v === 2
        ? "Worker acquired deployment lease"
        : "Found previous image digest",
      "Checked out demo repository",
      "Built image from Dockerfile",
      "Pushed immutable image",
      "Applied Kubernetes workload",
      "Readiness probe passed",
      "Routing traffic to v" + v,
    ];
    steps.forEach((s, i) =>
      setTimeout(() => {
        show(s, v === 1);
        $("logs").textContent += "\n› " + messages[s];
        if (s === 6) ready(v);
      }, i * 530),
    );
  }
  $("deploy").onclick = () => run(2);
  $("rollback").onclick = () => run(1);
}
function helix() {
  main.insertAdjacentHTML(
    "beforeend",
    `<div class="panel"><div class="row"><h2>Paged KV cache</h2><span class="tag">Interactive illustration</span></div><p>A transformer saves keys and values for earlier tokens so it can reuse them when generating the next one. Here, every four tokens fill a page.</p>
 <div class="cache" id="pages"></div><div class="row"><label>Sequence length<input type="range" min="1" max="32" value="11" id="tokens"></label><button class="primary" id="add">Generate token +</button><button id="reset">Reset</button></div><p id="usage" role="status"></p></div>
 <div class="panel"><div class="row"><h2>CPU prefill benchmarks</h2><select aria-label="Workload" id="trace"><option>Trace 1</option><option>Trace 2</option><option>Trace 3</option></select></div>
 <p>Processing a new prompt in one pass reduces time spent stepping through individual tokens. Compare median CPU times from three recorded synthetic traces.</p><div id="chart" aria-live="polite"></div><small>CPU measurements only · CUDA compile-validated</small> · <a href="${gh}helix-runtime/blob/main/docs/PERFORMANCE.md">Methodology ↗︎</a></div>`,
  );
  function update() {
    const n = +$("tokens").value,
      k = Math.ceil(n / 4);
    $("pages").innerHTML = repeat(
      k,
      (j) =>
        `<div class="page">${repeat(4, (i) => (4 * j + i < n ? "<b></b>" : "<i></i>"))}</div>`,
    );
    $("usage").textContent =
      n +
      " tokens · " +
      k +
      " allocated pages · " +
      (4 * k - n) +
      " free slots";
    $("add").disabled = n === 32;
  }
  $("tokens").oninput = update;
  $("add").onclick = () => {
    $("tokens").stepUp();
    update();
  };
  $("reset").onclick = () => {
    $("tokens").value = 1;
    update();
  };
  update();
  function plot() {
    const [a, b, u] = [
      [461.833, 224.8, "µs"],
      [2.616, 1.675, "ms"],
      [11.745, 9.89, "ms"],
    ][$("trace").selectedIndex];
    $("chart").innerHTML =
      `<div class="result">${(100 * (1 - b / a)).toFixed(1)}% less CPU time</div>Sequential · ${a.toFixed(3)} ${u}<div class="bar"></div>Full prompt · ${b.toFixed(3)} ${u}<div class="bar" style="background:#538aff;width:${(100 * b) / a}%"></div>`;
  }
  $("trace").onchange = plot;
  plot();
}
function pandas() {
  main.insertAdjacentHTML(
    "beforeend",
    `<div class="panel"><div class="row"><h2>Build a classifier</h2><span class="tag">Browser edition · JavaScript</span></div>
 <p>Pick two measurements and connect the four blocks in order. Drag to reorder, or select two blocks to swap them. Run the pipeline to predict iris species on 30 held-out flowers.</p>
 <div id="blocks" class="flow"></div>
 <div class="row"><label>Measurements<select id="features"><option>Petals</option><option>Sepals</option></select></label><label>Neighbors<select id="neighbors"><option>3</option><option>5</option><option>1</option><option>9</option></select></label><button id="connect">Auto-connect</button><button class="primary" id="train">Run pipeline ▷</button></div>
 <div class="result" id="score" role="status"></div><div id="plot"></div>
 <p>This small demo runs a k-nearest neighbors classifier locally. The full project uses React Flow and FastAPI to execute a graph of 35+ blocks with scikit-learn support.</p>
 <small>Data from <a href="https://doi.org/10.24432/C56C76">Fisher’s Iris, UCI</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · adapted for JavaScript</small></div>`,
  );
  const names = ["Load Iris", "Split data", "Train KNN", "Evaluate"];
  let order = [0, 1, 2, 3],
    pick = null;
  function clear() {
    $("score").textContent = "";
    $("plot").innerHTML = "";
  }
  function swap(a, b) {
    [order[a], order[b]] = [order[b], order[a]];
    pick = null;
    render();
  }
  function render() {
    clear();
    $("blocks").innerHTML = order
      .map(
        (id, i) =>
          `<button draggable="true" aria-pressed="${pick === i}" class="${pick === i ? "on" : ""}">${names[id]}</button>`,
      )
      .join(" → ");
    [...$("blocks").children].forEach((el, i) => {
      el.onclick = () => {
        if (pick === null) {
          pick = i;
          render();
        } else swap(pick, i);
        $("blocks").children[i].focus();
      };
      el.ondragstart = (e) => e.dataTransfer.setData("text/plain", String(i));
      el.ondragover = (e) => e.preventDefault();
      el.ondrop = (e) => {
        e.preventDefault();
        const a = e.dataTransfer.getData("text/plain");
        if (/^[0-3]$/.test(a)) swap(+a, i);
      };
    });
  }
  render();
  $("features").onchange = $("neighbors").onchange = clear;
  $("connect").onclick = () => {
    order = [0, 1, 2, 3];
    pick = null;
    render();
  };
  $("train").onclick = () => {
    pick = null;
    render();
    if (order.join("") !== "0123") {
      $("score").textContent =
        "Load the flowers, split the data, train, then evaluate. Try Auto-connect.";
      return;
    }
    const f = $("features").selectedIndex ? 0 : 2,
      k = +$("neighbors").value;
    const train = iris.filter((_, i) => i % 5),
      test = iris.filter((_, i) => !(i % 5));
    const colors = ["#5be4b9", "#72a7ff", "#d699ff"];
    let hits = 0;
    function point(row, r, miss) {
      return `<circle cx="${40 + ((row[f] - (f ? 0 : 4)) / (f ? 7 : 4)) * 420}" cy="${209 - ((row[f + 1] - (f ? 0 : 1.9)) / (f ? 2.6 : 2.6)) * 190}" r="${r}" fill="${colors[row[4]]}" opacity="${r === 3 ? 0.35 : 1}" stroke="${miss ? "#ff775e" : "none"}" stroke-width="3"/>`;
    }
    const dots = test
      .map((row) => {
        const distance = (x) =>
          (x[f] - row[f]) ** 2 + (x[f + 1] - row[f + 1]) ** 2;
        const votes = [0, 0, 0];
        train
          .slice()
          .sort((a, b) => distance(a) - distance(b))
          .slice(0, k)
          .forEach((x) => votes[x[4]]++);
        const correct = votes.indexOf(Math.max(...votes)) === row[4];
        hits += Number(correct);
        return point(row, 6, !correct);
      })
      .join("");
    $("score").textContent =
      hits +
      "/30 correct · " +
      ((hits / 30) * 100).toFixed(1) +
      "% test accuracy";
    $("plot").innerHTML =
      `<svg viewBox="0 0 500 250" role="img" aria-label="Length and width by actual iris species, misclassifications circled"><path d="M35 10V215H480" fill="none" stroke="#647184"/><g fill="#bfccdd" font-size="14"><text x="215" y="240">Length (cm)</text><text transform="translate(20 147) rotate(-90)">Width (cm)</text></g>${train.map((x) => point(x, 3, false)).join("")}${dots}</svg><div class="flow">${["Setosa", "Versicolor", "Virginica"].map((s, i) => `<small style="color:${colors[i]}">● ${s}</small>`).join("")}</div><small>Faint points = training · Solid = test · Red ring = incorrect prediction</small>`;
  };
}
if (!key) home();
else if (key === "experience" || key === "resume") experience(key === "resume");
else {
  const [, name, repo, , stack] = projects.find((p) => p[0] === key);
  main.innerHTML = `<div class="intro"><a class="back" href="../#projects">← All projects</a><div class="row"><h1>${name}<em>.</em></h1><a class="btn" href="${gh + repo}">Source on GitHub ↗︎</a></div><div class="tag">${stack}</div></div>`;
  ({ forge, helix, pandasblocks: pandas })[key]();
}
