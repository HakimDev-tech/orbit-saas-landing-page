"use client";

import { useState } from "react";
import Link from "next/link";

const triggers = [
  "New customer signed up",
  "Support ticket tagged urgent",
  "Invoice marked overdue",
];

const actions = [
  "Assign owner & send Slack brief",
  "Open review task in queue",
  "Draft follow-up email for approval",
];

export default function BuilderPage() {
  const [name, setName] = useState("Customer onboarding handoff");
  const [trigger, setTrigger] = useState(triggers[0]);
  const [action, setAction] = useState(actions[0]);
  const [enabled, setEnabled] = useState(false);

  return (
    <main>
      <div className="concept-strip">
        <span>LOCAL-ONLY WORKFLOW PROTOTYPE</span>
        <span>NO EXTERNAL AUTOMATION IS EXECUTED</span>
      </div>

      <header className="nav-bar">
        <Link className="brand" href="/">
          <span className="brand-icon" aria-hidden="true">
            o
          </span>
          <span>
            orbit
            <small>WORKFLOW BUILDER</small>
          </span>
        </Link>
        <Link className="nav-cta" href="/">
          ← Back to Orbit
        </Link>
      </header>

      <section className="wrap builder-hero">
        <p className="eyebrow">● Interactive prototype</p>
        <h1 style={{ marginTop: 14 }}>
          Draft a workflow <em>locally.</em>
        </h1>
        <p>
          Configure a trigger, routing rule, and review step below to preview
          how Orbit models human-controlled automation. Everything stays in your
          browser.
        </p>
      </section>

      <section className="wrap builder-panel">
        <div className="builder-card">
          <div className="field">
            <label htmlFor="wf-name">Workflow name</label>
            <input
              id="wf-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="wf-trigger">Trigger event</label>
            <select
              id="wf-trigger"
              value={trigger}
              onChange={(e) => setTrigger(e.target.value)}
            >
              {triggers.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="wf-action">Action step</label>
            <select
              id="wf-action"
              value={action}
              onChange={(e) => setAction(e.target.value)}
            >
              {actions.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={() => setEnabled((v) => !v)}
          >
            {enabled ? "Pause prototype" : "Enable prototype"}
          </button>

          <div
            role="status"
            aria-live="polite"
            className={`status-box ${enabled ? "is-enabled" : ""}`}
          >
            {enabled
              ? `Prototype workflow enabled locally: "${name}"`
              : "Draft mode — local preview only. No data is transmitted."}
          </div>
        </div>

        <div className="builder-card">
          <p className="eyebrow" style={{ marginBottom: 18 }}>
            Live flow blueprint
          </p>
          <div className="flow-row">
            <span>01</span>
            <div>
              <b>Trigger</b>
              <small>{trigger}</small>
            </div>
            <em>Ready</em>
          </div>
          <div className="flow-row">
            <span>02</span>
            <div>
              <b>Action</b>
              <small>{action}</small>
            </div>
            <em>{enabled ? "Active" : "Draft"}</em>
          </div>
          <div className="flow-row" style={{ borderBottom: 0 }}>
            <span>03</span>
            <div>
              <b>Human approval</b>
              <small>Exceptions pause cleanly for owner review</small>
            </div>
            <em className="needs">Guarded</em>
          </div>
        </div>
      </section>
    </main>
  );
}
