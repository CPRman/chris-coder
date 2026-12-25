(function () {
  document.documentElement.classList.add("js");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const explorer = document.querySelector("[data-explorer]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const THEME_KEY = "chris-coder-theme";

  const memoryCopy = {
    histories: { id: "MH-01", title: "Project histories", body: "Memory Center retains the history of a project so later work can recall what already happened, rather than reconstructing the past from a blank prompt." },
    architecture: { id: "MH-02", title: "Architectural decisions", body: "Architectural decisions stay available as durable memory, so later changes can respect the structure that was already chosen." },
    preferences: { id: "MH-03", title: "User preferences", body: "User preferences are part of persistent codebase memory, keeping the workspace aligned with how the owner actually works." },
    standards: { id: "MH-04", title: "Coding standards", body: "Coding standards are remembered with the project, so generated and edited work can stay consistent with established practice." },
    rejected: { id: "MH-05", title: "Rejected approaches", body: "Rejected approaches remain on record. Memory Center exists in part so discarded paths are not treated as fresh ideas later." },
    naming: { id: "MH-06", title: "Naming conventions", body: "Naming conventions are stored with the codebase memory, helping later edits follow the names the project already uses." },
    requirements: { id: "MH-07", title: "Established requirements", body: "Established requirements remain in force. Chris Coder was built because assistants too often forget requirements that were already settled." },
    confirmed: { id: "MH-08", title: "Owner-confirmed memories", body: "Owner-confirmed memories are retained deliberately, with recall and memory health monitoring as part of Memory Center." }
  };

  const helixCopy = {
    core: { kicker: "HELIX DNA", title: "Internal intelligence engine", body: "HELIX DNA began as the project’s early codename. Inside Chris Coder it is the engine for live dependency mapping, file impact analysis, dependency graphs, project briefs, drive scanning, and project discovery." },
    mapping: { kicker: "Live dependency mapping", title: "See how the project is connected", body: "HELIX provides live dependency mapping so the workspace can track relationships across the codebase as work continues." },
    impact: { kicker: "File impact analysis", title: "Understand what a change touches", body: "File impact analysis is part of HELIX DNA, used to inspect how a file sits inside the wider project." },
    graphs: { kicker: "Dependency graphs", title: "Project structure as a graph", body: "HELIX includes dependency graphs as a way to inspect project intelligence visually, not only as a file list." },
    briefs: { kicker: "Project briefs", title: "A concise read of the project", body: "Project briefs are part of HELIX DNA, giving the workspace a structured summary of the project under work." },
    scan: { kicker: "Drive scanning", title: "Find what is on disk", body: "Drive scanning is a HELIX capability for locating projects and related material on the machine." },
    discover: { kicker: "Project discovery", title: "Identify projects to open", body: "Project discovery works with drive scanning so Chris Coder can find and recognize projects rather than requiring every path to be typed by hand." }
  };

  const workflowCopy = {
    "council-x": { kicker: "Council X", title: "Multi-model orchestration", body: "Council X is one of the named multi-model orchestration workflows in Chris Coder, used alongside independent local models served by Ollama." },
    relay: { kicker: "Council Relay", title: "Handoff across models", body: "Council Relay is part of the multi-model orchestration set, sitting with Council X, Model Lab, Mission Control, Proof Lab, Engineering Twin, and Project Time Machine." },
    lab: { kicker: "Model Lab", title: "Local model comparison", body: "Model Lab compares the two 0.2.134 local models with fixed coding questions and measured speed, and keeps a local history of those measurements." },
    mission: { kicker: "Mission Control", title: "Orchestrated sessions", body: "Mission Control is one of the named orchestration workflows in Chris Coder’s local-first, multi-model AI surface." },
    proof: { kicker: "Proof Lab", title: "Verification workflow", body: "Proof Lab is listed with the multi-model orchestration workflows that sit beside local Ollama models." },
    twin: { kicker: "Engineering Twin", title: "Project counterpart", body: "Engineering Twin is part of the same multi-model workflow family as Council X, Council Relay, Model Lab, Mission Control, Proof Lab, and Project Time Machine." },
    time: { kicker: "Project Time Machine", title: "Project-state workflow", body: "Project Time Machine searches scoped project history and can stage a selected verified checkpoint." },
    quantum: { kicker: "Quantum", title: "Two local AI drafts", body: "Quantum compares two local AI drafts with isolated Python tests." },
    ghost: { kicker: "Ghost", title: "Draft comparison queue", body: "Ghost compares two local drafts and reruns the winner three times. Queue Ghost, Ghost preflight, and Ghost queue pin, preview, and resume those experiments." },
    overdrive: { kicker: "Overdrive", title: "Local model benchmark", body: "Overdrive benchmarks the selected private model with synthetic requests. No project files or saved notes are sent." }
  };

  const telemetryCopy = {
    tokens: "The token meter reports last-call input and output, tokens per second, and a session total across local model calls. This showcase lists the channel; it does not display machine readings.",
    cpu: "CPU usage is sampled from system times and shown on the live meters with RAM, GPU, and disk readings.",
    memory: "RAM load is sampled as a percentage and shown with CPU and GPU/VRAM on the live meters.",
    storage: "Disk telemetry reports local free space and read/write rates for the workspace drive.",
    gpu: "When a local GPU query tool is available, Chris Coder reports GPU utilization and VRAM used versus total.",
    model: "Local model status shows whether the selected private model is connected, found, or offline, with Connect and AI diagnostics for recovery."
  };

  const lessonNames = {
    laser: "Laser Halo",
    geode: "Geode Bloom",
    drone: "Drone Spiral",
    signal: "Signal Loom",
    orbit: "Orbit Gear",
    galaxy: "Galaxy Forge",
    neon: "Neon Drift"
  };

  function setNavOpen(open) {
    if (!navToggle || !nav) return;
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      setNavOpen(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setNavOpen(false); });
    });
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") || "ocean";
  }

  function setTheme(theme) {
    if (theme !== "ocean" && theme !== "graphite" && theme !== "violet") theme = "ocean";
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      const active = btn.getAttribute("data-theme-set") === theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "graphite" ? "#121417" : theme === "violet" ? "#12081f" : "#070d18");
    }
  }

  setTheme(currentTheme());
  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(btn.getAttribute("data-theme-set"));
    });
  });

  function activateTab(tab) {
    if (!explorer || !tab) return;
    const tabs = Array.from(explorer.querySelectorAll('[role="tab"]'));
    const panels = Array.from(explorer.querySelectorAll('[role="tabpanel"]'));
    tabs.forEach(function (item) {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      const match = panel.id === tab.getAttribute("aria-controls");
      panel.classList.toggle("is-active", match);
      panel.hidden = !match;
    });
  }

  if (explorer) {
    const tabs = Array.from(explorer.querySelectorAll('[role="tab"]'));
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () { activateTab(tab); });
    });
    explorer.querySelector(".explorer-tabs").addEventListener("keydown", function (event) {
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      let next = current;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (current + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (current - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === current) return;
      event.preventDefault();
      tabs[next].focus();
      activateTab(tabs[next]);
    });
  }

  const memoryDetail = document.querySelector("#memory-detail");
  document.querySelectorAll("[data-memory]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-memory]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      const copy = memoryCopy[button.getAttribute("data-memory")];
      if (!copy || !memoryDetail) return;
      memoryDetail.innerHTML =
        '<p class="mono memory-detail-id">' + copy.id + "</p>" +
        "<h4>" + copy.title + "</h4>" +
        "<p>" + copy.body + "</p>" +
        '<dl class="memory-facts"><div><dt>Recall</dt><dd>Available</dd></div><div><dt>Health</dt><dd>Monitored</dd></div><div><dt>Scope</dt><dd>Codebase memory</dd></div></dl>';
    });
  });

  const helixDetail = document.querySelector("#helix-detail");
  const helixEdges = [
    ["MainWindow.xaml.cs", "HelixEngine.cs"],
    ["MainWindow.xaml.cs", "MemoryCenter.cs"],
    ["HelixEngine.cs", "MemoryCenter.cs"],
    ["HelixEngine.cs", "OllamaBridge.cs"],
    ["CouncilRelay.cs", "OllamaBridge.cs"],
    ["TestRunner.cs", "HelixEngine.cs"],
    ["TestRunner.cs", "MemoryCenter.cs"]
  ];
  function activateHelix(node) {
    const file = node.getAttribute("data-helix");
    const upstream = helixEdges.filter(function (edge) { return edge[0] === file; }).map(function (edge) { return edge[1]; });
    const downstream = helixEdges.filter(function (edge) { return edge[1] === file; }).map(function (edge) { return edge[0]; });
    document.querySelectorAll("[data-helix]").forEach(function (item) {
      const name = item.getAttribute("data-helix");
      item.classList.toggle("is-active", item === node);
      item.classList.toggle("is-up", upstream.indexOf(name) !== -1);
      item.classList.toggle("is-down", downstream.indexOf(name) !== -1);
    });
    document.querySelectorAll("[data-edge]").forEach(function (path) {
      const edge = path.getAttribute("data-edge").split(">");
      path.classList.toggle("is-up", edge[0] === file);
      path.classList.toggle("is-down", edge[1] === file);
    });
    if (!helixDetail) return;
    helixDetail.innerHTML =
      '<p class="mono">' + file + "</p><h4>Blast radius</h4>" +
      "<p>HELIX DNA maps live dependencies and file impact. This showcase graph uses illustrative workspace files for the documented subsystems.</p>" +
      '<ul class="chip-row"><li>Upstream: ' + (upstream.join(", ") || "none") + "</li><li>Downstream impact: " + (downstream.join(", ") || "none") + "</li></ul>";
  }
  document.querySelectorAll("[data-helix]").forEach(function (node) {
    node.addEventListener("click", function () { activateHelix(node); });
    node.addEventListener("mouseenter", function () { activateHelix(node); });
    node.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateHelix(node);
      }
    });
  });
  const defaultHelix = document.querySelector('[data-helix="HelixEngine.cs"]');
  if (defaultHelix) activateHelix(defaultHelix);

  const councilDetail = document.querySelector("#council-detail");
  document.querySelectorAll("[data-workflow]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-workflow]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      const copy = workflowCopy[button.getAttribute("data-workflow")];
      if (!copy || !councilDetail) return;
      councilDetail.innerHTML = '<p class="mono">' + copy.kicker + "</p><h4>" + copy.title + "</h4><p>" + copy.body + "</p>";
    });
  });

  const telemetryDetail = document.querySelector("#telemetry-detail");
  document.querySelectorAll("[data-telemetry]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-telemetry]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      const key = button.getAttribute("data-telemetry");
      const label = button.querySelector("strong");
      const channel = button.querySelector(".mono");
      if (!telemetryDetail || !telemetryCopy[key] || !label || !channel) return;
      telemetryDetail.innerHTML = '<p class="mono">' + channel.textContent + " · " + label.textContent + "</p><p>" + telemetryCopy[key] + "</p>";
    });
  });

  document.querySelectorAll("[data-ide-pane]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      const pane = tab.getAttribute("data-ide-pane");
      document.querySelectorAll("[data-ide-pane]").forEach(function (item) {
        item.classList.toggle("is-active", item === tab);
      });
      document.querySelectorAll("[data-ide-view]").forEach(function (view) {
        const match = view.getAttribute("data-ide-view") === pane;
        view.classList.toggle("is-active", match);
        view.hidden = !match;
      });
    });
  });

  const memoryPills = ["MH-07 · Established requirements recalled", "MH-04 · Coding standards recalled", "MH-05 · Rejected approaches recalled"];
  let memoryPillIndex = 0;
  const heroPill = document.querySelector("#hero-memory-pill");
  if (heroPill) {
    heroPill.addEventListener("click", function () {
      memoryPillIndex = (memoryPillIndex + 1) % memoryPills.length;
      heroPill.innerHTML = '<span class="mono">' + memoryPills[memoryPillIndex].split(" · ")[0] + "</span> " + memoryPills[memoryPillIndex].split(" · ")[1];
    });
  }

  const scenarios = {
    python: {
      recall: { title: "Keep the public name load_playlist", copy: "Memory Center recalls the owner-confirmed naming convention before a Python rename proceeds.", code: "def load_playlist(path):\n    return read_tracks(path)", tone: "" },
      conflict: { title: "Conflicting suggestion flagged", copy: "A rename to fetchTracks would break the established public name.", code: "def fetchTracks(path):\n    return read_tracks(path)", tone: "is-conflict" },
      safe: { title: "Rule-safe change applied", copy: "The internal helper can change. The owner-confirmed public name stays load_playlist.", code: "def load_playlist(path):\n    return read_playlist_tracks(path)", tone: "is-safe" }
    },
    xaml: {
      recall: { title: "Keep the StatusMessage binding", copy: "Memory Center recalls the established XAML binding used by the C# workspace.", code: "<TextBlock Text=\"{Binding StatusMessage}\" />", tone: "" },
      conflict: { title: "Conflicting suggestion flagged", copy: "Binding to Status would abandon the owner-confirmed StatusMessage contract.", code: "<TextBlock Text=\"{Binding Status}\" />", tone: "is-conflict" },
      safe: { title: "Rule-safe change applied", copy: "The view can be restyled while the StatusMessage binding stays in force.", code: "<TextBlock Style=\"{StaticResource StatusText}\" Text=\"{Binding StatusMessage}\" />", tone: "is-safe" }
    },
    architecture: {
      recall: { title: "Keep model calls behind OllamaBridge", copy: "Memory Center recalls the architectural rule that local models run independently via Ollama.", code: "ollamaBridge.Generate(prompt);", tone: "" },
      conflict: { title: "Conflicting suggestion flagged", copy: "Calling a model host directly from the window would bypass the established bridge.", code: "MainWindow.CallModelHost(prompt);", tone: "is-conflict" },
      safe: { title: "Rule-safe change applied", copy: "The request still goes through OllamaBridge, so the architectural rule remains in force.", code: "ollamaBridge.Generate(prompt, options);", tone: "is-safe" }
    }
  };
  let currentScenario = "python";
  let currentStep = "recall";
  let playTimer = null;
  function renderSim() {
    const step = scenarios[currentScenario][currentStep];
    const title = document.querySelector("#sim-title");
    const copy = document.querySelector("#sim-copy");
    const code = document.querySelector("#sim-code");
    if (!title || !copy || !code) return;
    title.textContent = step.title;
    copy.textContent = step.copy;
    code.innerHTML = "<code>" + step.code.replace(/</g, "&lt;") + "</code>";
    code.classList.toggle("is-conflict", step.tone === "is-conflict");
    code.classList.toggle("is-safe", step.tone === "is-safe");
    document.querySelectorAll("[data-rail]").forEach(function (node) {
      const key = node.getAttribute("data-rail");
      node.classList.toggle("is-on", key === currentStep && currentStep !== "conflict");
      node.classList.toggle("is-conflict", key === "conflict" && currentStep === "conflict");
    });
    document.querySelectorAll("[data-scenario]").forEach(function (btn) {
      const active = btn.getAttribute("data-scenario") === currentScenario;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-sim-step]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-sim-step") === currentStep);
    });
  }
  function stopPlay() {
    if (playTimer) {
      window.clearInterval(playTimer);
      playTimer = null;
    }
  }
  document.querySelectorAll("[data-scenario]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      stopPlay();
      currentScenario = btn.getAttribute("data-scenario");
      currentStep = "recall";
      renderSim();
    });
  });
  document.querySelectorAll("[data-sim-step]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      stopPlay();
      currentStep = btn.getAttribute("data-sim-step");
      renderSim();
    });
  });
  const playBtn = document.querySelector("#sim-play");
  if (playBtn) {
    playBtn.addEventListener("click", function () {
      const order = ["recall", "conflict", "safe"];
      let i = 0;
      currentStep = order[0];
      renderSim();
      if (playTimer) window.clearInterval(playTimer);
      playTimer = window.setInterval(function () {
        i += 1;
        if (i >= order.length) {
          window.clearInterval(playTimer);
          playTimer = null;
          return;
        }
        currentStep = order[i];
        renderSim();
      }, reduceMotion ? 10 : 900);
    });
  }
  renderSim();

  const splitPreview = document.querySelector("[data-split-preview]");
  function setSplit(split) {
    if (!splitPreview) return;
    splitPreview.classList.toggle("is-split", split);
    const paneB = splitPreview.querySelector(".split-pane-b");
    if (paneB) paneB.hidden = !split;
  }
  function toggleSplit() {
    const split = !(splitPreview && splitPreview.classList.contains("is-split"));
    setSplit(split);
    showToast(split ? "Split editor preview on" : "Split editor preview off");
  }
  const splitToggle = document.querySelector("[data-split-toggle]");
  if (splitToggle) splitToggle.addEventListener("click", toggleSplit);

  const relay = document.querySelector("[data-relay]");
  if (relay) {
    const nodes = Array.from(relay.querySelectorAll("span"));
    let relayIndex = 0;
    function tickRelay() {
      nodes.forEach(function (node, i) { node.classList.toggle("is-live", i === relayIndex); });
      relayIndex = (relayIndex + 1) % nodes.length;
    }
    tickRelay();
    if (!reduceMotion) window.setInterval(tickRelay, 900);
  }

  document.querySelectorAll(".spotlight").forEach(function (card) {
    card.addEventListener("pointermove", function (event) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
      card.style.setProperty("--my", (event.clientY - rect.top) + "px");
    });
  });

  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
    window.setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }, 1200);
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  const progress = document.querySelector("#read-progress");
  function updateProgress() {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = value + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  const mesh = document.querySelector("#helix-mesh");
  if (mesh && mesh.getContext) {
    const ctx = mesh.getContext("2d");
    const pointer = { x: 0.5, y: 0.4 };
    let nodes = [];
    function resizeMesh() {
      mesh.width = window.innerWidth;
      mesh.height = window.innerHeight;
      const count = Math.max(28, Math.floor((mesh.width * mesh.height) / 38000));
      nodes = Array.from({ length: count }, function (_, i) {
        return {
          x: Math.random() * mesh.width,
          y: Math.random() * mesh.height,
          r: i % 7 === 0 ? 2.2 : 1.4,
          red: i % 7 === 0
        };
      });
    }
    function drawMesh() {
      const styles = getComputedStyle(document.documentElement);
      const cyan = styles.getPropertyValue("--mesh-cyan").trim() || "110, 212, 240";
      const red = styles.getPropertyValue("--mesh-red").trim() || "239, 93, 112";
      ctx.clearRect(0, 0, mesh.width, mesh.height);
      const scroll = window.scrollY * 0.04;
      nodes.forEach(function (node, i) {
        const dx = (pointer.x * mesh.width - node.x) * 0.012;
        const dy = (pointer.y * mesh.height - node.y) * 0.012;
        const x = node.x + dx;
        const y = node.y + dy + Math.sin((scroll + i) * 0.2) * 4;
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + (node.red ? red : cyan) + ", 0.55)";
        ctx.arc(x, y, node.r, 0, Math.PI * 2);
        ctx.fill();
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const dist = Math.hypot(node.x - other.x, node.y - other.y);
          if (dist < 140) {
            ctx.strokeStyle = "rgba(" + cyan + "," + (0.12 * (1 - dist / 140)) + ")";
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }
      });
      if (!reduceMotion) requestAnimationFrame(drawMesh);
    }
    resizeMesh();
    drawMesh();
    window.addEventListener("resize", resizeMesh);
    window.addEventListener("pointermove", function (event) {
      pointer.x = event.clientX / window.innerWidth;
      pointer.y = event.clientY / window.innerHeight;
    }, { passive: true });
  }

  const lessonCanvas = document.querySelector("#lesson-canvas");
  const lessonLabel = document.querySelector("#lesson-label");
  let lesson = "laser";
  let lessonTime = 0;
  function themeColors() {
    const styles = getComputedStyle(document.documentElement);
    return {
      cyan: styles.getPropertyValue("--cyan").trim() || "#6ed4f0",
      red: styles.getPropertyValue("--red").trim() || "#ef5d70",
      bg: styles.getPropertyValue("--navy-950").trim() || "#050910"
    };
  }
  function drawLesson() {
    if (!lessonCanvas) return;
    const ctx = lessonCanvas.getContext("2d");
    const w = lessonCanvas.width;
    const h = lessonCanvas.height;
    const colors = themeColors();
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, w, h);
    const t = lessonTime;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    if (lesson === "laser") {
      ctx.strokeStyle = colors.cyan;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 70 + Math.sin(t) * 6, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = colors.red;
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (lesson === "geode") {
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8 + t * 0.2;
        ctx.strokeStyle = i % 2 ? colors.red : colors.cyan;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (40 + i * 8), Math.sin(a) * (40 + i * 8));
        ctx.stroke();
      }
    } else if (lesson === "drone") {
      ctx.strokeStyle = colors.cyan;
      ctx.beginPath();
      for (let i = 0; i < 80; i++) {
        const a = i * 0.25 + t;
        const r = i * 1.1;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r * 0.55;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (lesson === "signal") {
      ctx.strokeStyle = colors.cyan;
      ctx.beginPath();
      for (let x = -180; x <= 180; x++) {
        const y = Math.sin(x * 0.05 + t) * 28 + Math.sin(x * 0.02 - t) * 16;
        if (x === -180) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.strokeStyle = colors.red;
      ctx.beginPath();
      for (let x = -180; x <= 180; x++) {
        const y = Math.cos(x * 0.04 + t * 0.8) * 22;
        if (x === -180) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else if (lesson === "orbit") {
      ctx.strokeStyle = colors.cyan;
      ctx.beginPath();
      ctx.arc(0, 0, 54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = colors.red;
      ctx.beginPath();
      ctx.arc(Math.cos(t) * 54, Math.sin(t) * 54, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = colors.cyan;
      ctx.beginPath();
      ctx.arc(Math.cos(-t * 1.4) * 28, Math.sin(-t * 1.4) * 28, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (lesson === "galaxy") {
      for (let i = 0; i < 70; i++) {
        const a = i * 0.4 + t * 0.3;
        const r = 8 + i * 1.3;
        ctx.fillStyle = i % 5 === 0 ? colors.red : colors.cyan;
        ctx.fillRect(Math.cos(a) * r, Math.sin(a) * r * 0.6, 2, 2);
      }
    } else if (lesson === "neon") {
      for (let i = 0; i < 6; i++) {
        ctx.strokeStyle = i % 2 ? colors.red : colors.cyan;
        ctx.beginPath();
        ctx.moveTo(-200, Math.sin(t + i) * 20 + i * 16 - 40);
        ctx.bezierCurveTo(-60, Math.cos(t + i) * 40, 60, Math.sin(t * 0.8 + i) * 40, 200, Math.cos(t + i) * 18);
        ctx.stroke();
      }
    }
    ctx.restore();
    if (!reduceMotion) {
      lessonTime += 0.03;
      requestAnimationFrame(drawLesson);
    }
  }
  document.querySelectorAll("[data-lesson]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      lesson = chip.getAttribute("data-lesson");
      document.querySelectorAll("[data-lesson]").forEach(function (item) {
        item.classList.toggle("is-active", item === chip);
      });
      if (lessonLabel) lessonLabel.textContent = lessonNames[lesson] || lesson;
      if (reduceMotion) drawLesson();
    });
  });
  if (lessonCanvas) drawLesson();

  const cmdk = document.querySelector("#cmdk");
  const cmdkInput = document.querySelector("#cmdk-input");
  const cmdkList = document.querySelector("#cmdk-list");
  const commands = [
    { label: "Jump to Purpose", run: function () { location.hash = "#purpose"; } },
    { label: "Jump to Memory Simulator", run: function () { location.hash = "#compare"; } },
    { label: "Jump to Time Machine", run: function () { location.hash = "#timemachine"; } },
    { label: "Jump to Capabilities", run: function () { location.hash = "#capabilities"; } },
    { label: "Jump to Feature Directory", run: function () { location.hash = "#features"; } },
    { label: "Jump to Keyboard Shortcuts", run: function () { location.hash = "#shortcuts"; } },
    { label: "Jump to Explorer", run: function () { location.hash = "#explorer"; } },
    { label: "Jump to Workspace", run: function () { location.hash = "#workspace"; } },
    { label: "Jump to Learning Lab", run: function () { location.hash = "#learning"; } },
    { label: "Jump to Council X Pipeline", run: function () { location.hash = "#pipeline"; } },
    { label: "Jump to Visual Builder", run: function () { location.hash = "#builder"; } },
    { label: "Jump to Architecture Stack", run: function () { location.hash = "#stack"; } },
    { label: "Jump to Auto Game", run: function () { location.hash = "#arcade"; } },
    { label: "Jump to Platform", run: function () { location.hash = "#platform"; } },
    { label: "Start Guided Tour", run: function () { startTour(); } },
    { label: "Jump to Local-First Comparison", run: function () { location.hash = "#versus"; } },
    { label: "Jump to Workstation Matcher", run: function () { location.hash = "#matcher"; } },
    { label: "Jump to Local Model Roster", run: function () { location.hash = "#models"; } },
    { label: "Jump to Flagship Closing", run: function () { location.hash = "#closing"; } },
    { label: "Explorer: Memory Center", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-memory")); } },
    { label: "Explorer: HELIX Dependency Graph", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-helix")); } },
    { label: "Explorer: Council X", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-council")); } },
    { label: "Explorer: Live Telemetry", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-telemetry")); } },
    { label: "Features: Memory & Recall", run: function () { location.hash = "#features"; featureCat = "memory"; filterFeatures(); } },
    { label: "Features: HELIX Intelligence", run: function () { location.hash = "#features"; featureCat = "helix"; filterFeatures(); } },
    { label: "Features: Multi-Model AI", run: function () { location.hash = "#features"; featureCat = "ai"; filterFeatures(); } },
    { label: "Features: Editor & Workspace", run: function () { location.hash = "#features"; featureCat = "editor"; filterFeatures(); } },
    { label: "Features: Languages & Visual Builder", run: function () { location.hash = "#features"; featureCat = "languages"; filterFeatures(); } },
    { label: "Features: Testing, Profiling & Repair", run: function () { location.hash = "#features"; featureCat = "quality"; filterFeatures(); } },
    { label: "Features: Telemetry & System", run: function () { location.hash = "#features"; featureCat = "telemetry"; filterFeatures(); } },
    { label: "Features: Learning Lab & Arcade", run: function () { location.hash = "#features"; featureCat = "learning"; filterFeatures(); } },
    { label: "Theme: Ocean", run: function () { setTheme("ocean"); } },
    { label: "Theme: Graphite", run: function () { setTheme("graphite"); } },
    { label: "Theme: Violet", run: function () { setTheme("violet"); } }
  ];
  let cmdkIndex = 0;
  let cmdkOpen = false;

  function filteredCommands() {
    const q = (cmdkInput.value || "").trim().toLowerCase();
    return commands.filter(function (cmd) { return cmd.label.toLowerCase().indexOf(q) !== -1; });
  }

  function renderCmdk() {
    const items = filteredCommands();
    if (cmdkIndex >= items.length) cmdkIndex = 0;
    cmdkList.innerHTML = items.map(function (cmd, i) {
      return '<li><button type="button" class="' + (i === cmdkIndex ? "is-active" : "") + '" data-cmdk-index="' + i + '">' + cmd.label + "</button></li>";
    }).join("");
  }

  function openCmdk() {
    cmdk.hidden = false;
    cmdkOpen = true;
    cmdkInput.value = "";
    cmdkIndex = 0;
    renderCmdk();
    cmdkInput.focus();
  }

  function closeCmdk() {
    cmdk.hidden = true;
    cmdkOpen = false;
  }

  function runCmdk(index) {
    const items = filteredCommands();
    if (!items[index]) return;
    items[index].run();
    closeCmdk();
  }

  document.querySelector("#cmdk-trigger").addEventListener("click", openCmdk);
  document.querySelector("[data-cmdk-close]").addEventListener("click", closeCmdk);
  cmdkInput.addEventListener("input", function () {
    cmdkIndex = 0;
    renderCmdk();
  });
  cmdkList.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-cmdk-index]");
    if (btn) runCmdk(Number(btn.getAttribute("data-cmdk-index")));
  });

  document.addEventListener("keydown", function (event) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (cmdkOpen) closeCmdk(); else openCmdk();
      return;
    }
    if (event.key === "Escape") {
      setNavOpen(false);
      if (cmdkOpen) closeCmdk();
      else if (tourOpen) stopTour();
      if (document.body.classList.contains("focus-mode")) setFocusMode(false);
    }
    if (tourOpen && !cmdkOpen && event.key === "ArrowRight") {
      const tag = (event.target && event.target.tagName) || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA" && event.target !== arcadeCanvasSafe()) {
        event.preventDefault();
        stepTour(1);
      }
    }
    if (tourOpen && !cmdkOpen && event.key === "ArrowLeft") {
      const tag = (event.target && event.target.tagName) || "";
      if (tag !== "INPUT" && tag !== "TEXTAREA" && event.target !== arcadeCanvasSafe()) {
        event.preventDefault();
        stepTour(-1);
      }
    }
    if (event.key === "F8") {
      event.preventDefault();
      toggleSplit();
    }
    if (event.key === "F11") {
      event.preventDefault();
      setFocusMode(!document.body.classList.contains("focus-mode"));
    }
    if (!cmdkOpen) return;
    const items = filteredCommands();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      cmdkIndex = (cmdkIndex + 1) % Math.max(items.length, 1);
      renderCmdk();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      cmdkIndex = (cmdkIndex - 1 + items.length) % Math.max(items.length, 1);
      renderCmdk();
    }
    if (event.key === "Enter") {
      event.preventDefault();
      runCmdk(cmdkIndex);
    }
  });

  const toast = document.querySelector("#toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.hidden = false;
    toast.textContent = message;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 1800);
  }

  function setFocusMode(on) {
    document.body.classList.toggle("focus-mode", on);
    document.querySelectorAll("[data-focus-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(on));
    });
    showToast(on ? "Focus mode on" : "Focus mode off");
  }
  document.querySelectorAll("[data-focus-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setFocusMode(!document.body.classList.contains("focus-mode"));
    });
  });

  const timeScrubber = document.querySelector("#time-scrubber");
  const timeReadout = document.querySelector("#time-readout");
  const timeStops = [
    { version: "v0.2.80", title: "Earlier checkpoint", copy: "Inspect an earlier project state. Memory Center keeps owner-confirmed memories available while the checkpoint is reviewed." },
    { version: "v0.2.104", title: "Recovery checkpoint", copy: "Checkpoints and recovery workflows let the workspace return to a known project state without discarding memory." },
    { version: "v0.2.120", title: "Later checkpoint", copy: "Batch history and recovery keep the inspection reversible. Persistent memory stays attached to the project." },
    { version: "v0.2.134", title: "Active Development checkpoint", copy: "The current documented version is v0.2.134. Recovery can restore project state from a checkpoint while Memory Center retains confirmed rules." }
  ];
  function renderTime(index) {
    const stop = timeStops[index] || timeStops[3];
    if (!timeReadout) return;
    timeReadout.innerHTML = '<p class="mono">' + stop.version + (stop.version === "v0.2.134" ? " · current documented version" : " · illustrative checkpoint") + "</p><h3>" + stop.title + "</h3><p>" + stop.copy + "</p>";
    if (timeScrubber) {
      timeScrubber.value = String(index);
      timeScrubber.setAttribute("aria-valuenow", String(index));
    }
    document.querySelectorAll("[data-time-stop]").forEach(function (btn) {
      btn.classList.toggle("is-active", Number(btn.getAttribute("data-time-stop")) === index);
    });
  }
  if (timeScrubber) {
    timeScrubber.addEventListener("input", function () {
      renderTime(Number(timeScrubber.value));
    });
    renderTime(Number(timeScrubber.value));
  }
  document.querySelectorAll("[data-time-stop]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderTime(Number(btn.getAttribute("data-time-stop")));
    });
  });

  const ideWindow = document.querySelector("[data-ide-window]");
  if (ideWindow && !reduceMotion && window.innerWidth >= 981) {
    ideWindow.addEventListener("pointermove", function (event) {
      const rect = ideWindow.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      ideWindow.style.transform = "perspective(900px) rotateY(" + (x * 10) + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    ideWindow.addEventListener("pointerleave", function () {
      ideWindow.style.transform = "";
    });
  }

  const featureCatalog = [
    { id: "memory-center", cat: "memory", title: "Memory Center", summary: "Search, edit, pin, forget, and back up durable local memories.", details: ["Owner-confirmed notes stay scoped to the project or owner store.", "Recall can include approved memories in later AI requests, or be turned off for the session.", "Memory health inspects the store and latest scoped backups without changing them."], keys: [] },
    { id: "recall-preview", cat: "memory", title: "Recall preview", summary: "Review which memory records match the current task or question.", details: ["Shows the memories selected for the next request before they are used.", "Works with the Recall toggle on the Memory page."], keys: [] },
    { id: "memory-health", cat: "memory", title: "Memory health", summary: "Inspect integrity, scope, restart, and live recall checks.", details: ["Test memory restart uses synthetic data across fresh backend processes without AI.", "Test live memory checks recall with synthetic data on the selected private local model."], keys: [] },
    { id: "project-brief", cat: "memory", title: "Project brief", summary: "Read or update persistent local engineering notes.", details: ["Keeps a durable brief with the project instead of relying on the current chat.", "Revisions stay attached to the local memory store."], keys: [] },
    { id: "helix-dna", cat: "helix", title: "HELIX DNA", summary: "Compare project fingerprints, Python imports, project references, and experiment history.", details: ["Live dependency mapping and dependency graphs sit in the HELIX surface.", "Ctrl+F focuses the HELIX filter when that panel is open."], keys: ["Ctrl+F"] },
    { id: "file-impact", cat: "helix", title: "File impact", summary: "Trace callers, tests, and dependencies of the open file on disk.", details: ["Shows what a saved file touches before a change lands.", "Engineering Twin reuses this map for a conservative Python test plan."], keys: [] },
    { id: "explore-pc", cat: "helix", title: "Explore PC & drive scan", summary: "Discover projects, catalog saved locations, and scan mounted local drives.", details: ["Search drive finds projects on mounted local drives.", "Catalog can export or import a portable project index.", "Explore PC looks for older projects and archives."], keys: [] },
    { id: "project-symbols", cat: "helix", title: "Python intelligence browsers", summary: "Browse API signatures, imports, uses, calls, bases, decorators, exceptions, and context managers.", details: ["Find declaration at caret with F12, uses with Shift+F12, and calls with Alt+F12.", "Task markers find TODO, FIXME, and similar comments."], keys: ["F12", "Shift+F12", "Alt+F12"] },
    { id: "council-x", cat: "ai", title: "Council X", summary: "Assemble 1–10 specialist roles using ready private models.", details: ["Council X models previews verified local model copies.", "A quick-action tool on the Tools page."], keys: [] },
    { id: "council-relay", cat: "ai", title: "Council Relay", summary: "Review exact source with a lead model and challenge its claims with the other model.", details: ["Verdicts include supported, challenged, uncertain, and additional.", "Council review can compare two private reviews of selected code or the full draft."], keys: [] },
    { id: "quantum", cat: "ai", title: "Quantum", summary: "Compare two local AI drafts with isolated Python tests.", details: ["Run history keeps the last 100 completed Ghost and Quantum runs for the project."], keys: [] },
    { id: "ghost", cat: "ai", title: "Ghost queue", summary: "Compare two local drafts, rerun the winner, and queue later experiments.", details: ["Queue Ghost pins the saved target, selected tests, and task.", "Ghost preflight previews the next ten jobs without running them.", "Ghost queue runs, resumes, and reviews persistent project experiments."], keys: [] },
    { id: "model-lab", cat: "ai", title: "Model Lab", summary: "Compare both local models with fixed coding questions and measured speed.", details: ["0.2.134 selects qwen3.5:9b-q4_K_M or gpt-oss:20b.", "Model Lab history can inspect or forget local benchmark measurements."], keys: [] },
    { id: "mission-control", cat: "ai", title: "Mission Control", summary: "Plan and hand off reviewed development missions.", details: ["Sits on the AI page with Connect, Council X, and Test model."], keys: [] },
    { id: "overdrive", cat: "ai", title: "Overdrive", summary: "Benchmark the selected private model with synthetic requests.", details: ["The confirmation notes that no files or saved notes are sent.", "Chat speed, Standard 32K, and Auto context adjust local chat sizing."], keys: [] },
    { id: "proof-lab", cat: "ai", title: "Proof Lab", summary: "Compare two local candidates, show test evidence, and repeat the winning suite before review.", details: ["Keeps the winning result in front of the owner before a draft is accepted."], keys: [] },
    { id: "engineering-twin", cat: "ai", title: "Engineering Twin", summary: "Map saved-file impact and review the conservative Python test plan.", details: ["Pairs HELIX file impact with a cautious test selection."], keys: [] },
    { id: "time-machine", cat: "ai", title: "Project Time Machine", summary: "Search scoped project history and stage a selected verified checkpoint.", details: ["History groups include Memory, Brief, Run, Repair, Save, HELIX, Batch, and Checkpoint."], keys: [] },
    { id: "inline-ai", cat: "ai", title: "Local chat & inline AI", summary: "Send a local chat or nearby draft text to the private model.", details: ["Ctrl+Enter generates a draft or sends chat.", "Ctrl+Shift+J sends nearby text to the private model.", "Include open draft can attach the current editor text."], keys: ["Ctrl+Enter", "Ctrl+Shift+J"] },
    { id: "tabs-split", cat: "editor", title: "Tabs, split, and focus", summary: "Edit in tabs, compare draft and saved file, and enter distraction-free mode.", details: ["Save tabs and Resume tabs restore locations and unchanged carets.", "Close a tab with Ctrl+W and cycle tabs with Ctrl+Tab."], keys: ["F8", "F11", "Ctrl+W", "Ctrl+Tab"] },
    { id: "smart-edit", cat: "editor", title: "Smart edit & completion", summary: "Toggle smart editing, complete identifiers, and insert snippets.", details: ["Ctrl+Space completes an identifier. Ctrl+Shift+Space inserts a snippet.", "Smart edit handles Enter, Backspace, and Tab in code files.", "Ctrl+D duplicates a selection or line. Ctrl+L selects the current line."], keys: ["Ctrl+Space", "Ctrl+Shift+Space", "Ctrl+D", "Ctrl+L"] },
    { id: "search-nav", cat: "editor", title: "Find, replace, and outline", summary: "Search the file or project, jump to a line, and open the outline.", details: ["Ctrl+F find, Ctrl+H replace, Ctrl+G go to line, F3 / Shift+F3 next or previous.", "Ctrl+Shift+F searches the project. Ctrl+P opens the outline.", "Ctrl+Shift+P opens Commands. Ctrl+Shift+E focuses Explorer."], keys: ["Ctrl+F", "Ctrl+H", "Ctrl+G", "Ctrl+P", "Ctrl+Shift+P"] },
    { id: "line-edit", cat: "editor", title: "Line editing", summary: "Comment, move, delete, or duplicate lines from the keyboard.", details: ["Ctrl+/ toggles line comments.", "Alt+Up and Alt+Down move lines.", "Ctrl+Shift+K deletes selected lines. Ctrl+Shift+D duplicates complete lines.", "Ctrl+0 resets editor zoom. Ctrl+wheel also zooms."], keys: ["Ctrl+/", "Alt+Up", "Ctrl+Shift+K", "Ctrl+0"] },
    { id: "git-workspace", cat: "editor", title: "Git workspace & review commit", summary: "Inspect branch, index, conflicts, and HEAD reflog, then review a commit.", details: ["Git workspace inspection does not run Git.", "Review commit uses the task text as the message for the saved tracked file.", "Review selected commit accepts Ctrl+click on up to 8 saved tracked files."], keys: [] },
    { id: "themes-chrome", cat: "editor", title: "Native WPF chrome", summary: "Theme.xaml owns the dark navy controls, cyan focus, and Chris Coder mark.", details: ["Buttons, tabs, lists, scrollbars, and inputs use the application-local palette.", "Visual Builder separately offers Ocean, Graphite, and Violet starter themes."], keys: [] },
    { id: "python-dev", cat: "languages", title: "Python development & rename", summary: "Create Python projects, rename identifiers, and run offline Python checks.", details: ["New projects start from a greet template plus unit tests.", "Rename Python reviews exact identifier changes in saved files.", "Offline Python checks cover syntax and advisory findings."], keys: [] },
    { id: "csharp-dev", cat: "languages", title: "C# development & compile", summary: "Create C# projects and compile the draft as a library.", details: ["The C# template targets net8.0.", "Compile C# compiles the current draft as a library."], keys: [] },
    { id: "python-package", cat: "languages", title: "Python packaging", summary: "Review and build a Python application archive from selected modules.", details: ["Package Python lives with History & packaging tools."], keys: [] },
    { id: "xaml-sketch", cat: "languages", title: "XAML sketch", summary: "Inspect a structural preview and insert staged XAML snippets.", details: ["Project report also includes XAML checks."], keys: [] },
    { id: "visual-builder", cat: "languages", title: "Visual Builder", summary: "Design a native WPF or offline website starter.", details: ["Choose a name, target, theme, layout, and controls before review.", "Themes are Ocean, Graphite, and Violet."], keys: [] },
    { id: "creation-station", cat: "languages", title: "Creation Station", summary: "Explore interactive Python designs offline.", details: ["Lessons: Laser Halo, Geode Bloom, Drone Spiral, Signal Loom, Orbit Gear, Galaxy Forge.", "Each lesson uses a SETTING integer from 2 to 12 and a text sketch."], keys: [] },
    { id: "check-draft", cat: "quality", title: "Check draft & live checks", summary: "Run offline draft diagnostics, including after typing stops.", details: ["F7 checks the draft against the saved file.", "Live checks can be turned on for local diagnostics after typing stops."], keys: ["F7"] },
    { id: "tests", cat: "quality", title: "Tests, history, and failures", summary: "Plan isolated tests, run selected copies, and inspect history.", details: ["Generate tests reviews a Python regression scaffold.", "Test Python previews exact inputs and runs isolated tests.", "Test failures jump to validated runner-reported source locations.", "Test history compares input hashes and can reselect source files."], keys: [] },
    { id: "profile-trace", cat: "quality", title: "Profile / trace", summary: "Profile selected tests and record source line visits.", details: ["Uses the existing isolated runner and records execution tracing evidence."], keys: [] },
    { id: "repair", cat: "quality", title: "Repair workflows", summary: "Repair from diagnostics, auto-repair, and review repair history.", details: ["Auto repair runs isolated tests, tries up to three repairs, and independently confirms a passing draft.", "Repair history includes interrupted runs."], keys: [] },
    { id: "recovery-batch", cat: "quality", title: "Recovery, checkpoints, batches", summary: "Recover unsaved drafts, keep checkpoints, and reverse verified batches.", details: ["Draft batch selects 2–8 files with Ctrl+click. Apply batch confirms the reviewed set.", "Batch history reviews verified transactions and stages reversals.", "Recover drafts previews previous-session unsaved drafts."], keys: [] },
    { id: "project-health", cat: "quality", title: "Project health & config checks", summary: "Scan saved Python, C#, and configuration files offline.", details: ["Config checks cover JSON, TOML, and XML structure.", "Scan disk checks project syntax. Check Linux runs built-in isolation checks."], keys: [] },
    { id: "token-meter", cat: "telemetry", title: "Token meter", summary: "Show last-call tokens in and out, rate, and session totals.", details: ["The meter updates from completed local model calls.", "AI timings keep recent completed local chat timing statistics."], keys: [] },
    { id: "hardware-meters", cat: "telemetry", title: "CPU, RAM, disk, GPU/VRAM", summary: "Sample live hardware channels on a five-second poll.", details: ["CPU comes from system times. RAM comes from GlobalMemoryStatusEx.", "Disk telemetry reports free space and read/write rates.", "GPU/VRAM is read when a local NVIDIA query tool is present."], keys: [] },
    { id: "local-runtime", cat: "telemetry", title: "Local runtime & model status", summary: "Connect the private local runtime and inspect model inventory.", details: ["Connect starts or reconnects private AI. Test model sends a fixed diagnostic prompt.", "Verify AI checks private models and runtime against the installation inventory.", "AI diagnostics review the last private startup attempt without sending a prompt."], keys: [] },
    { id: "learning-python", cat: "learning", title: "Python Learning Lab", summary: "Six beginner Python projects with unit tests.", details: ["Greetings and strings, Pocket calculator, Guess the number, Music playlist, Rock collection, Debug a temperature converter."], keys: [] },
    { id: "learning-csharp", cat: "learning", title: "C# Learning Lab", summary: "Three beginner C# projects.", details: ["Calculator methods, Game score, and Drone distance."], keys: [] },
    { id: "learning-visual", cat: "learning", title: "Visual lessons & Neon Drift", summary: "Creation Station curves plus the Neon Drift Python simulation.", details: ["Neon Drift can also be replayed as a turn-based Python simulation from a rolled seed."], keys: [] },
    { id: "auto-game", cat: "learning", title: "Auto Game", summary: "Roll a playable Neon Drift arcade challenge.", details: ["Palettes: Aurora, Ember, Orchid, Ocean. Lanes: 3–5. Speed: Cruise, Fast, Turbo.", "Goals: Survive, Treasure, Sprint. Boosts: Shield, Double points, Slow time.", "Move with arrows or A / D, pause with Space, replay with R."], keys: ["A", "D", "Space", "R"] }
  ];

  const featureGrid = document.querySelector("#feature-grid");
  const featureSearch = document.querySelector("#feature-search");
  const featureCount = document.querySelector("#feature-count");
  let featureCat = "all";

  function featureMatches(item, query) {
    const hay = (item.title + " " + item.summary + " " + item.details.join(" ") + " " + item.keys.join(" ") + " " + item.cat).toLowerCase();
    return (!query || hay.indexOf(query) !== -1) && (featureCat === "all" || item.cat === featureCat);
  }

  function renderFeatures() {
    if (!featureGrid) return;
    const query = (featureSearch && featureSearch.value || "").trim().toLowerCase();
    featureGrid.innerHTML = featureCatalog.map(function (item) {
      const keys = item.keys.map(function (key) { return "<kbd>" + key + "</kbd>"; }).join("");
      return '<details class="feature-card" id="feature-' + item.id + '" data-feature-id="' + item.id + '" data-feature-cat="' + item.cat + '">' +
        "<summary><p class=\"cap-id mono\">" + item.cat + "</p><h3>" + item.title + "</h3><p>" + item.summary + "</p></summary>" +
        '<div class="feature-body"><ul>' + item.details.map(function (line) { return "<li>" + line + "</li>"; }).join("") + "</ul>" +
        (keys ? '<div class="feature-keys">' + keys + "</div>" : "") + "</div></details>";
    }).join("");
    filterFeatures();
  }

  function filterFeatures() {
    const query = (featureSearch && featureSearch.value || "").trim().toLowerCase();
    let shown = 0;
    featureCatalog.forEach(function (item) {
      const card = document.querySelector("#feature-" + item.id);
      if (!card) return;
      const visible = featureMatches(item, query);
      card.hidden = !visible;
      if (visible) shown += 1;
    });
    if (featureCount) featureCount.textContent = shown + " systems";
    document.querySelectorAll("[data-feature-cat]").forEach(function (btn) {
      if (!btn.classList.contains("feature-tab")) return;
      const active = btn.getAttribute("data-feature-cat") === featureCat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function openFeature(id) {
    featureCat = "all";
    if (featureSearch) featureSearch.value = "";
    filterFeatures();
    const card = document.querySelector("#feature-" + id);
    if (!card) return;
    card.hidden = false;
    card.open = true;
    location.hash = "#features";
    card.scrollIntoView({ block: "center" });
  }

  if (featureGrid) {
    renderFeatures();
    if (featureSearch) featureSearch.addEventListener("input", filterFeatures);
    document.querySelectorAll(".feature-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        featureCat = btn.getAttribute("data-feature-cat");
        filterFeatures();
      });
    });
    featureCatalog.forEach(function (item) {
      commands.push({
        label: "Feature: " + item.title,
        run: function () { openFeature(item.id); }
      });
    });
  }

  const shortcutBoard = document.querySelector("#shortcut-board");
  const shortcuts = [
    ["Commands", ["Ctrl", "Shift", "P"]],
    ["Focus Explorer", ["Ctrl", "Shift", "E"]],
    ["Open file", ["Ctrl", "O"]],
    ["Open project", ["Ctrl", "Shift", "O"]],
    ["Find in file", ["Ctrl", "F"]],
    ["Replace", ["Ctrl", "H"]],
    ["Go to line", ["Ctrl", "G"]],
    ["Find in project", ["Ctrl", "Shift", "F"]],
    ["Outline", ["Ctrl", "P"]],
    ["Declaration", ["F12"]],
    ["Uses at caret", ["Shift", "F12"]],
    ["Calls at caret", ["Alt", "F12"]],
    ["Complete identifier", ["Ctrl", "Space"]],
    ["Insert snippet", ["Ctrl", "Shift", "Space"]],
    ["Save reviewed draft", ["Ctrl", "S"]],
    ["Review draft", ["Ctrl", "R"]],
    ["Generate draft / chat", ["Ctrl", "Enter"]],
    ["Inline AI", ["Ctrl", "Shift", "J"]],
    ["Split editor", ["F8"]],
    ["Focus mode", ["F11"]],
    ["Check draft", ["F7"]],
    ["Reset zoom", ["Ctrl", "0"]],
    ["Close tab", ["Ctrl", "W"]],
    ["Next tab", ["Ctrl", "Tab"]],
    ["Toggle comments", ["Ctrl", "/"]],
    ["Move line up", ["Alt", "Up"]],
    ["Delete lines", ["Ctrl", "Shift", "K"]],
    ["Duplicate lines", ["Ctrl", "Shift", "D"]],
    ["Select line", ["Ctrl", "L"]],
    ["Duplicate selection or line", ["Ctrl", "D"]],
    ["Tool search", ["Ctrl", "Shift", "T"]],
    ["Next result", ["F4"]]
  ];
  if (shortcutBoard) {
    shortcutBoard.innerHTML = shortcuts.map(function (row) {
      return '<article class="shortcut-item"><strong>' + row[0] + '</strong><div class="shortcut-keys">' +
        row[1].map(function (key) { return "<kbd>" + key + "</kbd>"; }).join("") + "</div></article>";
    }).join("");
  }

  const pipelineTasks = {
    lock: {
      memory: { title: "Recall the owner-confirmed constraint", copy: "Memory Center recalls approved project memories before a local model drafts a change to the async lock." },
      helix: { title: "Map the lock’s blast radius", copy: "HELIX DNA maps callers, tests, and dependencies around the lock so the refactor stays scoped." },
      ollama: { title: "Draft with a local model", copy: "The selected private model, qwen3.5:9b-q4_K_M or gpt-oss:20b, drafts the refactor on the machine." },
      relay: { title: "Challenge the draft", copy: "Council Relay reviews the exact source with a lead model and challenges its claims with the other model." },
      proof: { title: "Repeat the winning suite", copy: "Proof Lab compares local candidates, shows test evidence, and repeats the winning suite before review." },
      checkpoint: { title: "Keep a recoverable checkpoint", copy: "Project Time Machine can stage a verified checkpoint so the refactor can be inspected without losing memory." }
    },
    leak: {
      memory: { title: "Recall prior leak findings", copy: "Memory Center keeps rejected approaches and earlier leak notes available for the next investigation." },
      helix: { title: "Trace file impact", copy: "HELIX file impact traces callers and dependencies of the suspected file on disk." },
      ollama: { title: "Ask the local model", copy: "A local model can inspect the nearby draft. The request stays on the machine." },
      relay: { title: "Cross-check the claim", copy: "Council Relay challenges the leak diagnosis with the second local model." },
      proof: { title: "Confirm with tests", copy: "Proof Lab keeps test evidence in front of the owner before a repair is accepted." },
      checkpoint: { title: "Checkpoint the investigation", copy: "A checkpoint lets the workspace return to a known state while Memory Center keeps confirmed rules." }
    },
    xaml: {
      memory: { title: "Recall the binding contract", copy: "Memory Center recalls established XAML bindings and owner-confirmed view rules." },
      helix: { title: "See what the view touches", copy: "HELIX DNA maps the view, code-behind, and related project references." },
      ollama: { title: "Generate a local draft", copy: "The selected local model drafts the XAML view without leaving the machine." },
      relay: { title: "Review the generated view", copy: "Council Relay reviews the exact XAML and challenges unsupported claims." },
      proof: { title: "Hold the draft for review", copy: "Proof Lab keeps the candidate in review until the owner accepts it." },
      checkpoint: { title: "Save a checkpoint", copy: "A checkpoint records the project state after the reviewed XAML change." }
    }
  };
  const pipelineOrder = ["memory", "helix", "ollama", "relay", "proof", "checkpoint"];
  const pipelineNames = { memory: "Memory Center", helix: "HELIX DNA", ollama: "Local models", relay: "Council Relay", proof: "Proof Lab", checkpoint: "Checkpoint" };
  let pipelineTask = "lock";
  let pipelineStage = "memory";
  let pipelineTimer = null;
  function renderPipeline() {
    const copy = pipelineTasks[pipelineTask][pipelineStage];
    const detail = document.querySelector("#pipeline-detail");
    if (detail) detail.innerHTML = '<p class="mono">' + pipelineNames[pipelineStage] + "</p><h3>" + copy.title + "</h3><p>" + copy.copy + "</p>";
    document.querySelectorAll("[data-pipeline-task]").forEach(function (btn) {
      const active = btn.getAttribute("data-pipeline-task") === pipelineTask;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll("[data-stage]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-stage") === pipelineStage);
    });
  }
  function lightPipeline(upto) {
    document.querySelectorAll("[data-stage]").forEach(function (btn) {
      btn.classList.toggle("is-lit", pipelineOrder.indexOf(btn.getAttribute("data-stage")) <= upto);
    });
    document.querySelectorAll(".pipeline-wire").forEach(function (wire, i) {
      wire.classList.toggle("is-lit", i < upto);
    });
  }
  document.querySelectorAll("[data-pipeline-task]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pipelineTask = btn.getAttribute("data-pipeline-task");
      pipelineStage = "memory";
      lightPipeline(-1);
      renderPipeline();
    });
  });
  document.querySelectorAll("[data-stage]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      pipelineStage = btn.getAttribute("data-stage");
      renderPipeline();
    });
  });
  const pipelineRun = document.querySelector("#pipeline-run");
  if (pipelineRun) {
    pipelineRun.addEventListener("click", function () {
      if (pipelineTimer) window.clearInterval(pipelineTimer);
      let i = 0;
      pipelineStage = pipelineOrder[0];
      lightPipeline(0);
      renderPipeline();
      pipelineTimer = window.setInterval(function () {
        i += 1;
        if (i >= pipelineOrder.length) {
          window.clearInterval(pipelineTimer);
          pipelineTimer = null;
          return;
        }
        pipelineStage = pipelineOrder[i];
        lightPipeline(i);
        renderPipeline();
      }, reduceMotion ? 20 : 700);
    });
  }
  renderPipeline();

  const builderPresets = {
    ocean: {
      title: "Ocean Dashboard",
      kicker: "Ocean · WPF starter",
      heading: "Project dashboard",
      xaml: '<Window Title="Ocean Dashboard" Background="#070d18">\n  <DockPanel>\n    <StackPanel DockPanel.Dock="Left" Width="120" />\n    <Grid Margin="16" />\n  </DockPanel>\n</Window>'
    },
    graphite: {
      title: "Graphite Compact",
      kicker: "Graphite · compact shell",
      heading: "Compact workspace",
      xaml: '<Window Title="Graphite Compact" Background="#121417">\n  <DockPanel>\n    <StackPanel DockPanel.Dock="Left" Width="88" />\n    <Grid Margin="10" />\n  </DockPanel>\n</Window>'
    },
    violet: {
      title: "Violet Studio",
      kicker: "Violet · studio layout",
      heading: "Studio canvas",
      xaml: '<Window Title="Violet Studio" Background="#12081f">\n  <DockPanel>\n    <StackPanel DockPanel.Dock="Left" Width="140" />\n    <Grid Margin="18" />\n  </DockPanel>\n</Window>'
    }
  };
  function renderBuilder(key) {
    const preset = builderPresets[key] || builderPresets.ocean;
    const mock = document.querySelector("#wpf-mock");
    if (mock) mock.setAttribute("data-theme-preview", key);
    const title = document.querySelector("#wpf-title");
    const kicker = document.querySelector("#wpf-kicker");
    const heading = document.querySelector("#wpf-heading");
    const xaml = document.querySelector("#builder-xaml");
    if (title) title.textContent = preset.title;
    if (kicker) kicker.textContent = preset.kicker;
    if (heading) heading.textContent = preset.heading;
    if (xaml) xaml.innerHTML = "<code>" + preset.xaml.replace(/</g, "&lt;") + "</code>";
    document.querySelectorAll("[data-builder-preset]").forEach(function (btn) {
      const active = btn.getAttribute("data-builder-preset") === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }
  document.querySelectorAll("[data-builder-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () { renderBuilder(btn.getAttribute("data-builder-preset")); });
  });
  renderBuilder("ocean");

  const archCopy = {
    shell: { kicker: "Native WPF Shell", title: "The visible Windows workspace", copy: "Chris Coder is a native Windows executable built with WPF on .NET 8. The shell hosts Workspace, Projects, AI, Memory, Create, Testing, and Tools." },
    models: { kicker: "Multi-Model Orchestration", title: "Local models, reviewed together", copy: "Council X, Council Relay, Model Lab, Mission Control, and Proof Lab coordinate the private local models qwen3.5:9b-q4_K_M and gpt-oss:20b." },
    helix: { kicker: "HELIX DNA & Memory Center", title: "Project intelligence and durable recall", copy: "HELIX DNA maps dependencies and file impact. Memory Center keeps owner-confirmed memories, recall, and memory health with the project." },
    runtime: { kicker: "Private local runtime", title: "Models, Python, and .NET 8", copy: "Local models run independently. Python and C# projects compile and test on the machine, with .NET 8 as the native runtime." },
    hardware: { kicker: "Local Windows hardware", title: "Telemetry stays on the machine", copy: "Live meters sample CPU, RAM, GPU/VRAM when available, and local storage while the workspace runs." }
  };
  let archJump = "editor";
  function renderArch(key) {
    const copy = archCopy[key] || archCopy.shell;
    const detail = document.querySelector("#arch-detail");
    const layer = document.querySelector('[data-arch="' + key + '"]');
    if (layer) archJump = layer.getAttribute("data-feature-jump") || "editor";
    if (detail) {
      detail.innerHTML = '<p class="mono">' + copy.kicker + "</p><h3>" + copy.title + "</h3><p>" + copy.copy + '</p><button class="mini-btn" type="button" id="arch-jump">Open matching features</button>';
      const jump = document.querySelector("#arch-jump");
      if (jump) jump.addEventListener("click", jumpToFeatures);
    }
    document.querySelectorAll("[data-arch]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-arch") === key);
    });
  }
  function jumpToFeatures() {
    featureCat = archJump;
    if (featureSearch) featureSearch.value = "";
    filterFeatures();
    location.hash = "#features";
  }
  document.querySelectorAll("[data-arch]").forEach(function (btn) {
    btn.addEventListener("click", function () { renderArch(btn.getAttribute("data-arch")); });
  });
  const archJumpBtn = document.querySelector("#arch-jump");
  if (archJumpBtn) archJumpBtn.addEventListener("click", jumpToFeatures);
  renderArch("shell");

  const arcadeCanvas = document.querySelector("#arcade-canvas");
  if (arcadeCanvas && arcadeCanvas.getContext) {
    const actx = arcadeCanvas.getContext("2d");
    const scoreEl = document.querySelector("#arcade-score");
    const livesEl = document.querySelector("#arcade-lives");
    const pauseBtn = document.querySelector("#arcade-pause");
    let lane = 1;
    let score = 0;
    let lives = 3;
    let paused = true;
    let rocks = [];
    let tick = 0;
    function resetArcade() {
      lane = 1; score = 0; lives = 3; rocks = []; tick = 0; paused = true;
      if (pauseBtn) pauseBtn.textContent = "Play";
      drawArcade();
    }
    function moveArcade(dir) {
      lane = Math.max(0, Math.min(2, lane + dir));
    }
    function drawArcade() {
      const w = arcadeCanvas.width;
      const h = arcadeCanvas.height;
      actx.fillStyle = "#060d1a";
      actx.fillRect(0, 0, w, h);
      actx.strokeStyle = "rgba(110,212,240,0.18)";
      for (let i = 1; i < 3; i++) {
        actx.beginPath();
        actx.moveTo((w / 3) * i, 0);
        actx.lineTo((w / 3) * i, h);
        actx.stroke();
      }
      rocks.forEach(function (rock) {
        actx.fillStyle = rock.gem ? "#6ed4f0" : "#ef5d70";
        actx.beginPath();
        actx.arc((rock.lane + 0.5) * (w / 3), rock.y, 12, 0, Math.PI * 2);
        actx.fill();
      });
      actx.fillStyle = "#b6f0ff";
      actx.fillRect((lane + 0.5) * (w / 3) - 16, h - 42, 32, 18);
      if (scoreEl) scoreEl.textContent = "Score " + score;
      if (livesEl) livesEl.textContent = "Lives " + lives;
    }
    function stepArcade() {
      if (!paused && lives > 0) {
        tick += 1;
        if (tick % 36 === 0) rocks.push({ lane: Math.floor(Math.random() * 3), y: -10, gem: Math.random() > 0.72 });
        rocks.forEach(function (rock) { rock.y += 4; });
        rocks = rocks.filter(function (rock) {
          if (rock.y > arcadeCanvas.height - 48 && rock.lane === lane) {
            if (rock.gem) score += 10; else { lives -= 1; score = Math.max(0, score - 2); }
            return false;
          }
          if (rock.y > arcadeCanvas.height + 16) {
            if (!rock.gem) score += 1;
            return false;
          }
          return true;
        });
        if (lives <= 0) paused = true;
      }
      drawArcade();
      requestAnimationFrame(stepArcade);
    }
    document.querySelectorAll("[data-arcade-move]").forEach(function (btn) {
      btn.addEventListener("click", function () { moveArcade(Number(btn.getAttribute("data-arcade-move"))); });
    });
    if (pauseBtn) pauseBtn.addEventListener("click", function () {
      if (lives <= 0) resetArcade();
      paused = !paused;
      pauseBtn.textContent = paused ? "Play" : "Pause";
      arcadeCanvas.focus();
    });
    const resetBtn = document.querySelector("#arcade-reset");
    if (resetBtn) resetBtn.addEventListener("click", resetArcade);
    arcadeCanvas.addEventListener("keydown", function (event) {
      const key = event.key.toLowerCase();
      if (key === "arrowleft" || key === "a") { event.preventDefault(); moveArcade(-1); }
      if (key === "arrowright" || key === "d") { event.preventDefault(); moveArcade(1); }
      if (key === " " || key === "p") {
        event.preventDefault();
        paused = !paused;
        if (pauseBtn) pauseBtn.textContent = paused ? "Play" : "Pause";
      }
      if (key === "r") resetArcade();
    });
    resetArcade();
    if (!reduceMotion) requestAnimationFrame(stepArcade);
    else drawArcade();
  }

  const tourStops = [
    { selector: "#hero-ide", caption: "Hero IDE: a showcase illustration of the native Windows workspace, Memory Center, and local chat." },
    { selector: "#compare", caption: "Persistent Memory Simulator: watch an owner-confirmed rule stay in force across a change." },
    { selector: "#panel-helix", caption: "HELIX blast-radius graph: click a file to light upstream and downstream impact.", prepare: function () { activateTab(document.querySelector("#tab-helix")); } },
    { selector: "#pipeline", caption: "Council X pipeline: Memory Center, HELIX DNA, local models, relay, Proof Lab, and checkpoint." },
    { selector: "#arcade", caption: "Auto Game: a self-contained Neon Drift homage. Use arrows, WASD, or the on-screen controls." }
  ];
  const tourDock = document.querySelector("#tour-dock");
  const tourStep = document.querySelector("#tour-step");
  const tourCaption = document.querySelector("#tour-caption");
  const tourStartBtn = document.querySelector("#tour-start");
  let tourOpen = false;
  let tourIndex = 0;

  function arcadeCanvasSafe() {
    return document.querySelector("#arcade-canvas");
  }

  function clearTourSpotlight() {
    document.querySelectorAll(".tour-spotlight").forEach(function (node) {
      node.classList.remove("tour-spotlight");
    });
  }

  function renderTour() {
    const stop = tourStops[tourIndex];
    if (!stop || !tourDock) return;
    if (stop.prepare) stop.prepare();
    clearTourSpotlight();
    const target = document.querySelector(stop.selector);
    if (target) {
      target.hidden = false;
      void target.offsetHeight;
      target.classList.add("tour-spotlight");
      if (target.classList.contains("reveal")) target.classList.add("is-visible");
      target.querySelectorAll(".reveal").forEach(function (node) { node.classList.add("is-visible"); });
      const section = target.closest(".section");
      if (section) section.querySelectorAll(".reveal").forEach(function (node) { node.classList.add("is-visible"); });
      window.requestAnimationFrame(function () {
        const header = document.querySelector(".site-header");
        const headerH = header ? header.offsetHeight : 76;
        const dockSpace = tourDock ? tourDock.offsetHeight + 28 : 120;
        const rect = target.getBoundingClientRect();
        const available = window.innerHeight - headerH - dockSpace - 16;
        let top = window.scrollY + rect.top - headerH - 16;
        if (rect.height > available) {
          top = window.scrollY + rect.bottom - (window.innerHeight - dockSpace) + 8;
        }
        window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
      });
    }
    if (tourStep) tourStep.textContent = "Step " + (tourIndex + 1) + " of " + tourStops.length;
    if (tourCaption) tourCaption.textContent = stop.caption;
    const prevBtn = document.querySelector("#tour-prev");
    const nextBtn = document.querySelector("#tour-next");
    if (prevBtn) prevBtn.disabled = tourIndex === 0;
    if (nextBtn) nextBtn.disabled = tourIndex === tourStops.length - 1;
  }

  function startTour() {
    tourOpen = true;
    tourIndex = 0;
    document.body.classList.add("tour-active");
    if (tourDock) tourDock.hidden = false;
    renderTour();
    const nextBtn = document.querySelector("#tour-next");
    if (nextBtn) nextBtn.focus();
  }

  function stopTour() {
    tourOpen = false;
    document.body.classList.remove("tour-active");
    clearTourSpotlight();
    if (tourDock) tourDock.hidden = true;
    if (tourStartBtn) tourStartBtn.focus();
  }

  function stepTour(delta) {
    if (!tourOpen) return;
    const next = tourIndex + delta;
    if (next < 0) return;
    if (next >= tourStops.length) {
      stopTour();
      return;
    }
    tourIndex = next;
    renderTour();
  }

  if (tourStartBtn) tourStartBtn.addEventListener("click", startTour);
  const tourPrev = document.querySelector("#tour-prev");
  const tourNext = document.querySelector("#tour-next");
  const tourFinish = document.querySelector("#tour-finish");
  if (tourPrev) tourPrev.addEventListener("click", function () { stepTour(-1); });
  if (tourNext) tourNext.addEventListener("click", function () { stepTour(1); });
  if (tourFinish) tourFinish.addEventListener("click", stopTour);

  const matcherTiers = {
    compact: {
      role: "Compact · 8 GB VRAM: recommended role is fast inline completion, with daily chat on the quantized primary model.",
      models: {
        "qwen2.5-coder:3b": "Fast inline completion",
        "qwen3.5:9b-q4_K_M": "Daily chat"
      }
    },
    performance: {
      role: "Performance · 16 GB VRAM: recommended role is daily chat, with deep reasoning available from an 8B specialist when already present.",
      models: {
        "qwen3.5:9b-q4_K_M": "Daily chat",
        "llama3.1:8b": "Daily chat specialist",
        "granite3.3:8b": "Daily chat specialist",
        "deepseek-r1:8b": "Deep reasoning",
        "qwen2.5-coder:3b": "Fast inline completion"
      }
    },
    workstation: {
      role: "Workstation · 24 GB+ VRAM: recommended role is full Council X relay, including the second primary chat model.",
      models: {
        "qwen3.5:9b-q4_K_M": "Daily chat",
        "gpt-oss:20b": "Council Relay challenge",
        "qwen2.5-coder:3b": "Fast inline completion",
        "llama3.1:8b": "Council X specialist",
        "granite3.3:8b": "Council X specialist",
        "deepseek-r1:8b": "Deep reasoning"
      }
    }
  };
  const matcherRole = document.querySelector("#matcher-role");
  document.querySelectorAll("[data-tier]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const tier = matcherTiers[btn.getAttribute("data-tier")];
      if (!tier) return;
      document.querySelectorAll("[data-tier]").forEach(function (item) {
        const on = item === btn;
        item.classList.toggle("is-active", on);
        item.setAttribute("aria-pressed", String(on));
      });
      document.querySelectorAll(".model-card[data-model]").forEach(function (card) {
        const name = card.getAttribute("data-model");
        const fit = Boolean(tier.models[name]);
        card.classList.toggle("is-fit", fit);
        card.classList.toggle("is-dim", !fit);
        const role = card.querySelector(".model-role");
        if (role) {
          role.hidden = !fit;
          role.textContent = fit ? tier.models[name] : "";
        }
      });
      if (matcherRole) matcherRole.textContent = tier.role;
    });
  });

  const backTop = document.querySelector("#back-top");
  function updateBackTop() {
    if (!backTop) return;
    backTop.hidden = window.scrollY < 480;
  }
  if (backTop) {
    backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); });
    window.addEventListener("scroll", updateBackTop, { passive: true });
    updateBackTop();
  }

  const spyLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const spySections = spyLinks.map(function (link) { return document.querySelector(link.getAttribute("href")); }).filter(Boolean);
  function updateSpy() {
    const header = document.querySelector(".site-header");
    const offset = (header ? header.getBoundingClientRect().height : 76) + 48;
    let current = spySections[0];
    spySections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= offset) current = section;
    });
    spyLinks.forEach(function (link) {
      link.classList.toggle("is-active", current && link.getAttribute("href") === "#" + current.id);
    });
  }
  window.addEventListener("scroll", updateSpy, { passive: true });
  window.addEventListener("scrollend", updateSpy);
  window.addEventListener("hashchange", function () { window.setTimeout(updateSpy, 80); });
  updateSpy();
})();
