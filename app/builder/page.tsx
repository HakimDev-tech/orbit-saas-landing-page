"use client";

import { useState } from "react";
import Link from "next/link";

const library = [
  "Enrich company profile",
  "Assign an owner",
  "Send a notification",
  "Request human approval",
  "Create a follow-up task",
  "Post a team update",
];

export default function Builder() {
  const [name, setName] = useState("New customer handoff");
  const [steps, setSteps] = useState([
    "New form response",
    "Enrich company profile",
    "Request human approval",
  ]);
  const [choice, setChoice] = useState(library[0]);
  const [saved, setSaved] = useState(false);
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
            <small>WORKFLOWS, IN MOTION</small>
          </span>
        </Link>
        <Link className="nav-cta" href="/">
          ← Back to Orbit overview
        </Link>
      </header>

      <section className="wrap builder-hero">
        <p className="eyebrow">● ORBIT / INTERACTIVE CONCEPT</p>
        <h1 style={{ marginTop: 14 }}>
          Make the steps <em>make sense.</em>
        </h1>
        <p>
          Arrange a workflow, add a human checkpoint, and save a local draft.
          This is an in-browser product demonstration; nothing is sent to a
          server.
        </p>
      </section>

      <section className="wrap builder-panel">
        <div className="builder-card">
          <div className="stage-top" style={{ padding: "0 0 16px", marginBottom: 18 }}>
            <span>WORKFLOW DESIGNER / LOCAL DRAFT</span>
            <span style={{ color: "var(--emerald)" }}>● SESSION ONLY</span>
          </div>

          <div className="field">
            <label htmlFor="workflow-name">WORKFLOW NAME</label>
            <input
              id="workflow-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
                setEnabled(false);
              }}
            />
          </div>

          <div className="builder-sequence-head">
            <span>SEQUENCE</span>
            <span>{steps.length} STEPS</span>
          </div>

          <div className="builder-sequence">
            {steps.map((step, i) => (
              <div className="builder-step" key={`${step}-${i}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <small>
                  {i === 0
                    ? "TRIGGER"
                    : step.toLowerCase().includes("approval")
                      ? "APPROVAL"
                      : "ACTION"}
                </small>
                <strong>{step}</strong>
                <button
                  type="button"
                  aria-label={`Remove ${step}`}
                  onClick={() => {
                    setSteps((s) => s.filter((_, j) => j !== i));
                    setSaved(false);
                    setEnabled(false);
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="builder-add">
            <select
              aria-label="Choose a workflow step"
              value={choice}
              onChange={(e) => setChoice(e.target.value)}
            >
              {library.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <button
              type="button"
              className="ghost-button"
              onClick={() => {
                setSteps((s) => [...s, choice]);
                setSaved(false);
                setEnabled(false);
              }}
            >
              ＋ Add step
            </button>
          </div>

          <div className="builder-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => {
                setSaved(true);
                setEnabled(false);
              }}
              disabled={!name.trim() || steps.length === 0}
            >
              Save local draft
            </button>
            <button
              type="button"
              className="ghost-button"
              onClick={() => setEnabled((v) => !v)}
              disabled={!saved}
            >
              {enabled ? "Pause prototype" : "Enable prototype"}
            </button>
          </div>

          {saved && (
            <p
              className={`status-box ${enabled ? "is-enabled" : ""}`}
              role="status"
              aria-live="polite"
            >
              {enabled
                ? "Prototype workflow enabled in this browser session. No external automation runs."
                : "Draft saved in this page session only. No backend is connected."}
            </p>
          )}
        </div>

        <aside className="builder-card builder-aside">
          <p className="eyebrow">DESIGN PRINCIPLES</p>
          <h2>
            Visible by <em>default.</em>
          </h2>
          <ul>
            <li>
              <b>01</b>
              <span>Every step has a clear purpose.</span>
            </li>
            <li>
              <b>02</b>
              <span>Exceptions return to a person.</span>
            </li>
            <li>
              <b>03</b>
              <span>Nothing runs without an explicit action.</span>
            </li>
          </ul>
          <div className="builder-note">
            <small>HUMAN CHECKPOINT</small>
            <p>
              Approval steps represent a pause for human review before the next
              action in a real workflow.
            </p>
          </div>
        </aside>
      </section>

      <footer className="footer wrap">
        <div className="footer-top">
          <span>ORBIT · INTERACTIVE PRODUCT CONCEPT</span>
          <a
            className="footer-credit"
            href="https://hakimtech.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            A website concept by HK Labs ↗
          </a>
        </div>
      </footer>
    </main>
  );
}
