/*
 * Renders the showcase from window.SITE (content.js): the transit map,
 * the station card, the line strips, the agent loop, the atlas, the
 * command list and the start steps. No build step, no dependencies.
 */
(function () {
  "use strict";

  const SITE = window.SITE;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Map geometry: one grid unit in SVG user units, and the corner radius
  // used where a line bends.
  const U = 64;
  const BEND = 22;
  const PAD = { top: 100, right: 170, bottom: 70, left: 100 };

  // Lines that must leave the straight path between two stops to avoid
  // running on top of another line. Keys are "line:from>to".
  const VIA = {
    "quality:pyp>prec": [[9, 4]],
  };

  // Map-only label text: long paths break onto two lines.
  const MAP_LABEL = {
    cfg: "scripts/\nconfigure_project.py",
    prec: ".pre-commit-\nconfig.yaml",
    rpc: "release-please-\nconfig.json",
    man: ".release-please-\nmanifest.json",
    wf: ".github/\nworkflows/",
    tpl: { en: "Use this\ntemplate", zh: "Use this\ntemplate" },
    prchk: { en: "Pull request\nchecks", zh: "PR 检查" },
  };

  const state = {
    lang: "en",
    station: null,
    focusLine: null,
    atlasFilter: "all",
    drawn: false,
  };

  // ---------- helpers ----------

  const $ = (sel, root = document) => root.querySelector(sel);

  function t(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[state.lang] ?? value.en ?? "";
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val == null || val === false) continue;
      if (key === "text") node.textContent = val;
      else if (key === "style") node.style.cssText = val;
      else node.setAttribute(key, val === true ? "" : val);
    }
    for (const child of [].concat(children)) {
      if (child != null) node.append(child);
    }
    return node;
  }

  function svg(tag, attrs = {}) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [key, val] of Object.entries(attrs)) {
      if (val != null) node.setAttribute(key, val);
    }
    return node;
  }

  const lineById = Object.fromEntries(SITE.lines.map((line) => [line.id, line]));

  function linesThrough(stationId) {
    return SITE.lines.filter((line) => line.stops.includes(stationId));
  }

  function stationName(id) {
    const st = SITE.stations[id];
    return st.path || t(st.name);
  }

  function lineStyle(line) {
    return `--c:${line.color};--on:${line.ink || "#fff"}`;
  }

  function copyButton(text) {
    const btn = el("button", { type: "button", class: "copy", text: t(SITE.ui.copy) });
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = t(SITE.ui.copied);
        btn.classList.add("is-done");
        setTimeout(() => {
          btn.textContent = t(SITE.ui.copy);
          btn.classList.remove("is-done");
        }, 1600);
      } catch (err) {
        // Clipboard can be blocked (insecure context); the command stays selectable.
        console.warn("Copy failed:", err);
      }
    });
    return btn;
  }

  function cmdBlock(text) {
    return el("pre", { class: "cmd" }, [el("code", { text }), copyButton(text)]);
  }

  function fateBadge(fate) {
    return el("span", { class: `fate fate-${fate}`, text: t(SITE.fates[fate]) });
  }

  // ---------- language ----------

  function initialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "en" || fromUrl === "zh") return fromUrl;
    const saved = localStorage.getItem("ppt-lang");
    if (saved === "en" || saved === "zh") return saved;
    return (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
  }

  function setLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.documentElement.dataset.lang = lang;
    try {
      localStorage.setItem("ppt-lang", lang);
    } catch (err) {
      console.warn("Could not save language:", err);
    }
    for (const btn of document.querySelectorAll("[data-set-lang]")) {
      btn.setAttribute("aria-pressed", String(btn.dataset.setLang === lang));
    }
    for (const node of document.querySelectorAll("[data-i18n]")) {
      node.textContent = t(SITE.ui[node.dataset.i18n]);
    }
    document.title =
      lang === "zh"
        ? "Python 项目模板 — 一张线路图看懂每个部分"
        : "Python Project Template — every part, on one map";
    renderAll();
  }

  // ---------- map geometry ----------

  function px(point) {
    return [PAD.left + (point[0] - bounds.minX) * U, PAD.top + (point[1] - bounds.minY) * U];
  }

  const bounds = (() => {
    const pts = Object.values(SITE.stations);
    return {
      minX: Math.min(...pts.map((p) => p.x)),
      maxX: Math.max(...pts.map((p) => p.x)),
      minY: Math.min(...pts.map((p) => p.y)),
      maxY: Math.max(...pts.map((p) => p.y)),
    };
  })();

  // Octilinear route between two grid points: straight first, then 45°.
  function route(a, b) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    if (ax === 0 || ay === 0 || Math.abs(ax - ay) < 1e-9) return [b];
    if (ax > ay) return [[a[0] + Math.sign(dx) * (ax - ay), a[1]], b];
    return [[a[0], a[1] + Math.sign(dy) * (ay - ax)], b];
  }

  function linePoints(line) {
    const stops = line.loop ? [...line.stops, line.stops[0]] : line.stops;
    const pts = [[SITE.stations[stops[0]].x, SITE.stations[stops[0]].y]];
    for (let i = 1; i < stops.length; i += 1) {
      const from = stops[i - 1];
      const to = stops[i];
      const target = [SITE.stations[to].x, SITE.stations[to].y];
      const via = VIA[`${line.id}:${from}>${to}`] || [];
      let cursor = pts[pts.length - 1];
      for (const waypoint of [...via, target]) {
        for (const p of route(cursor, waypoint)) pts.push(p);
        cursor = waypoint;
      }
    }
    return pts.map(px);
  }

  // Polyline with rounded bends.
  function pathData(points, closed) {
    const pts = closed ? points.slice(0, -1) : points;
    const n = pts.length;
    const corner = (i) => {
      const prev = pts[(i - 1 + n) % n];
      const cur = pts[i];
      const next = pts[(i + 1) % n];
      const v1 = [prev[0] - cur[0], prev[1] - cur[1]];
      const v2 = [next[0] - cur[0], next[1] - cur[1]];
      const l1 = Math.hypot(...v1);
      const l2 = Math.hypot(...v2);
      const r = Math.min(BEND, l1 / 2, l2 / 2);
      return {
        a: [cur[0] + (v1[0] / l1) * r, cur[1] + (v1[1] / l1) * r],
        b: [cur[0] + (v2[0] / l2) * r, cur[1] + (v2[1] / l2) * r],
        c: cur,
      };
    };
    const f = (p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    if (closed) {
      const corners = pts.map((_, i) => corner(i));
      let d = `M ${f(corners[0].b)}`;
      for (let i = 1; i <= n; i += 1) {
        const k = corners[i % n];
        d += ` L ${f(k.a)} Q ${f(k.c)} ${f(k.b)}`;
      }
      return `${d} Z`;
    }
    let d = `M ${f(pts[0])}`;
    for (let i = 1; i < n - 1; i += 1) {
      const k = corner(i);
      d += ` L ${f(k.a)} Q ${f(k.c)} ${f(k.b)}`;
    }
    return `${d} L ${f(pts[n - 1])}`;
  }

  // ---------- map rendering ----------

  let trains = [];
  let rafId = 0;

  function renderMap() {
    const root = $("#metro");
    root.replaceChildren();
    const width = PAD.left + PAD.right + (bounds.maxX - bounds.minX) * U;
    const height = PAD.top + PAD.bottom + (bounds.maxY - bounds.minY) * U;
    root.setAttribute("viewBox", `0 0 ${width} ${height}`);
    root.setAttribute("aria-label", state.lang === "zh" ? "仓库线路图" : "Repository transit map");

    const gLines = svg("g");
    const gTrains = svg("g");
    const gStations = svg("g");
    root.append(gLines, gTrains, gStations);

    trains = [];
    SITE.lines.forEach((line, index) => {
      const d = pathData(linePoints(line), Boolean(line.loop));
      const casing = svg("path", { d, class: "line-casing", "data-line": line.id });
      const path = svg("path", {
        d,
        class: "line-path",
        stroke: line.color,
        "data-line": line.id,
      });
      gLines.append(casing, path);
      const len = path.getTotalLength();
      path.style.setProperty("--len", len.toFixed(0));
      path.style.setProperty("--delay", `${index * 0.22}s`);

      const train = svg("rect", {
        width: 22,
        height: 10,
        x: -11,
        y: -5,
        rx: 5,
        class: "train",
        fill: line.color,
        stroke: "#fff",
        "stroke-width": 2.5,
        "data-line": line.id,
      });
      gTrains.append(train);
      trains.push({
        node: train,
        path,
        len,
        loop: Boolean(line.loop),
        speed: 46 + (index % 3) * 6,
        offset: (index * 0.37 * len) % len,
      });
    });

    const order = Object.keys(SITE.stations);
    order.forEach((id, index) => {
      const st = SITE.stations[id];
      const through = linesThrough(id);
      const [cx, cy] = px([st.x, st.y]);
      const g = svg("g", {
        class: "station",
        "data-id": id,
        tabindex: 0,
        role: "button",
        "aria-label": `${stationName(id)} — ${through.map((l) => t(l.name)).join(", ")}`,
        transform: `translate(${cx} ${cy})`,
      });
      g.style.setProperty("--delay", `${0.5 + index * 0.035}s`);
      g.append(svg("circle", { r: 19, class: "station-focus" }));
      // invisible hit area, bigger than the mark
      g.append(svg("circle", { r: 18, fill: "transparent" }));

      let mark;
      if (st.terminus) {
        mark = svg("g", { class: "station-mark" });
        mark.append(svg("circle", { r: 11, fill: "#121619" }));
        mark.append(svg("circle", { r: 4.5, fill: "#fff" }));
      } else if (through.length > 1) {
        mark = svg("circle", { r: 11.5, fill: "#fff", stroke: "#121619", "stroke-width": 4.5, class: "station-mark" });
      } else {
        mark = svg("circle", { r: 8.5, fill: "#fff", stroke: through[0].color, "stroke-width": 5, class: "station-mark" });
      }
      g.append(mark);
      g.append(labelNode(id, st));

      g.addEventListener("click", () => selectStation(id));
      g.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectStation(id);
        }
      });
      gStations.append(g);
    });

    if (!state.drawn && !REDUCED) {
      root.classList.add("is-drawing");
      const total = (SITE.lines.length * 0.22 + 1.4) * 1000;
      setTimeout(() => root.classList.remove("is-drawing"), total + 600);
    }
    state.drawn = true;
    applyFocus();
    startTrains();
  }

  function labelNode(id, st) {
    const raw = MAP_LABEL[id] ? t(MAP_LABEL[id]) : stationName(id);
    const rows = raw.split("\n");
    const dir = st.lab || "s";
    const gap = 22;
    const lh = 21;
    let x = 0;
    let anchor = "middle";
    if (dir.includes("e")) {
      x = gap;
      anchor = "start";
    } else if (dir.includes("w")) {
      x = -gap;
      anchor = "end";
    }
    // Vertical placement: north stacks upwards, south downwards, east/west centre.
    let firstY;
    if (dir.startsWith("n")) firstY = -gap - (rows.length - 1) * lh - (dir.length > 1 ? 4 : 0);
    else if (dir.startsWith("s")) firstY = gap + 12 + (dir.length > 1 ? 4 : 0);
    else firstY = 5 - ((rows.length - 1) * lh) / 2;
    const text = svg("text", {
      class: st.terminus ? "label label-terminus" : "label",
      "text-anchor": anchor,
    });
    rows.forEach((row, i) => {
      const span = svg("tspan", { x, y: firstY + i * lh });
      span.textContent = row;
      text.append(span);
    });
    return text;
  }

  function startTrains() {
    cancelAnimationFrame(rafId);
    if (REDUCED) {
      for (const tr of trains) tr.node.style.display = "none";
      return;
    }
    const t0 = performance.now();
    const tick = (now) => {
      const secs = (now - t0) / 1000;
      for (const tr of trains) {
        let dist = tr.offset + secs * tr.speed;
        let ahead = 1;
        if (tr.loop) {
          dist %= tr.len;
        } else {
          // shuttle back and forth along open lines
          const span = tr.len * 2;
          dist %= span;
          if (dist > tr.len) {
            dist = span - dist;
            ahead = -1;
          }
        }
        const p = tr.path.getPointAtLength(dist);
        const q = tr.path.getPointAtLength(Math.min(tr.len, Math.max(0, dist + ahead)));
        const angle = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
        tr.node.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  // Dim everything except the focused line, or the lines through the
  // selected station.
  function applyFocus() {
    const root = $("#metro");
    let onLines = null;
    let onStations = null;
    if (state.focusLine) {
      onLines = new Set([state.focusLine]);
      onStations = new Set(lineById[state.focusLine].stops);
    } else if (state.station) {
      onLines = new Set(linesThrough(state.station).map((l) => l.id));
      onStations = new Set();
      for (const id of onLines) lineById[id].stops.forEach((s) => onStations.add(s));
    }
    root.classList.toggle("is-focused", Boolean(onLines));
    for (const node of root.querySelectorAll("[data-line]")) {
      node.classList.toggle("is-on", Boolean(onLines && onLines.has(node.dataset.line)));
    }
    for (const node of root.querySelectorAll(".station")) {
      node.classList.toggle("is-on", Boolean(onStations && onStations.has(node.dataset.id)));
      node.classList.toggle("is-active", node.dataset.id === state.station);
    }
    for (const chip of document.querySelectorAll("#legend .chip")) {
      const pressed = chip.dataset.line ? chip.dataset.line === state.focusLine : !state.focusLine;
      chip.setAttribute("aria-pressed", String(pressed));
    }
  }

  function selectStation(id) {
    state.station = id;
    state.focusLine = null;
    applyFocus();
    renderCard(true);
  }

  // ---------- legend and card ----------

  function renderLegend() {
    const box = $("#legend");
    box.replaceChildren();
    const all = el("button", { type: "button", class: "chip", text: t(SITE.ui.showAll) });
    all.addEventListener("click", () => {
      state.focusLine = null;
      state.station = null;
      applyFocus();
      renderCard(false);
    });
    box.append(all);
    for (const line of SITE.lines) {
      const chip = el("button", { type: "button", class: "chip", "data-line": line.id, style: lineStyle(line) }, [
        el("span", { class: "chip-swatch", "aria-hidden": "true" }),
        t(line.name),
      ]);
      chip.addEventListener("click", () => {
        state.focusLine = state.focusLine === line.id ? null : line.id;
        state.station = null;
        applyFocus();
        renderCard(false);
      });
      box.append(chip);
    }
  }

  function renderCard(animate) {
    const card = $("#card");
    card.replaceChildren();
    card.classList.remove("is-enter");
    const id = state.station;
    if (!id) {
      card.className = "card is-empty";
      const focus = state.focusLine ? lineById[state.focusLine] : null;
      card.append(el("div", { class: "card-band" }, SITE.lines.map((l) => el("span", { style: lineStyle(l) }))));
      const body = el("div", { class: "card-body" });
      if (focus) {
        body.append(
          el("p", { class: "card-kicker", text: `${focus.stops.length} ${t(SITE.ui.stops)}` }),
          el("h3", { class: "is-terminus", text: t(focus.name) }),
          el("p", { text: t(focus.tagline) }),
        );
      } else {
        body.append(el("h3", { class: "is-terminus", text: t(SITE.ui.cardEmptyTitle) }), el("p", { text: t(SITE.ui.cardEmptyBody) }));
      }
      card.append(body);
      return;
    }
    const st = SITE.stations[id];
    const through = linesThrough(id);
    card.className = "card";
    card.append(el("div", { class: "card-band" }, through.map((l) => el("span", { style: lineStyle(l) }))));
    const kicker = st.terminus ? t(SITE.ui.terminus) : through.length > 1 ? t(SITE.ui.interchange) : t(through[0].name);
    const body = el("div", { class: "card-body" }, [
      el("p", { class: "card-kicker", text: kicker }),
      el("h3", { class: st.terminus ? "is-terminus" : null, text: stationName(id) }),
      el("h4", { text: t(SITE.ui.cardWhat) }),
      el("p", { text: t(st.what) }),
      el("h4", { text: t(SITE.ui.cardRun) }),
      el("div", { class: "cmd-stack" }, [].concat(st.cmd).map(cmdBlock)),
    ]);
    if (st.fate) {
      body.append(el("h4", { text: t(SITE.ui.cardFate) }), el("p", {}, fateBadge(st.fate)));
    }
    body.append(
      el("h4", { text: t(SITE.ui.cardLines) }),
      el("div", { class: "line-tags" }, through.map((l) => el("span", { class: "line-tag", style: lineStyle(l), text: t(l.name) }))),
    );
    card.append(body);
    if (animate && !REDUCED) {
      void card.offsetWidth;
      card.classList.add("is-enter");
    }
  }

  // ---------- line strips ----------

  let stripObserver = null;

  function renderStrips() {
    const box = $("#strips");
    box.replaceChildren();
    for (const line of SITE.lines) {
      const strip = el("article", {
        class: `strip${line.loop ? " is-loop" : ""}`,
        style: lineStyle(line),
        "aria-labelledby": `strip-${line.id}`,
      });
      strip.append(
        el("header", { class: "strip-head" }, [
          el("h3", { class: "strip-name", id: `strip-${line.id}`, text: t(line.name) }),
          el("p", { class: "strip-tagline", text: t(line.tagline) }),
          el("span", { class: "strip-count", text: `${line.stops.length} ${t(SITE.ui.stops)}` }),
        ]),
      );
      const list = el("ol", { class: "strip-stops", style: `--n:${line.stops.length}` });
      line.stops.forEach((id, i) => {
        const st = SITE.stations[id];
        const step = line.steps[id];
        const kind = st.terminus ? " is-terminus" : linesThrough(id).length > 1 ? " is-interchange" : "";
        const dot = el("button", {
          type: "button",
          class: `stop-dot${kind}`,
          "aria-label": `${stationName(id)}: ${t(SITE.ui.navMap)}`,
        });
        dot.addEventListener("click", () => {
          selectStation(id);
          $("#map").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
        });
        list.append(
          el("li", { class: "stop", style: `--i:${i}` }, [
            dot,
            el("span", { class: `stop-name${st.terminus ? " is-terminus" : ""}`, text: stationName(id) }),
            el("span", { class: "stop-note", text: t(step) }),
            el("code", { class: "stop-cmd", text: step.cmd }),
          ]),
        );
      });
      strip.append(list);
      box.append(strip);
    }
    observeStrips();
  }

  function observeStrips() {
    const strips = document.querySelectorAll(".strip");
    if (REDUCED || !("IntersectionObserver" in window)) {
      strips.forEach((s) => s.classList.add("is-visible"));
      return;
    }
    stripObserver?.disconnect();
    stripObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            stripObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.35 },
    );
    strips.forEach((s) => stripObserver.observe(s));
  }

  // ---------- agent loop ----------

  let cycleTimer = 0;

  function renderLoop() {
    const box = $("#layers");
    box.replaceChildren();
    for (const layer of SITE.layers) {
      const dl = el("dl");
      for (const item of layer.items) {
        dl.append(el("dt", { text: item.path }), el("dd", { text: item[state.lang] ?? item.en }));
      }
      box.append(
        el("article", { class: "layer" }, [
          el("div", {}, [el("h3", { text: t(layer.title) }), el("p", { text: t(layer.body) })]),
          dl,
        ]),
      );
    }

    // The cycle: a circle line with four stops, top → right → bottom → left.
    const root = $("#cycle");
    root.replaceChildren();
    const c = 180;
    const r = 112;
    root.append(svg("circle", { cx: c, cy: c, r, fill: "none", stroke: "#7445b0", "stroke-width": 9 }));
    const pos = [
      [c, c - r, "middle", 0, -26],
      [c + r, c, "start", 22, 6],
      [c, c + r, "middle", 0, 38],
      [c - r, c, "end", -22, 6],
    ];
    SITE.cycle.forEach((step, i) => {
      const [x, y, anchor, lx, ly] = pos[i];
      const g = svg("g", { "data-step": i });
      g.append(svg("circle", { cx: x, cy: y, r: 11, fill: "#fff", stroke: "#121619", "stroke-width": 4.5, class: "cycle-stop" }));
      const label = svg("text", { x: x + lx, y: y + ly, "text-anchor": anchor, class: "cycle-label" });
      label.textContent = step[state.lang] ?? step.en;
      g.append(label);
      root.append(g);
    });
    if (!REDUCED) {
      const train = svg("g", { class: "cycle-train" });
      train.append(svg("rect", { x: c - 11, y: c - r - 5, width: 22, height: 10, rx: 5, fill: "#7445b0", stroke: "#fff", "stroke-width": 2.5 }));
      root.append(train);
    }
    root.setAttribute("aria-label", SITE.cycle.map((s) => s[state.lang] ?? s.en).join(" → "));

    const list = $("#cycle-list");
    list.replaceChildren();
    SITE.cycle.forEach((step) => {
      list.append(el("li", {}, [el("span", {}, [el("b", { text: step[state.lang] ?? step.en }), t(step.note)])]));
    });

    clearInterval(cycleTimer);
    if (!REDUCED) {
      // The orbit takes 16 s; each quarter the train reaches the next stop.
      const start = performance.now();
      const mark = () => {
        const idx = Math.floor(((performance.now() - start) % 16000) / 4000);
        root.querySelectorAll("[data-step]").forEach((g) => g.classList.toggle("is-now", Number(g.dataset.step) === idx));
        list.querySelectorAll("li").forEach((li, i) => li.classList.toggle("is-now", i === idx));
      };
      mark();
      cycleTimer = setInterval(mark, 250);
    }
  }

  // ---------- atlas ----------

  const CHANGED = new Set(["renamed", "reset", "rewritten", "cleared", "removed", "fill", "check"]);

  function renderAtlas() {
    const filters = $("#atlas-filters");
    filters.replaceChildren();
    const options = [
      { key: "all", label: t(SITE.ui.filterAll) },
      { key: "changed", label: t(SITE.ui.filterChanges) },
      ...SITE.lines.map((l) => ({ key: l.id, label: t(l.name), line: l })),
    ];
    for (const opt of options) {
      const chip = el(
        "button",
        { type: "button", class: "chip", "aria-pressed": String(state.atlasFilter === opt.key), style: opt.line ? lineStyle(opt.line) : null },
        [opt.line ? el("span", { class: "chip-swatch", "aria-hidden": "true" }) : null, opt.label],
      );
      chip.addEventListener("click", () => {
        state.atlasFilter = opt.key;
        renderAtlas();
      });
      filters.append(chip);
    }

    const box = $("#atlas-list");
    box.replaceChildren();
    for (const group of SITE.atlas) {
      const section = el("section", { class: "atlas-group" }, el("h3", { text: t(group.group) }));
      let shown = 0;
      for (const entry of group.entries) {
        const match =
          state.atlasFilter === "all" ||
          (state.atlasFilter === "changed" && CHANGED.has(entry.fate)) ||
          entry.lines.includes(state.atlasFilter);
        if (match) shown += 1;
        section.append(
          el("div", { class: `atlas-entry${entry.fate === "removed" ? " is-removed" : ""}`, hidden: !match }, [
            el("div", { class: "atlas-path" }, [
              el("span", { text: entry.path }),
              el(
                "span",
                { class: "atlas-dots", "aria-hidden": "true" },
                entry.lines.map((id) => el("i", { style: lineStyle(lineById[id]) })),
              ),
            ]),
            fateBadge(entry.fate),
            el("p", { class: "atlas-desc", text: entry[state.lang] ?? entry.en }),
          ]),
        );
      }
      section.hidden = shown === 0;
      box.append(section);
    }
  }

  // ---------- commands and start ----------

  function renderCommands() {
    const box = $("#commands");
    box.replaceChildren();
    for (const item of SITE.commands) {
      box.append(el("div", {}, [el("dt", { text: item[state.lang] ?? item.en }), el("dd", {}, cmdBlock(item.cmd))]));
    }
  }

  function renderStart() {
    const box = $("#start-steps");
    box.replaceChildren();
    for (const step of SITE.start) {
      box.append(
        el("li", {}, el("div", {}, [el("h3", { text: t(step.title) }), el("p", { text: t(step.body) }), cmdBlock(step.cmd)])),
      );
    }
  }

  function renderAll() {
    renderLegend();
    renderMap();
    renderCard(false);
    renderStrips();
    renderLoop();
    renderAtlas();
    renderCommands();
    renderStart();
  }

  // ---------- boot ----------

  function boot() {
    for (const btn of document.querySelectorAll("[data-set-lang]")) {
      btn.addEventListener("click", () => setLang(btn.dataset.setLang));
    }
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && (state.station || state.focusLine)) {
        state.station = null;
        state.focusLine = null;
        applyFocus();
        renderCard(false);
      }
    });
    // ?station=<id> opens the map on that stop, for links from elsewhere.
    const linked = new URLSearchParams(location.search).get("station");
    if (linked && SITE.stations[linked]) state.station = linked;
    setLang(initialLang());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
