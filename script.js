(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const explorer = document.querySelector("[data-explorer]");

  const memoryCopy = {
    histories: {
      id: "MH-01",
      title: "Project histories",
      body: "Memory Center retains the history of a project so later work can recall what already happened, rather than reconstructing the past from a blank prompt."
    },
    architecture: {
      id: "MH-02",
      title: "Architectural decisions",
      body: "Architectural decisions stay available as durable memory, so later changes can respect the structure that was already chosen."
    },
    preferences: {
      id: "MH-03",
      title: "User preferences",
      body: "User preferences are part of persistent codebase memory, keeping the workspace aligned with how the owner actually works."
    },
    standards: {
      id: "MH-04",
      title: "Coding standards",
      body: "Coding standards are remembered with the project, so generated and edited work can stay consistent with established practice."
    },
    rejected: {
      id: "MH-05",
      title: "Rejected approaches",
      body: "Rejected approaches remain on record. Memory Center exists in part so discarded paths are not treated as fresh ideas later."
    },
    naming: {
      id: "MH-06",
      title: "Naming conventions",
      body: "Naming conventions are stored with the codebase memory, helping later edits follow the names the project already uses."
    },
    requirements: {
      id: "MH-07",
      title: "Established requirements",
      body: "Established requirements remain in force. Chris Coder was built because assistants too often forget requirements that were already settled."
    },
    confirmed: {
      id: "MH-08",
      title: "Owner-confirmed memories",
      body: "Owner-confirmed memories are retained deliberately, with recall and memory health monitoring as part of Memory Center."
    }
  };

  const helixCopy = {
    core: {
      kicker: "HELIX DNA",
      title: "Internal intelligence engine",
      body: "HELIX DNA began as the project’s early codename. Inside Chris Coder it is the engine for live dependency mapping, file impact analysis, dependency graphs, project briefs, drive scanning, and project discovery."
    },
    mapping: {
      kicker: "Live dependency mapping",
      title: "See how the project is connected",
      body: "HELIX provides live dependency mapping so the workspace can track relationships across the codebase as work continues."
    },
    impact: {
      kicker: "File impact analysis",
      title: "Understand what a change touches",
      body: "File impact analysis is part of HELIX DNA, used to inspect how a file sits inside the wider project."
    },
    graphs: {
      kicker: "Dependency graphs",
      title: "Project structure as a graph",
      body: "HELIX includes dependency graphs as a way to inspect project intelligence visually, not only as a file list."
    },
    briefs: {
      kicker: "Project briefs",
      title: "A concise read of the project",
      body: "Project briefs are part of HELIX DNA, giving the workspace a structured summary of the project under work."
    },
    scan: {
      kicker: "Drive scanning",
      title: "Find what is on disk",
      body: "Drive scanning is a HELIX capability for locating projects and related material on the machine."
    },
    discover: {
      kicker: "Project discovery",
      title: "Identify projects to open",
      body: "Project discovery works with drive scanning so Chris Coder can find and recognize projects rather than requiring every path to be typed by hand."
    }
  };

  const workflowCopy = {
    "council-x": {
      kicker: "Council X",
      title: "Multi-model orchestration",
      body: "Council X is one of the named multi-model orchestration workflows in Chris Coder, used alongside independent local models served by Ollama."
    },
    relay: {
      kicker: "Council Relay",
      title: "Handoff across models",
      body: "Council Relay is part of the multi-model orchestration set, sitting with Council X, Model Lab, Mission Control, Proof Lab, Engineering Twin, and Project Time Machine."
    },
    lab: {
      kicker: "Model Lab",
      title: "Local model workspace",
      body: "Model Lab is included among the multi-model workflows that accompany independent Ollama models such as the Qwen, Llama, Granite, and DeepSeek families."
    },
    mission: {
      kicker: "Mission Control",
      title: "Orchestrated sessions",
      body: "Mission Control is one of the named orchestration workflows in Chris Coder’s local-first, multi-model AI surface."
    },
    proof: {
      kicker: "Proof Lab",
      title: "Verification workflow",
      body: "Proof Lab is listed with the multi-model orchestration workflows that sit beside local Ollama models."
    },
    twin: {
      kicker: "Engineering Twin",
      title: "Project counterpart",
      body: "Engineering Twin is part of the same multi-model workflow family as Council X, Council Relay, Model Lab, Mission Control, Proof Lab, and Project Time Machine."
    },
    time: {
      kicker: "Project Time Machine",
      title: "Project-state workflow",
      body: "Project Time Machine is included among Chris Coder’s multi-model orchestration workflows, alongside local-first Ollama model support."
    }
  };

  const telemetryCopy = {
    tokens: "Live System Telemetry watches AI token generation together with CPU, memory, storage, GPU/VRAM, and local model status. This showcase lists the monitored channels; it does not display machine readings.",
    cpu: "CPU is one of the live telemetry channels in Chris Coder, monitored in real time with memory, storage, GPU/VRAM, token generation, and local model status.",
    memory: "Memory is monitored as part of Live System Telemetry, alongside CPU, storage, GPU/VRAM, AI token generation, and local model status.",
    storage: "Storage is a live telemetry channel in Chris Coder, tracked with CPU, memory, GPU/VRAM, token generation, and local model status.",
    gpu: "GPU and VRAM are monitored in real time as part of Live System Telemetry, together with CPU, memory, storage, token generation, and local model status.",
    model: "Local model status is part of Live System Telemetry, so the workspace can watch Ollama model state alongside token generation and system resources."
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
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNavOpen(false);
    });
  }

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
      tab.addEventListener("click", function () {
        activateTab(tab);
      });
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
        '<dl class="memory-facts">' +
        "<div><dt>Recall</dt><dd>Available</dd></div>" +
        "<div><dt>Health</dt><dd>Monitored</dd></div>" +
        "<div><dt>Scope</dt><dd>Codebase memory</dd></div>" +
        "</dl>";
    });
  });

  const helixDetail = document.querySelector("#helix-detail");
  function activateHelix(node) {
    document.querySelectorAll("[data-helix]").forEach(function (item) {
      item.classList.toggle("is-active", item === node);
    });
    const copy = helixCopy[node.getAttribute("data-helix")];
    if (!copy || !helixDetail) return;
    helixDetail.innerHTML =
      '<p class="mono">' + copy.kicker + "</p>" +
      "<h4>" + copy.title + "</h4>" +
      "<p>" + copy.body + "</p>" +
      '<ul class="chip-row">' +
      "<li>Dependency mapping</li>" +
      "<li>Impact analysis</li>" +
      "<li>Project briefs</li>" +
      "<li>Drive scanning</li>" +
      "</ul>";
  }

  document.querySelectorAll("[data-helix]").forEach(function (node) {
    node.addEventListener("click", function () {
      activateHelix(node);
    });
    node.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateHelix(node);
      }
    });
  });

  const councilDetail = document.querySelector("#council-detail");
  document.querySelectorAll("[data-workflow]").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll("[data-workflow]").forEach(function (item) {
        item.classList.toggle("is-active", item === button);
      });
      const copy = workflowCopy[button.getAttribute("data-workflow")];
      if (!copy || !councilDetail) return;
      councilDetail.innerHTML =
        '<p class="mono">' + copy.kicker + "</p>" +
        "<h4>" + copy.title + "</h4>" +
        "<p>" + copy.body + "</p>";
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
      telemetryDetail.innerHTML =
        '<p class="mono">' + channel.textContent + " · " + label.textContent + "</p>" +
        "<p>" + telemetryCopy[key] + "</p>";
    });
  });
})();
