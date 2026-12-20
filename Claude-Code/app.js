
(() => {
  const guides = [
    ["index.html","Overview"],
    ["01-foundations.html","01 · Foundations and mental model"],
    ["02-workflows.html","02 · Engineering workflows and prompting"],
    ["03-context.html","03 · Context, instructions and memory"],
    ["04-security.html","04 · Permissions and security"],
    ["05-skills-hooks.html","05 · Skills, hooks and automation"],
    ["06-subagents.html","06 · Subagents and parallel work"],
    ["07-mcp.html","07 · MCP and integrations"],
    ["08-quality.html","08 · Testing, review and debugging"],
    ["09-ci.html","09 · Headless mode and CI/CD"],
    ["10-operations.html","10 · Operations and reference"],
    ["11-capstone.html","11 · Practical labs and capstone"]
  ];
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  // Keep the handbook sidebar collapsible across all chapters.
  const navToggle = $("#nav-toggle");
  const sidebar = $("#primary-sidebar");
  if (navToggle && sidebar) {
    const applyNavigationState = visible => {
      document.body.classList.toggle("nav-hidden", !visible);
      navToggle.setAttribute("aria-expanded", String(visible));
      const label = visible ? "Hide navigation" : "Show navigation";
      navToggle.setAttribute("aria-label", label);
      navToggle.setAttribute("title", label);
    };
    let savedNavigation = null;
    try { savedNavigation = localStorage.getItem("cc-guide-nav-hidden"); } catch {}
    applyNavigationState(savedNavigation !== "true");
    navToggle.addEventListener("click", () => {
      const visible = navToggle.getAttribute("aria-expanded") !== "true";
      applyNavigationState(visible);
      try { localStorage.setItem("cc-guide-nav-hidden", String(!visible)); } catch {}
    });
  }

  const current = location.pathname.split("/").pop() || "index.html";
  const nav = $("#site-nav");
  if (nav) guides.forEach(([href,label]) => {
    const a=document.createElement("a"); a.href=href; a.textContent=label;
    if(href===current) a.className="active";
    nav.appendChild(a);
  });
  const toc=$("#toc");
  const sections=$$("main section");
  if(toc) sections.forEach(s=>{
    const a=document.createElement("a");a.href="#"+s.id;
    const summary=$("summary",s);a.textContent=summary?summary.textContent:s.id;
    toc.appendChild(a);
  });
  const search=$("#guide-search");
  if(search) search.addEventListener("input",e=>{
    const term=e.target.value.toLowerCase();
    sections.forEach((s,i)=>{
      const hit=!term||s.textContent.toLowerCase().includes(term);
      s.classList.toggle("hidden",!hit);
      const link=toc?.children[i];if(link)link.classList.toggle("hidden",!hit);
    });
  });
  const theme=$("#theme-toggle");
  if(theme){
    const saved=localStorage.getItem("cc-guide-theme");
    if(saved)document.documentElement.dataset.theme=saved;
    theme.addEventListener("click",()=>{
      const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
      document.documentElement.dataset.theme=next;localStorage.setItem("cc-guide-theme",next);
    });
  }
  $$(".codebox").forEach(box=>{
    const b=document.createElement("button");b.className="copy";b.type="button";b.textContent="Copy";
    b.addEventListener("click",async()=>{
      const text=$("pre",box)?.innerText||"";
      try{await navigator.clipboard.writeText(text);b.textContent="Copied";setTimeout(()=>b.textContent="Copy",1200)}
      catch{b.textContent="Select code"}
    });
    box.appendChild(b);
  });
  $$(".q").forEach(q=>{
    const right=Number(q.dataset.answer);
    const opts=$$(".opt",q);
    opts.forEach((b,i)=>b.addEventListener("click",()=>{
      if(q.classList.contains("done"))return;
      q.classList.add("done");
      if(i===right)b.classList.add("ok");
      else{b.classList.add("bad");opts[right]?.classList.add("ok")}
      const score=$("#quiz-score");
      if(score){
        const all=$$(".q").filter(x=>x.classList.contains("done"));
        const correct=all.filter(x=>$("button.opt.ok",x) && !$("button.opt.bad",x)).length;
        score.textContent=correct+" / "+all.length;
      }
    }));
  });
  const count=$("#quiz-score");if(count)count.textContent="0 / 0";

  // Render authored Mermaid diagrams while keeping a readable source fallback
  // when the CDN is blocked or offline.
  const mermaidBlocks = $$(".mermaid");
  if(mermaidBlocks.length){
    const script=document.createElement("script");
    script.src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
    script.async=true;
    script.onload=()=>{
      if(!window.mermaid)return;
      window.mermaid.initialize({
        startOnLoad:false,
        securityLevel:"strict",
        theme:"base",
        themeVariables:{
          background:"#ffffff",
          primaryColor:"#ffffff",
          primaryTextColor:"#181715",
          primaryBorderColor:"#b85c3d",
          secondaryColor:"#eef2e8",
          tertiaryColor:"#fbeee8",
          lineColor:"#a64f31",
          textColor:"#181715",
          mainBkg:"#ffffff",
          nodeBorder:"#b85c3d",
          clusterBkg:"#fbeee8",
          clusterBorder:"#d9a441",
          edgeLabelBackground:"#ffffff",
          fontFamily:"Inter,system-ui,-apple-system,Segoe UI,sans-serif",
          fontSize:"16px",
          actorBkg:"#fbeee8",
          actorBorder:"#b85c3d",
          actorTextColor:"#181715",
          actorLineColor:"#8b877d",
          signalColor:"#a64f31",
          signalTextColor:"#181715",
          labelBoxBkgColor:"#ffffff",
          labelBoxBorderColor:"#b85c3d",
          noteBkgColor:"#fff1cf",
          noteBorderColor:"#d9a441",
          noteTextColor:"#181715",
          activationBkgColor:"#fbeee8",
          activationBorderColor:"#b85c3d"
        },
        flowchart:{htmlLabels:false,curve:"linear",nodeSpacing:42,rankSpacing:52,padding:12},
        sequence:{showSequenceNumbers:true,actorMargin:56,messageMargin:42,noteMargin:14}
      });
      window.mermaid.run({querySelector:".mermaid"}).catch(()=>{
        // Preserve successfully rendered diagrams if only one block fails.
        mermaidBlocks
          .filter(block=>!block.querySelector("svg"))
          .forEach(block=>block.classList.add("mermaid-error"));
      });
    };
    script.onerror=()=>mermaidBlocks.forEach(block=>block.classList.add("mermaid-error"));
    document.head.appendChild(script);
  }
})();
