import { useEffect, useMemo, useState } from "react";

type Media = { src: string; label: string; alt: string };
type Project = {
  id: string; title: string; category: string; status: string; year: string;
  summary: string; overview: string; problem: string; approach: string;
  contribution: string; proof: string[]; stack: string[]; repo?: string; media: Media[];
};

const projects: Project[] = [
  {
    id: "01", title: "M.O.V.E.R.", category: "Embedded systems / environmental automation",
    status: "RESEARCH SYSTEM", year: "2026",
    summary: "An automated four-zone moisture regulation system designed for vermicomposting environments.",
    overview: "M.O.V.E.R. (MOisture Vermicompost Environment Regulator) is an Arduino-based automated moisture regulation system developed to maintain moisture conditions in vermicomposting environments.",
    problem: "Manual moisture monitoring can lead to inconsistent watering and uneven moisture distribution, potentially affecting earthworm survival and composting efficiency.",
    approach: "A four-zone automated irrigation system using capacitive moisture sensors, Arduino Uno, ESP32, relay modules, and solenoid valves. The system monitors moisture levels and regulates water distribution using predefined thresholds, with Wi-Fi monitoring capabilities.",
    contribution: "Lead Developer & Systems Engineer. Personally completed approximately 98% of the project work, including system architecture, hardware integration, embedded programming, experimentation, data analysis, and research documentation.",
    proof: ["1st Place — DSTF Research", "3rd Place Overall — 5th Robolution", "DOST-TAPI Choice Award", "Recorded study result: 100% earthworm survival in the automated treatment compared with 85.9% under manual care."],
    stack: ["Arduino IDE", "Arduino Uno", "ESP32", "Embedded C/C++", "Capacitive moisture sensors", "Relay modules", "Solenoid valves", "IoT"],
    media: [
      {src:"/portfolio-showcase/mover/media/received_1190160857312965.jpeg",label:"System prototype",alt:"M.O.V.E.R. moisture regulation system prototype"},
      {src:"/portfolio-showcase/mover/media/IMG20261212065706.jpg",label:"Prototype setup",alt:"M.O.V.E.R. prototype setup"},
      {src:"/portfolio-showcase/mover/media/Screenshot_2026-11-30-22-29-29-89_99c04817c0de5652397fc8b56c3b3817.jpg",label:"Monitoring dashboard",alt:"M.O.V.E.R. monitoring dashboard"},
      {src:"/portfolio-showcase/mover/media/received_1586146290205978.jpeg",label:"Recognition",alt:"M.O.V.E.R. project recognition"},
      {src:"/portfolio-showcase/mover/media/received_2539348766555398.jpeg",label:"Award ceremony",alt:"Robotics competition award ceremony"}
    ]
  },
  {
    id: "02", title: "Pocket Budget", category: "Mobile application", status: "APPLICATION", year: "2026",
    summary: "A local-first budgeting app for tracking spending and managing a personal budget.",
    overview: "An Android budgeting application built around making everyday expense tracking available without a constant network connection.",
    problem: "Budgeting tools are less useful when recording an expense depends on connectivity or when personal financial entries must be sent to a remote service.",
    approach: "A web-based interface packaged for Android with Capacitor. The project is designed around local data handling and backup support.",
    contribution: "Individual implementation details are intentionally not published in this edition until the source repository and delivered modules have been reconciled.",
    proof: ["Android application packaging with Capacitor 6", "Local-first data handling is a core design goal"],
    stack: ["HTML", "CSS", "JavaScript", "Capacitor 6"],
    repo: "https://github.com/zoidabyte/Budgetting-App-p",
    media: [
      {src:"/portfolio-showcase/pocket-budget/media/Safe%20to%20spend%20(4%205)@2x.png",label:"Safe to spend",alt:"Pocket Budget safe-to-spend overview"},
      {src:"/portfolio-showcase/pocket-budget/media/Wallets%20(4%205)@2x.png",label:"Wallets",alt:"Pocket Budget wallet and balance management"}
    ]
  },
  {
    id: "03", title: "FLOODNAV 2.0", category: "Robotics / disaster resilience", status: "ROBOTICS PLATFORM", year: "2026",
    summary: "A disaster-resilience robotics project combining a control interface with sensing and situational data.",
    overview: "A disaster-resilience robotics project with a software dashboard for interacting with the platform and viewing system information.",
    problem: "Disaster-response environments can be difficult to assess directly. A remotely operated platform can help keep an operator connected to the device and available sensor information.",
    approach: "The project repository includes a Python/Flask dashboard and control, camera, GPS, and sensor-telemetry components. Exact capabilities depend on the tested hardware configuration.",
    contribution: "Individual subsystems and implementation scope are intentionally left unclaimed in this edition pending a source-level contribution review.",
    proof: ["Promising Technology for Disaster Resilience — 5th Robolution Manila: Robotics and Automation Competition 2026"],
    stack: ["Python", "Flask", "Camera streaming", "GPS", "Sensor telemetry", "Robotics integration"],
    media: [
      {src:"/portfolio-showcase/floodnav/media/received_1140611098589943.jpeg",label:"Prototype",alt:"FLOODNAV robotics prototype"},
      {src:"/portfolio-showcase/floodnav/media/IMG20261218192816.jpg",label:"Field image",alt:"Additional FLOODNAV prototype photograph"}
    ]
  },
  {
    id: "04", title: "Computer Laboratory Inventory System", category: "Web application / inventory", status: "WEB SYSTEM", year: "2025–26",
    summary: "A computer-laboratory inventory system focused on organizing equipment records and inventory workflows.",
    overview: "A web-based system concept for managing computer laboratory inventory information.",
    problem: "Laboratory equipment records become difficult to maintain when information is distributed across manual records and disconnected workflows.",
    approach: "The project is presented at the system level only. Specific implemented screens, integrations, and data flows require confirmation against the original source before being claimed.",
    contribution: "Individual implementation scope is not asserted in this edition because the available case-study record does not establish exact ownership of modules.",
    proof: ["Project included in the original portfolio case-study set. No unsupported performance or deployment claims are made here."],
    stack: ["Web application", "Inventory workflow"],
    media: []
  },
  {
    id: "05", title: "Science Laboratories Administration Website", category: "Web application / administration", status: "WEB SYSTEM", year: "2025–26",
    summary: "A website project intended to support science-laboratory administration workflows.",
    overview: "A web-based administration project for organizing science-laboratory information and workflows.",
    problem: "Administrative information can become fragmented when records and processes are handled through separate manual channels.",
    approach: "The project is presented conservatively. Specific screens, Firebase services, data models, and implemented flows require source verification before publication.",
    contribution: "Individual implementation scope is not asserted in this edition because the available case-study record does not establish exact ownership of modules.",
    proof: ["Project included in the original portfolio case-study set. No unsupported implementation or deployment claims are made here."],
    stack: ["Web application", "Administration workflows"],
    media: []
  },
  {
    id: "06", title: "Bench", category: "Product concept / interface design", status: "CONCEPT", year: "2026",
    summary: "A product and interface concept exploring records, tasks, parts, and build-planning workflows.",
    overview: "Bench is a product and interface concept built around organizing work, records, tasks, and parts in a structured workspace.",
    problem: "Project work can become fragmented across task lists, build notes, records, and asset tracking.",
    approach: "The available portfolio media documents brand identity, planning, timeline, locker, records, and task-interface explorations. This edition does not present proposed screens as a shipped product.",
    contribution: "The project is represented as a concept and interface-design effort. Further implementation claims are withheld pending confirmation of prototype status and completed functionality.",
    proof: ["Concept and interface exploration documented through the supplied design media."],
    stack: ["Interface design", "Workflow design", "Product concept"],
    media: [
      {src:"/portfolio-showcase/bench/media/Main@2x.png",label:"Overview",alt:"Bench product overview"},
      {src:"/portfolio-showcase/bench/media/Brand@2x.png",label:"Brand identity",alt:"Bench brand identity"},
      {src:"/portfolio-showcase/bench/media/DeskLater@2x.png",label:"Build planning",alt:"Bench build planning workspace"},
      {src:"/portfolio-showcase/bench/media/DeskTimeline@2x.png",label:"Timeline",alt:"Bench project timeline"},
      {src:"/portfolio-showcase/bench/media/IgBrand.png",label:"Social branding",alt:"Bench social branding visual"},
      {src:"/portfolio-showcase/bench/media/Locker@2x.png",label:"Parts locker",alt:"Bench parts locker interface"},
      {src:"/portfolio-showcase/bench/media/Records@2x.png",label:"Records",alt:"Bench records interface"},
      {src:"/portfolio-showcase/bench/media/Tasks@2x.png",label:"Tasks",alt:"Bench task management interface"}
    ]
  }
];

