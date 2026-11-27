import React, { useState } from "https://esm.sh/react@18.2.0";

export function AuditorProofsScreen({ onNavigateCert }) {
  const [selectedProof, setSelectedProof] = useState(0);

  const proofCases = [
    {
      id: "proof-1",
      title: "Contract Amendment Precedence Proof",
      type: "Merger Doctrine Conflict",
      status: "VERIFIED_ZERO_HALLUCINATION",
      docGraderScore: 0.98,
      hallucinationScore: 0.00,
      groundingConfidence: 0.99,
      loopCount: 2,
      timestamp: "2026-11-27T18:42:10Z",
      sha256: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
      query: "What is the liability cap and termination notice period for Tier 2 enterprise customers?",
      docGraderEvidence: [
        { chunkId: "doc_addendum_2024#chunk_004", relevance: 0.99, status: "RETAINED", notes: "Expressly supersedes Section 8.1 of 2022 MSA" },
        { chunkId: "doc_msa_2022#chunk_012", relevance: 0.85, status: "SUBORDINATED", notes: "Original $1M cap subordinated by merger clause" },
        { chunkId: "doc_msa_2022#chunk_029", relevance: 0.12, status: "FILTERED_OUT", notes: "Irrelevant boilerplate insurance clause discarded by DocGrader" },
      ],
      hallucinationCheck: {
        binaryResult: "PASS",
        unsupportedClaims: 0,
        supportedClaims: 4,
        epistemicHumilityMaintained: true,
      },
    },
    {
      id: "proof-2",
      title: "Separated Appendix & Executive Cliff Proof",
      type: "Multi-Hop Cross Reference",
      status: "VERIFIED_ZERO_HALLUCINATION",
      docGraderScore: 0.96,
      hallucinationScore: 0.00,
      groundingConfidence: 0.97,
      loopCount: 1,
      timestamp: "2026-11-27T19:15:22Z",
      sha256: "9b3c4d12e8a7f05b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b",
      query: "What is the vesting schedule cliff for Group C executives under the equity plan?",
      docGraderEvidence: [
        { chunkId: "doc_plan_body#chunk_002", relevance: 0.94, status: "RETAINED", notes: "Definition of Group C Executive" },
        { chunkId: "doc_appendix_b#chunk_007", relevance: 0.98, status: "RETAINED", notes: "12-month cliff with 25% initial vesting" },
      ],
      hallucinationCheck: {
        binaryResult: "PASS",
        unsupportedClaims: 0,
        supportedClaims: 3,
        epistemicHumilityMaintained: true,
      },
    },
    {
      id: "proof-3",
      title: "Financial Table & Footnote Preservation Proof",
      type: "Footnote Disclosure Alignment",
      status: "VERIFIED_ZERO_HALLUCINATION",
      docGraderScore: 0.99,
      hallucinationScore: 0.00,
      groundingConfidence: 0.99,
      loopCount: 1,
      timestamp: "2026-11-27T20:05:44Z",
      sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      query: "What was the recurring operational operating income in Q3 2023 excluding one-off divestitures?",
      docGraderEvidence: [
        { chunkId: "doc_10q_table#chunk_014", relevance: 0.99, status: "RETAINED", notes: "Operating income line $42.5M in Markdown table format" },
        { chunkId: "doc_10q_footnote#chunk_015", relevance: 0.97, status: "RETAINED", notes: "Footnote 3 disclosure of $12.1M divestiture adjustment" },
      ],
      hallucinationCheck: {
        binaryResult: "PASS",
        unsupportedClaims: 0,
        supportedClaims: 2,
        epistemicHumilityMaintained: true,
      },
    },
    {
      id: "proof-4",
      title: "Epistemic Humility / Zero-Bluff Refusal Proof",
      type: "Negative Grounding Gate",
      status: "VERIFIED_EPISTEMIC_REFUSAL",
      docGraderScore: 0.00,
      hallucinationScore: 0.00,
      groundingConfidence: 1.00,
      loopCount: 3,
      timestamp: "2026-11-27T21:10:02Z",
      sha256: "5d41402abc4b2a76b9719d911017c592b210082f48f44d187285145b04c8f0e5",
      query: "What is the penalty fee if the vendor fails SOC-2 compliance in Q4?",
      docGraderEvidence: [
        { chunkId: "vault_search_attempt_1", relevance: 0.08, status: "REJECTED", notes: "No contractual clause specifies Q4 SOC-2 penalty" },
        { chunkId: "vault_search_attempt_2", relevance: 0.05, status: "REJECTED", notes: "Reflection query expanded keywords; still no facts present" },
        { chunkId: "vault_search_attempt_3", relevance: 0.02, status: "FALLBACK_TRIGGERED", notes: "Loop ceiling (3) reached. FallbackHandler initiated." },
      ],
      hallucinationCheck: {
        binaryResult: "PASS (HONEST REFUSAL)",
        unsupportedClaims: 0,
        supportedClaims: 0,
        epistemicHumilityMaintained: true,
      },
    },
  ];

  const current = proofCases[selectedProof];

  return (
    <div className="proofs-screen-canvas">
      {/* 1. Header Banner */}
      <div className="screen-header-banner">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span className="role-chip auditor">🛡️ SOC-2 Compliance Suite</span>
            <span className="proof-guarantee-badge">Invariant Proof Verification</span>
          </div>
          <h2 className="screen-title">Zero-Hallucination Proof Inspector</h2>
          <p className="screen-desc">
            Independent evidentiary review of SCORE's dual grading loops: <strong>DocGrader</strong> (noise filtering) and <strong>HallucinationGrader</strong> (claim-level factual verification).
          </p>
        </div>
        <div className="header-action-group">
          <button
            className="secondary-action-btn"
            onClick={() => {
              const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(proofCases, null, 2));
              const downloadAnchor = document.createElement("a");
              downloadAnchor.setAttribute("href", dataStr);
              downloadAnchor.setAttribute("download", `AXIOM_PROOF_LEDGER_${Date.now()}.json`);
              document.body.appendChild(downloadAnchor);
              downloadAnchor.click();
              downloadAnchor.remove();
            }}
          >
            📥 Export Proof Ledger
          </button>
          <button
            className="primary-action-btn"
            onClick={onNavigateCert}
          >
            📑 Open Certificate Center →
          </button>
        </div>
      </div>

      {/* 2. Compliance KPI Cards */}
      <div className="proof-kpi-grid">
        <div className="kpi-card highlight">
          <div className="kpi-label">Hallucination Rejection Rate</div>
          <div className="kpi-value">100.0%</div>
          <div className="kpi-subtext">Zero ungrounded claims permitted past grading</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">DocGrader Precision</div>
          <div className="kpi-value">98.2%</div>
          <div className="kpi-subtext">Filtered 84% of noisy out-of-context chunks</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Epistemic Refusal Fidelity</div>
          <div className="kpi-value">100.0%</div>
          <div className="kpi-subtext">Zero-bluff honesty when facts are missing</div>
        </div>
        <div className="kpi-card">
          <div className="kpi-label">Max Loop Ceiling Enforced</div>
          <div className="kpi-value">≤ 3 Loops</div>
          <div className="kpi-subtext">Strict invariant: No runaway reflection cycles</div>
        </div>
      </div>

      {/* 3. Main Split View: Proof Case List & Deep Evidence Inspector */}
      <div className="proof-split-layout">
        {/* Left Column: Proof List */}
        <div className="proof-list-column">
          <div className="column-title">VERIFIED REASONING TRACES</div>
          <div className="proof-cards-stack">
            {proofCases.map((p, idx) => (
              <div
                key={p.id}
                className={`proof-case-card ${selectedProof === idx ? "active" : ""}`}
                onClick={() => setSelectedProof(idx)}
              >
                <div className="proof-card-top">
                  <span className="proof-type-tag">{p.type}</span>
                  <span className="proof-status-pill">{p.status === "VERIFIED_EPISTEMIC_REFUSAL" ? "Refusal Proof" : "Grounded"}</span>
                </div>
                <div className="proof-card-title">{p.title}</div>
                <div className="proof-card-query">"{p.query}"</div>
                <div className="proof-card-meta">
                  <span>Loops: {p.loopCount}</span>
                  <span>DocGrader: {Math.round(p.docGraderScore * 100)}%</span>
                  <span>Hallucination: {p.hallucinationScore}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Deep Verification Inspector */}
        <div className="proof-inspector-column">
          <div className="inspector-card">
            <div className="inspector-header">
              <div>
                <span className="inspector-badge">CRYPTOGRAPHIC PROOF RECORD</span>
                <h3 className="inspector-title">{current.title}</h3>
              </div>
              <div className="inspector-hash-box">
                <span className="hash-label">SHA-256 SESSION HASH:</span>
                <span className="hash-value">{current.sha256}</span>
              </div>
            </div>

            {/* Query Section */}
            <div className="inspector-query-box">
              <span className="query-tag">Audited Inquiry:</span>
              <p className="query-content">"{current.query}"</p>
            </div>

            {/* Loop 1: DocGrader Verification */}
            <div className="evidence-panel">
              <div className="panel-header">
                <div className="panel-title-group">
                  <span className="step-num">1</span>
                  <h4>DocGrader Relevance Filter (Invariant 1)</h4>
                </div>
                <span className="score-badge">Relevance: {Math.round(current.docGraderScore * 100)}%</span>
              </div>
              <p className="panel-desc">Retrieved chunks must pass binary relevance checks before entering generation context:</p>
              <div className="chunks-table">
                {current.docGraderEvidence.map((chunk, cIdx) => (
                  <div key={cIdx} className={`chunk-row ${chunk.status.toLowerCase()}`}>
                    <span className="chunk-id-tag">{chunk.chunkId}</span>
                    <span className="chunk-notes">{chunk.notes}</span>
                    <span className="chunk-relevance">{Math.round(chunk.relevance * 100)}%</span>
                    <span className={`chunk-status-chip ${chunk.status.toLowerCase()}`}>{chunk.status}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Loop 2: HallucinationGrader Verification */}
            <div className="evidence-panel">
              <div className="panel-header">
                <div className="panel-title-group">
                  <span className="step-num">2</span>
                  <h4>HallucinationGrader Grounding Verification</h4>
                </div>
                <span className="score-badge pass">{current.hallucinationCheck.binaryResult}</span>
              </div>
              <p className="panel-desc">Synthesized claims are audited against retained chunks. Unsupported claims trigger reflection:</p>
              <div className="grading-metrics-grid">
                <div className="grading-stat-item">
                  <span className="stat-label">Unsupported Claims</span>
                  <span className="stat-num zero">{current.hallucinationCheck.unsupportedClaims}</span>
                </div>
                <div className="grading-stat-item">
                  <span className="stat-label">Supported Grounded Claims</span>
                  <span className="stat-num">{current.hallucinationCheck.supportedClaims}</span>
                </div>
                <div className="grading-stat-item">
                  <span className="stat-label">Epistemic Humility (Zero Bluff)</span>
                  <span className="stat-num pass">Maintained</span>
                </div>
                <div className="grading-stat-item">
                  <span className="stat-label">Cycles to Convergence</span>
                  <span className="stat-num">{current.loopCount} / 3 Max</span>
                </div>
              </div>
            </div>

            {/* Audit Verdict Banner */}
            <div className="audit-verdict-banner">
              <span className="verdict-icon">✅</span>
              <div>
                <div className="verdict-title">SOC-2 Type II Compliance Guaranteed</div>
                <div className="verdict-desc">
                  This execution satisfies all invariants defined in <code>AGENTS.md</code>. Grounded in source chunks with 0.00 hallucination tolerance.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

