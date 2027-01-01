const divisions = [
  { name: "Technology and SaaS", detail: "Digital products, platforms and engineering", status: "Foundation" },
  { name: "Mobility and Transportation", detail: "Mobility services and transportation ventures", status: "Foundation" },
  { name: "Consumer Products and Services", detail: "Consumer-facing products and services", status: "Planned" },
  { name: "Research and New Ventures", detail: "Research, opportunities and venture exploration", status: "Planned" }
];

const priorities = [
  "Establish secure identity and access management",
  "Create the corporate and division data model",
  "Introduce auditable executive decision workflows"
];

export default function HomePage() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">P</span><span>PSM <b>AI COMPANY</b></span></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active" href="#overview">◫ <span>Executive overview</span></a>
        <a className="nav-item" href="#divisions">▦ <span>Business divisions</span></a>
        <a className="nav-item" href="#priorities">◎ <span>Strategic priorities</span></a>
        <div className="sidebar-note"><span className="status-dot" /> Phase 1 · Secure core</div>
      </aside>

      <section className="main-panel" id="overview">
        <header className="topbar">
          <div><div className="eyebrow">CORPORATE WORKSPACE</div><h1>Executive command centre</h1></div>
          <div className="chairman-chip"><span className="avatar">C</span><span><b>Chairman’s office</b><small>Human authority · Advisory AI</small></span></div>
        </header>

        <section className="welcome">
          <div>
            <div className="eyebrow light">PSM AI COMPANY</div>
            <h2>One company.<br />Many capabilities.</h2>
            <p>A unified operating foundation for coordinating specialist teams, business divisions and corporate intelligence — with every important decision remaining under human authority.</p>
          </div>
          <div className="welcome-symbol" aria-hidden="true">✳</div>
        </section>

        <section className="section-heading"><div><div className="eyebrow">ORGANIZATION</div><h2>Business divisions</h2></div><span className="muted">4 initial divisions</span></section>
        <div className="division-grid" id="divisions">
          {divisions.map((division, index) => (
            <article className="division-card" key={division.name}>
              <div className="division-top"><span className="division-number">0{index + 1}</span><span className={division.status === "Foundation" ? "pill active-pill" : "pill"}>{division.status}</span></div>
              <h3>{division.name}</h3><p>{division.detail}</p>
            </article>
          ))}
        </div>

        <section className="section-heading priorities-heading" id="priorities"><div><div className="eyebrow">PHASE 1 DELIVERY</div><h2>Foundation priorities</h2></div><span className="muted">In planning</span></section>
        <div className="priority-list">
          {priorities.map((item, index) => <div className="priority-row" key={item}><span>{String(index + 1).padStart(2, "0")}</span><p>{item}</p><b>›</b></div>)}
        </div>
        <footer>PSM AI COMPANY <span>·</span> AI supports decisions. People retain authority.</footer>
      </section>
    </main>
  );
}