function App() {
  const [active, setActive] = useState<Project | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [tab, setTab] = useState<"overview"|"specs">("overview");
  const [menu, setMenu] = useState(false);
  const activeMedia = active?.media[mediaIndex];

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight" && active.media.length) setMediaIndex(i => (i + 1) % active.media.length);
      if (e.key === "ArrowLeft" && active.media.length) setMediaIndex(i => (i - 1 + active.media.length) % active.media.length);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active]);

  const open = (p: Project) => { setActive(p); setMediaIndex(0); setTab("overview"); };
  const nav = useMemo(() => [["#about","Profile"],["#work","Projects"],["#capabilities","Capabilities"],["#contact","Contact"]], []);

  return <div className="site-shell">
    <div className="topline"><span>ZW / ENGINEERING PORTFOLIO</span><span>FIELD MANUAL <b>REV. 02</b></span></div>
    <header className="site-header">
      <a className="brand" href="#top" aria-label="Zoidabyte home"><span className="brand-mark">Z</span><span>ZOIDABYTE<small>INDEPENDENT SYSTEMS / PH</small></span></a>
      <button className="menu-toggle" onClick={() => setMenu(v=>!v)} aria-expanded={menu} aria-label="Toggle navigation">☰</button>
      <nav className={menu?"nav-open":""}>{nav.map(([href,label])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}</nav>
      <a className="header-index" href="https://github.com/zoidabyte" target="_blank" rel="noreferrer">GITHUB ↗</a>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-grid"></div>
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot"></span> ENGINEERING / ROBOTICS / SOFTWARE</p>
          <h1>BUILD.<br/><em>TEST.</em><br/>REFINE.</h1>
          <p className="hero-lede">Turning hard real-world problems into working hardware and software.</p>
          <div className="hero-actions"><a className="button-primary" href="#work">EXPLORE SELECTED WORK <span>↘</span></a><a className="text-link" href="#contact">CONTACT / 01</a></div>
        </div>
        <div className="hero-plate">
          <div className="plate-head"><span>FIELD NOTE / 001</span><span>STATUS: ACTIVE</span></div>
          <div className="plate-art"><div className="crosshair c1"></div><div className="crosshair c2"></div><div className="plate-circle"><span>ZW</span></div><div className="plate-orbit"></div><span className="coord coord-a">14° N</span><span className="coord coord-b">121° E</span><span className="plate-caption">SYSTEMS<br/>IN MOTION</span></div>
          <div className="plate-foot"><span>DESIGN / BUILD / VALIDATE</span><span>01—06</span></div>
        </div>
        <div className="hero-bottom"><span>01 / PROFILE</span><span>HARDWARE MEETS SOFTWARE</span><span>SCROLL TO INSPECT ↓</span></div>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-label"><span>01</span> PROFILE / OVERVIEW</div>
        <div className="intro-grid"><h2>Engineering across<br/><i>the whole system.</i></h2><div><p className="large-copy">I work across robotics research, embedded systems, and software development — connecting physical devices with the interfaces and tools that make them useful.</p><p className="muted-copy">From sensing and control to dashboards and workflow software, my focus is on building systems that solve practical problems and can be examined, tested, and improved.</p></div></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-label"><span>02</span> PROJECT INDEX / 01—06</div>
        <div className="section-heading"><div><h2>Selected <i>work.</i></h2><p>Six projects. Different constraints. One consistent approach: make the system understandable, then make it work.</p></div><span className="index-stamp">06<br/><small>PROJECTS</small></span></div>
        <div className="project-grid">
          {projects.map((p)=><button className="project-card" key={p.id} onClick={()=>open(p)} aria-label={`Open ${p.title} case study`}>
            <div className="card-media">
              {p.media[0] ? <img src={p.media[0].src} alt={p.media[0].alt} loading="lazy"/> : <div className="abstract-art"><span>{p.id}</span><b>{p.status}</b><i>NO IMAGE / SOURCE NOT PROVIDED</i></div>}
              <span className="card-id">PROJECT / {p.id}</span><span className="card-open">↗</span>
            </div>
            <div className="card-body"><div className="card-meta"><span>{p.category}</span><span>{p.year}</span></div><h3>{p.title}</h3><p>{p.summary}</p><div className="card-foot"><span>{p.stack.slice(0,3).join(" / ")}</span><span>INSPECT ↗</span></div></div>
          </button>)}
        </div>
      </section>

      <section className="capabilities section-wrap" id="capabilities">
        <div className="section-label"><span>03</span> CAPABILITIES / TOOLING</div>
        <div className="cap-grid"><h2>Tools are<br/><i>means, not ends.</i></h2><div className="cap-list">
          <div><span>01 / SOFTWARE</span><p>TypeScript · JavaScript · Python · C · C++ · Java</p></div>
          <div><span>02 / EMBEDDED & ROBOTICS</span><p>Arduino · ESP32 · Raspberry Pi · OpenCV · Flask · Sensor integration</p></div>
          <div><span>03 / WEB & CLOUD</span><p>React · Vite · Firebase · Firestore · Vercel</p></div>
          <div><span>04 / DESIGN & 3D</span><p>Blender · Tinkercad · Unity · Roblox Studio · Canva</p></div>
        </div></div>
      </section>

      <section className="contact section-wrap" id="contact">
        <div className="section-label"><span>04</span> CONTACT / OPEN CHANNEL</div>
        <div className="contact-panel"><div><p className="eyebrow">HAVE A SYSTEM TO BUILD?</p><h2>Let's make<br/><i>it work.</i></h2></div><div className="contact-links"><a href="mailto:zoiduuusss@gmail.com">EMAIL ↗<small>zoiduuusss@gmail.com</small></a><a href="https://github.com/zoidabyte" target="_blank" rel="noreferrer">GITHUB ↗<small>github.com/zoidabyte</small></a><a href="https://www.instagram.com/ei.sinnnn/" target="_blank" rel="noreferrer">INSTAGRAM ↗<small>@ei.sinnnn</small></a><a href="https://x.com/zoid_v1" target="_blank" rel="noreferrer">X ↗<small>@zoid_v1</small></a></div></div>
      </section>
    </main>
    <footer><span>© {new Date().getFullYear()} ZOIDABYTE</span><span>DESIGNED AS A FIELD MANUAL / BUILT FOR THE REAL WORLD</span><a href="#top">BACK TO TOP ↑</a></footer>

    {active && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setActive(null);}}>
      <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <header className="modal-head"><div><span>PROJECT / {active.id}</span><b>{active.title}</b></div><div className="modal-controls"><button onClick={()=>{const i=projects.findIndex(p=>p.id===active.id);open(projects[(i+projects.length-1)%projects.length]);}} aria-label="Previous project">←</button><button onClick={()=>{const i=projects.findIndex(p=>p.id===active.id);open(projects[(i+1)%projects.length]);}} aria-label="Next project">→</button><button onClick={()=>setActive(null)} aria-label="Close dialog">×</button></div></header>
        <div className="modal-layout">
          <aside className="modal-media">
            <div className="main-image">{activeMedia ? <img src={activeMedia.src} alt={activeMedia.alt}/> : <div className="abstract-art"><span>{active.id}</span><b>{active.status}</b><i>NO IMAGE / SOURCE NOT PROVIDED</i></div>}<span className="image-label">{activeMedia?.label ?? "PROJECT RECORD"}</span>
              {active.media.length>1 && <><button className="image-prev" onClick={()=>setMediaIndex(i=>(i-1+active.media.length)%active.media.length)} aria-label="Previous image">←</button><button className="image-next" onClick={()=>setMediaIndex(i=>(i+1)%active.media.length)} aria-label="Next image">→</button></>}
            </div>
            {active.media.length>0 && <div className="thumbs">{active.media.map((m,i)=><button className={i===mediaIndex?"selected":""} key={m.src} onClick={()=>setMediaIndex(i)} aria-label={`Show ${m.label}`}><img src={m.src} alt=""/><span>{String(i+1).padStart(2,"0")}</span></button>)}</div>}
            <div className="media-caption"><span>MEDIA INDEX</span><span>{String(active.media.length).padStart(2,"0")} ITEMS</span></div>
          </aside>
          <div className="modal-content">
            <div className="modal-kicker"><span>{active.category}</span><span>{active.status}</span></div>
            <h2 id="modal-title">{active.title}</h2><p className="modal-summary">{active.summary}</p>
            <div className="tab-switch" role="tablist" aria-label="Project detail view"><button className={tab==="overview"?"active":""} onClick={()=>setTab("overview")} role="tab" aria-selected={tab==="overview"}>OVERVIEW</button><button className={tab==="specs"?"active":""} onClick={()=>setTab("specs")} role="tab" aria-selected={tab==="specs"}>SPECS / EVIDENCE</button></div>
            {tab==="overview" ? <div className="detail-sections"><Detail n="01" title="The problem" text={active.problem}/><Detail n="02" title="Approach & implementation" text={active.approach}/><Detail n="03" title="Contribution" text={active.contribution}/></div> : <div className="detail-sections"><div className="detail-block"><span>04 / VERIFIED RECORD</span><ul>{active.proof.map(x=><li key={x}>{x}</li>)}</ul></div><div className="detail-block"><span>05 / TECHNOLOGIES & TOOLS</span><div className="chips">{active.stack.map(x=><b key={x}>{x}</b>)}</div></div></div>}
            {active.repo && <a className="repo-link" href={active.repo} target="_blank" rel="noreferrer">OPEN REPOSITORY ↗</a>}
          </div>
        </div>
      </section>
    </div>}
  </div>;
}

function Detail({n,title,text}:{n:string;title:string;text:string}) {
  return <div className="detail-block"><span>{n} / {title.toUpperCase()}</span><p>{text}</p></div>;
}

export default App;
