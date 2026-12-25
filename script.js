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
    lab: { kicker: "Model Lab", title: "Local model workspace", body: "Model Lab is included among the multi-model workflows that accompany independent Ollama models such as the Qwen, Llama, Granite, and DeepSeek families." },
    mission: { kicker: "Mission Control", title: "Orchestrated sessions", body: "Mission Control is one of the named orchestration workflows in Chris Coder’s local-first, multi-model AI surface." },
    proof: { kicker: "Proof Lab", title: "Verification workflow", body: "Proof Lab is listed with the multi-model orchestration workflows that sit beside local Ollama models." },
    twin: { kicker: "Engineering Twin", title: "Project counterpart", body: "Engineering Twin is part of the same multi-model workflow family as Council X, Council Relay, Model Lab, Mission Control, Proof Lab, and Project Time Machine." },
    time: { kicker: "Project Time Machine", title: "Project-state workflow", body: "Project Time Machine is included among Chris Coder’s multi-model orchestration workflows, alongside local-first Ollama model support." }
  };

  const telemetryCopy = {
    tokens: "Live System Telemetry watches AI token generation together with CPU, memory, storage, GPU/VRAM, and local model status. This showcase lists the monitored channels; it does not display machine readings.",
    cpu: "CPU is one of the live telemetry channels in Chris Coder, monitored in real time with memory, storage, GPU/VRAM, token generation, and local model status.",
    memory: "Memory is monitored as part of Live System Telemetry, alongside CPU, storage, GPU/VRAM, AI token generation, and local model status.",
    storage: "Storage is a live telemetry channel in Chris Coder, tracked with CPU, memory, GPU/VRAM, token generation, and local model status.",
    gpu: "GPU and VRAM are monitored in real time as part of Live System Telemetry, together with CPU, memory, storage, token generation, and local model status.",
    model: "Local model status is part of Live System Telemetry, so the workspace can watch Ollama model state alongside token generation and system resources."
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
    { label: "Jump to Explorer", run: function () { location.hash = "#explorer"; } },
    { label: "Jump to Workspace", run: function () { location.hash = "#workspace"; } },
    { label: "Jump to Learning Lab", run: function () { location.hash = "#learning"; } },
    { label: "Jump to Platform", run: function () { location.hash = "#platform"; } },
    { label: "Explorer: Memory Center", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-memory")); } },
    { label: "Explorer: HELIX Dependency Graph", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-helix")); } },
    { label: "Explorer: Council X", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-council")); } },
    { label: "Explorer: Live Telemetry", run: function () { location.hash = "#explorer"; activateTab(document.querySelector("#tab-telemetry")); } },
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
      if (document.body.classList.contains("focus-mode")) setFocusMode(false);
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
