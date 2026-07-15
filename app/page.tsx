import TopNav from "./TopNav";
import {
  SECTIONS,
  KPIS,
  BOTTOM_LINE,
  AMJ_REVIEW,
  AMJ_METRICS,
  DIAGNOSIS,
  PRIORITIES,
  PORTFOLIO,
  CHANNELS,
  SELLING_NOTE,
  CLOSING,
} from "./content";

function SectionHead({ index, title }: { index: number; title: string }) {
  return (
    <div className="sec-head">
      <span className="sec-num">{index}</span>
      <h2>{title}</h2>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <TopNav />

      {/* ── Hero ── */}
      <header className="hero">
        <div className="hero-inner">
          <p className="eyebrow">WisdmLabs Services Division · Board Confidential</p>
          <h1>AMJ 2026 Review &amp; JAS 2026 Execution Plan</h1>
          <div className="meta">
            <span className="pill">Board Update</span>
            <span>14 July 2026</span>
            <span>·</span>
            <span>Written leave-behind</span>
          </div>
        </div>
      </header>

      {/* ── KPI strip ── */}
      <div className="kpis">
        {KPIS.map((k, i) => (
          <div className="kpi" key={i}>
            <div className="val">
              {k.val}
              {"down" in k && k.down ? <span className="down"> {k.down}</span> : null}
            </div>
            <div className="lbl">{k.lbl}</div>
          </div>
        ))}
      </div>

      <main>
        {/* 1 — Bottom line */}
        <section id={SECTIONS[0].id} className="block">
          <SectionHead index={1} title={SECTIONS[0].title} />
          <ul className="bullets">
            {BOTTOM_LINE.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>

        {/* 2 — AMJ review */}
        <section id={SECTIONS[1].id} className="block">
          <SectionHead index={2} title={SECTIONS[1].title} />
          {AMJ_REVIEW.map((p, i) => (
            <p className="lead-para" key={i}>
              <span className="lead">{p.lead} </span>
              {p.text}
            </p>
          ))}
          <div className="kpis" style={{ margin: "22px 0 0", padding: 0, gridTemplateColumns: "repeat(4, 1fr)" }}>
            {AMJ_METRICS.map((m, i) => (
              <div className="kpi" key={i}>
                <div className="val">
                  {m.val}{" "}
                  <span className="down" style={{ color: "#2f7d45" }}>
                    {m.delta}
                  </span>
                </div>
                <div className="lbl">{m.lbl}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 3 — Diagnosis */}
        <section id={SECTIONS[2].id} className="block">
          <SectionHead index={3} title={SECTIONS[2].title} />
          <div className="cards">
            {DIAGNOSIS.map((d, i) => (
              <div className="card" key={i}>
                <h4>{d.label}</h4>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4 — Priorities */}
        <section id={SECTIONS[3].id} className="block">
          <SectionHead index={4} title={SECTIONS[3].title} />
          {PRIORITIES.map((pr, i) => (
            <div className="priority" key={i}>
              <div className="priority-head">
                <span className="priority-tag">{pr.tag}</span>
                <h3>{pr.title}</h3>
              </div>
              {pr.fields.map((f, j) => (
                <div className="field" key={j}>
                  <div className="k">{f.k}</div>
                  <div className="v">{f.v}</div>
                </div>
              ))}
            </div>
          ))}
        </section>

        {/* 5 — Portfolio */}
        <section id={SECTIONS[4].id} className="block">
          <SectionHead index={5} title={SECTIONS[4].title} />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Use case</th>
                  <th>JAS role</th>
                  <th>Evidence</th>
                  <th>Key constraint</th>
                  <th>JAS action</th>
                  <th>Success signal</th>
                </tr>
              </thead>
              <tbody>
                {PORTFOLIO.map((r, i) => (
                  <tr key={i}>
                    <td className="usecase-name">{r.useCase}</td>
                    <td>
                      <span className={`rolechip ${r.roleClass}`}>{r.role}</span>
                    </td>
                    <td>{r.evidence}</td>
                    <td>{r.constraint}</td>
                    <td>{r.action}</td>
                    <td>{r.signal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6 — Channels */}
        <section id={SECTIONS[5].id} className="block">
          <SectionHead index={6} title={SECTIONS[5].title} />
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Channel</th>
                  <th>What changes from AMJ</th>
                  <th>JAS delivery and timing</th>
                  <th>Adjustment / stop rule</th>
                </tr>
              </thead>
              <tbody>
                {CHANNELS.map((c, i) => (
                  <tr key={i}>
                    <td className="channel-name">{c.channel}</td>
                    <td>{c.change}</td>
                    <td>{c.delivery}</td>
                    <td>{c.stopRule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="note">
            <span className="k">{SELLING_NOTE.lead} </span>
            {SELLING_NOTE.text}
          </div>
        </section>

        {/* 7 — Closing */}
        <section id={SECTIONS[6].id} className="block">
          <SectionHead index={7} title={SECTIONS[6].title} />
          <div className="closing">
            <h2>Closing statement</h2>
            <p>
              <span className="lead">{CLOSING.lead} </span>
              {CLOSING.text}
            </p>
          </div>
        </section>
      </main>

      <footer className="page-foot">
        <span className="confidential">Board Confidential</span>
        <span>WisdmLabs Services Division · Board update · 14 July 2026</span>
      </footer>
    </>
  );
}
