import Link from "next/link";
import { AmbientShader } from "./components/ambient-shader";

export const metadata = { alternates: { canonical: "/" } };

const flows = [
  ["01", "New customer onboarding", "CUSTOMER SUCCESS", "Running"],
  ["02", "Weekly revenue digest", "OPERATIONS", "Scheduled"],
  ["03", "Support escalation", "SUPPORT", "Needs review"],
];

const features = [
  [
    "01",
    "Make the handoff automatic",
    "Connect the tools your team already uses and move information to the next person without another reminder.",
  ],
  [
    "02",
    "Keep the logic visible",
    "Every trigger, condition, and action stays readable, so the workflow remains understandable after it ships.",
  ],
  [
    "03",
    "Know what needs attention",
    "See successful runs, failed steps, and approvals in one place. Fix the exception instead of chasing the whole process.",
  ],
];

export default function Home() {
  return (
    <main id="top">
      <div className="concept-strip">
        <span>INDEPENDENT PRODUCT WEBSITE CONCEPT</span>
        <span>ILLUSTRATIVE UI · NOT A LIVE SERVICE</span>
      </div>

      <header className="nav-bar">
        <a className="brand" href="#top">
          <span className="brand-icon" aria-hidden="true">
            o
          </span>
          <span>
            orbit
            <small>WORKFLOWS, IN MOTION</small>
          </span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#platform">Platform</a>
          <a href="#how">How it works</a>
          <a href="#control">Control</a>
          <Link href="/builder">Workflow builder ↗</Link>
        </nav>
        <a className="nav-cta" href="#preview">
          Explore concept ↗
        </a>
      </header>

      <section className="hero">
        <AmbientShader />
        <div className="hero-grid wrap">
          <div>
            <p className="eyebrow">● Workflow orchestration for teams</p>
            <h1>
              Less chasing.
              <br />
              <em>More moving.</em>
            </h1>
            <p className="hero-lede">
              Turn recurring work into clear, dependable workflows — without
              losing sight of the people and decisions behind them.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#preview">
                See the workspace ↗
              </a>
              <Link className="ghost-button" href="/builder">
                Try workflow builder
              </Link>
            </div>
            <div className="hero-proof">
              <span>01 / CONNECT YOUR TOOLS</span>
              <span>02 / DEFINE THE FLOW</span>
              <span>03 / STAY IN CONTROL</span>
            </div>
          </div>

          <div className="product-stage" id="preview">
            <div className="stage-top">
              <span>ORBIT / WORKSPACE PREVIEW</span>
              <span>SAMPLE ENVIRONMENT</span>
            </div>
            <div className="app-body">
              <div className="app-toolbar">
                <div>
                  <small>WORKSPACE / OVERVIEW</small>
                  <strong>Good morning, Alex.</strong>
                </div>
                <span>MONDAY, 09:41</span>
              </div>

              <div className="app-stats">
                <div className="stat-box">
                  <small>ACTIVE FLOWS</small>
                  <strong>08</strong>
                  <em>Illustrative data</em>
                </div>
                <div className="stat-box">
                  <small>RUNS THIS WEEK</small>
                  <strong>186</strong>
                  <em>Illustrative data</em>
                </div>
                <div className="stat-box">
                  <small>NEEDS REVIEW</small>
                  <strong className="alert">02</strong>
                  <em>Illustrative data</em>
                </div>
              </div>

              <div className="list-head">
                <b>Your workflows</b>
                <Link href="/builder">
                  <small>OPEN BUILDER ↗</small>
                </Link>
              </div>
              {flows.map(([n, t, tag, state]) => (
                <div className="flow-row" key={n}>
                  <span>{n}</span>
                  <div>
                    <b>{t}</b>
                    <small>{tag}</small>
                  </div>
                  <em className={state === "Needs review" ? "needs" : ""}>
                    {state}
                  </em>
                </div>
              ))}
              <div className="app-foot">
                <span>PREVIEW DATA ONLY</span>
                <span>ORBIT CONCEPT / 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="platform">
        <div className="wrap">
          <div className="section-label">
            <span>01 / THE PROBLEM</span>
            <span>WHEN WORK LIVES IN TOO MANY PLACES</span>
          </div>
          <div className="manifesto-grid">
            <h2>
              Your team shouldn&apos;t
              <br />
              have to remember
              <br />
              every next step.
            </h2>
            <div>
              <h3>The work between tools is still work.</h3>
              <p>
                Someone copies the details. Someone checks the status. Someone
                sends the follow-up. Orbit is imagined as the connective layer
                that makes those handoffs explicit, repeatable, and easier to
                oversee.
              </p>
              <a href="#how">See the operating model ↗</a>
            </div>
          </div>
        </div>
      </section>

      <section className="features" id="how">
        <div className="wrap">
          <div className="section-label dark">
            <span>02 / THE PLATFORM</span>
            <span>FROM TRIGGER TO OUTCOME</span>
          </div>
          <div className="features-head">
            <h2>
              Build a system
              <br />
              <em>your team can trust.</em>
            </h2>
            <p>
              Automation should remove friction, not create a new black box.
              Orbit keeps the sequence visible and important decisions close to
              the people responsible for them.
            </p>
          </div>
          <div className="feature-grid">
            {features.map(([n, t, d]) => (
              <article className="feature-card" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <small>ORBIT / CORE CAPABILITY</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="workflow-band">
        <div className="wrap">
          <p className="eyebrow">A simple operating model</p>
          <h2 style={{ marginTop: 12 }}>
            One clear path
            <br />
            <em>from signal to done.</em>
          </h2>
          <div className="steps">
            <div className="step-card">
              <b>01</b>
              <strong>Trigger</strong>
              <small>An event starts the flow.</small>
            </div>
            <div className="step-card">
              <b>02</b>
              <strong>Route</strong>
              <small>Rules decide what happens.</small>
            </div>
            <div className="step-card">
              <b>03</b>
              <strong>Review</strong>
              <small>People handle exceptions.</small>
            </div>
            <div className="step-card">
              <b>04</b>
              <strong>Complete</strong>
              <small>The outcome is recorded.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="control" id="control">
        <div className="wrap control-grid">
          <div>
            <p className="eyebrow">03 / Control &amp; visibility</p>
            <h2 style={{ marginTop: 12 }}>
              Automation with
              <br />
              <em>the lights on.</em>
            </h2>
          </div>
          <div>
            <p>
              Useful automation is observable. A team should understand what
              ran, why a step failed, and where a human decision is required.
            </p>
            <ul>
              <li>✓ Readable workflow steps</li>
              <li>✓ Clear run and exception states</li>
              <li>✓ Human review where it matters</li>
              <li>✓ Ownership that does not disappear</li>
            </ul>
            <small>
              Proposed product principles for this concept — not claims about a
              functioning service.
            </small>
          </div>
        </div>
      </section>

      <section className="closing">
        <div className="wrap">
          <p className="eyebrow">Orbit / Workflows, in motion</p>
          <h2 style={{ marginTop: 12 }}>
            Give good work
            <br />
            a clearer way <em>forward.</em>
          </h2>
          <p>
            An independent B2B SaaS website concept exploring workflow
            orchestration, product storytelling, and interface design.
          </p>
          <a
            className="primary-button"
            href="https://hakimtech.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Meet the studio behind the concept ↗
          </a>
        </div>
      </section>

      <footer className="footer wrap">
        <div className="footer-top">
          <a className="brand" href="#top">
            <span className="brand-icon" aria-hidden="true">
              o
            </span>
            <span>
              orbit
              <small>WORKFLOWS, IN MOTION</small>
            </span>
          </a>
          <span className="footer-note">
            Independent product website concept · No live product or customer data.
          </span>
          <a
            className="footer-credit"
            href="https://hakimtech.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            A website concept by HK Labs ↗
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ORBIT CONCEPT</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
