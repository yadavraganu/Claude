/* Shared navigation and diagram controls for the repository's guide collections. */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Persistent, keyboard-accessible hamburger control.
  const toggle = $("#nav-toggle");
  const sidebar = $("#primary-sidebar");
  if (toggle && sidebar) {
    const setNavigationVisible = visible => {
      document.body.classList.toggle("repo-nav-hidden", !visible);
      toggle.setAttribute("aria-expanded", String(visible));
      const label = visible ? "Hide navigation" : "Show navigation";
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    };
    let saved = null;
    try { saved = localStorage.getItem("repo-handbook-nav-hidden"); } catch {}
    setNavigationVisible(saved !== "true");
    toggle.addEventListener("click", () => {
      const visible = toggle.getAttribute("aria-expanded") !== "true";
      setNavigationVisible(visible);
      try { localStorage.setItem("repo-handbook-nav-hidden", String(!visible)); } catch {}
    });
  }

  // A frame is created only for real, wide diagrams: SVG viewBox >= 500x80.
  // Small inline icons and decorative SVGs are intentionally left untouched.
  const main = $("main");
  if (!main) return;
  let diagramNumber = 0;

  const dimensionsFor = svg => {
    const box = svg.viewBox && svg.viewBox.baseVal;
    const width = box?.width || Number.parseFloat(svg.getAttribute("width")) || 0;
    const height = box?.height || Number.parseFloat(svg.getAttribute("height")) || 0;
    if (!Number.isFinite(width) || !Number.isFinite(height) || width < 500 || height < 80) return null;
    return {width, height};
  };

  const makeControl = (text, label, extraClass = "") => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "repo-diagram-button " + extraClass;
    button.textContent = text;
    button.setAttribute("aria-label", label);
    button.title = label;
    return button;
  };

  const wrapDiagram = (content, svg) => {
    if (!content || !svg || content.closest(".repo-diagram-frame")) return;
    const dimensions = dimensionsFor(svg);
    if (!dimensions || !content.parentNode) return;

    diagramNumber += 1;
    const number = diagramNumber;
    let zoom = 1;

    const frame = document.createElement("section");
    frame.className = "repo-diagram-frame";
    frame.setAttribute("aria-label", "Diagram viewer " + number);

    const toolbar = document.createElement("div");
    toolbar.className = "repo-diagram-toolbar";

    const heading = document.createElement("span");
    heading.className = "repo-diagram-title";
    heading.textContent = (svg.getAttribute("aria-label") || content.getAttribute("aria-label") || "Diagram")
      .replace(/\s+/g, " ").trim().slice(0, 72);

    const controls = document.createElement("div");
    controls.className = "repo-diagram-controls";

    const zoomOut = makeControl("−", "Zoom diagram out", "repo-zoom-out");
    const reset = makeControl("Reset", "Reset diagram zoom to 100 percent", "repo-zoom-reset");
    const zoomIn = makeControl("+", "Zoom diagram in", "repo-zoom-in");

    const level = document.createElement("span");
    level.className = "repo-diagram-level";
    level.setAttribute("aria-live", "polite");
    level.textContent = "100%";

    const viewport = document.createElement("div");
    viewport.className = "repo-diagram-viewport";
    viewport.tabIndex = 0;
    viewport.setAttribute("role", "region");
    viewport.setAttribute("aria-label", "Scrollable diagram " + number);

    content.classList.add("repo-diagram-content");
    content.style.transform = "none";

    const applyZoom = next => {
      zoom = Math.min(2.5, Math.max(0.5, Math.round(next * 10) / 10));
      svg.style.width = Math.round(dimensions.width * zoom) + "px";
      svg.style.height = Math.round(dimensions.height * zoom) + "px";
      svg.style.minWidth = "0";
      svg.style.maxWidth = "none";
      svg.style.margin = "0 auto";
      level.textContent = Math.round(zoom * 100) + "%";
      zoomOut.disabled = zoom <= 0.5;
      zoomIn.disabled = zoom >= 2.5;
    };

    zoomOut.addEventListener("click", () => applyZoom(zoom - 0.1));
    zoomIn.addEventListener("click", () => applyZoom(zoom + 0.1));
    reset.addEventListener("click", () => {
      applyZoom(1);
      viewport.scrollTo({left: 0, top: 0, behavior: "smooth"});
    });

    controls.append(zoomOut, level, zoomIn, reset);
    toolbar.append(heading, controls);
    content.parentNode.insertBefore(frame, content);
    frame.append(toolbar, viewport);
    viewport.appendChild(content);
    applyZoom(1);
  };

  const scanForDiagrams = () => {
    // Rendered Mermaid blocks: wrap the <pre>/<div> so its SVG stays together.
    $$(".mermaid", main).forEach(block => {
      const svg = $("svg[viewBox]", block);
      if (svg) wrapDiagram(block, svg);
    });

    // Hand-authored SVG diagrams in CCDV-F and Code-References.
    $$("svg[viewBox]", main).forEach(svg => {
      if (svg.closest(".mermaid") || svg.closest(".repo-diagram-frame")) return;
      wrapDiagram(svg, svg);
    });
  };

  scanForDiagrams();

  // Some pages render Mermaid asynchronously after their inline page script.
  // Observe those changes briefly, then stop watching the document.
  if ($(".mermaid", main)) {
    const observer = new MutationObserver(scanForDiagrams);
    observer.observe(main, {childList: true, subtree: true});
    window.setTimeout(() => {
      scanForDiagrams();
      observer.disconnect();
    }, 15000);
  }
})();
