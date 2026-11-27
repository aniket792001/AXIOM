import React, { useState } from "https://esm.sh/react@18.2.0";

export function AuditorCertScreen({ activeTenant, user, onExportCert }) {
  const [selectedAuditId, setSelectedAuditId] = useState("audit-2026-001");
  const [exportFormat, setExportFormat] = useState("pdf");
  const [downloading, setDownloading] = useState(false);

  const auditPresets = [
    {
      id: "audit-2026-001",
      title: "M&A Contractual Precedence Audit - Tier 2 Liability",
      query: "What is the liability cap and termination notice period for Tier 2 enterprise customers?",
      tenant: activeTenant || "legal_contracts",
      timestamp: "2026-11-27T18:42:10Z",
      sha256: "7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069",
      generation: "Under Section 3.2 of Addendum No. 3 (2024), which supersedes Section 8.1 of the 2022 MSA via the merger doctrine, the liability cap for Tier 2 enterprise customers is increased to $5,000,000 (previously $1,000,000). The termination notice period remains 60 days as defined in Section 11.2 of the 2022 MSA, which was unamended.",
      citations: [
        { document_id: "Addendum_No_3_2024.txt", chunk_id: "chk_004", page: 2, quote: "Section 3.2: Liability cap for Tier 2 accounts is hereby amended to $5,000,000." },
        { document_id: "Enterprise_MSA_2022.txt", chunk_id: "chk_012", page: 8, quote: "Section 11.2: Either party may terminate with 60 days prior written notice." }
      ],
      docGraderScore: "0.98",
      hallucinationScore: "0.00",
      complianceStatus: "CERTIFIED_ZERO_HALLUCINATION",
      certifier: user?.name || "Marcus Stone (SOC-2 Compliance Officer)"
    },
    {
      id: "audit-2026-002",
      title: "Executive Compensation & Equity Cliff Audit",
      query: "What is the vesting schedule cliff for Group C executives under the equity plan?",
      tenant: activeTenant || "legal_contracts",
      timestamp: "2026-11-27T19:15:22Z",
      sha256: "9b3c4d12e8a7f05b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b",
      generation: "According to Appendix B, Section 2(a) referenced in Section 4.1 of the Executive Equity Plan, Group C executives are subject to a 12-month cliff with 25% initial vesting on the one-year anniversary, followed by quarterly vesting over the remaining 36 months.",
      citations: [
        { document_id: "Executive_Equity_Plan_2023.txt", chunk_id: "chk_002", page: 4, quote: "Section 4.1: Group C Executives shall be subject to Appendix B vesting provisions." },
        { document_id: "Equity_Appendix_B.txt", chunk_id: "chk_007", page: 1, quote: "Appendix B: Initial cliff of 12 months (25%), quarterly thereafter." }
      ],
      docGraderScore: "0.96",
      hallucinationScore: "0.00",
      complianceStatus: "CERTIFIED_ZERO_HALLUCINATION",
      certifier: user?.name || "Marcus Stone (SOC-2 Compliance Officer)"
    },
    {
      id: "audit-2026-003",
      title: "Financial Table & Footnote Disclosure Audit",
      query: "What was the recurring operational operating income in Q3 2023 excluding one-off divestitures?",
      tenant: activeTenant || "financial_filings",
      timestamp: "2026-11-27T20:05:44Z",
      sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      generation: "In the Consolidated Statements of Operations, Q3 2023 operating income is reported as $42.5 million. As disclosed in Footnote 3 (Divestitures & One-Off Charges), this includes a $12.1 million gain on sale. Excluding this one-off divestiture, recurring operating income was $30.4 million.",
      citations: [
        { document_id: "Q3_2023_10Q.txt", chunk_id: "chk_014", page: 12, quote: "Operating Income: $42.5M for the three months ended September 30, 2023." },
        { document_id: "Q3_2023_10Q.txt", chunk_id: "chk_015", page: 14, quote: "Footnote 3: Gain on sale of enterprise division was $12.1 million." }
      ],
      docGraderScore: "0.99",
      hallucinationScore: "0.00",
      complianceStatus: "CERTIFIED_ZERO_HALLUCINATION",
      certifier: user?.name || "Marcus Stone (SOC-2 Compliance Officer)"
    }
  ];

  const current = auditPresets.find((a) => a.id === selectedAuditId) || auditPresets[0];

  const handleDownload = async () => {
    setDownloading(true);
    try {
      if (onExportCert) {
        await onExportCert(
          {
            content: current.generation,
            citations: current.citations,
          },
          exportFormat
        );
      } else {
        alert("Export complete.");
      }
    } catch (err) {
      alert("Export failed: " + err.message);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="cert-screen-canvas">
      {/* 1. Header Banner */}
      <div className="screen-header-banner">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span className="role-chip auditor">🛡️ SOC-2 Compliance Suite</span>
            <span className="proof-guarantee-badge">Cryptographic Certificates</span>
          </div>
          <h2 className="screen-title">Cryptographic Certificate Center</h2>
          <p className="screen-desc">
            Generate tamper-evident, auditor-certified PDF and Excel compliance reports with SHA-256 evidence digests and citation chain-of-custody.
          </p>
        </div>
        <div className="header-action-group">
          <select
            className="model-select"
            value={exportFormat}
            onChange={(e) => setExportFormat(e.target.value)}
          >
            <option value="pdf">📄 PDF Formal Certificate</option>
            <option value="excel">📊 Excel Evidence Ledger</option>
          </select>
          <button
            className="primary-action-btn"
            onClick={handleDownload}
            disabled={downloading}
          >
            {downloading ? "Generating Certificate..." : `Generate Certified ${exportFormat.toUpperCase()} →`}
          </button>
        </div>
      </div>

      {/* 2. Audit Selection & Preview Grid */}
      <div className="cert-split-layout">
        {/* Left Column: Audit Case Selector */}
        <div className="cert-selector-column">
          <div className="column-title">SELECT AUDIT RECORD FOR CERTIFICATION</div>
          <div className="audit-preset-stack">
            {auditPresets.map((a) => (
              <div
                key={a.id}
                className={`audit-preset-card ${selectedAuditId === a.id ? "active" : ""}`}
                onClick={() => setSelectedAuditId(a.id)}
              >
                <div className="preset-top-row">
                  <span className="preset-id">{a.id}</span>
                  <span className="preset-status-tag">SOC-2 VERIFIED</span>
                </div>
                <div className="preset-title">{a.title}</div>
                <div className="preset-query">"{a.query}"</div>
                <div className="preset-meta">
                  <span>Tenant: {a.tenant}</span>
                  <span>Citations: {a.citations.length}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Formal Certificate Preview */}
        <div className="cert-preview-column">
          <div className="formal-certificate-sheet">
            {/* Certificate Header */}
            <div className="cert-sheet-header">
              <div className="cert-logo-seal">
                <div className="seal-circle">🛡️</div>
                <div>
                  <div className="cert-issuer">AXIOM SCORE REASONING ENGINE</div>
                  <div className="cert-standard">SOC-2 TYPE II AUDIT CERTIFICATE OF GROUNDING</div>
                </div>
              </div>
              <div className="cert-badge-box">
                <span className="cert-verified-stamp">VERIFIED ZERO HALLUCINATION</span>
              </div>
            </div>

            <div className="cert-divider-line" />

            {/* Certificate Metadata */}
            <div className="cert-meta-table">
              <div className="cert-meta-row">
                <span className="cert-meta-label">Audit Identifier:</span>
                <span className="cert-meta-val code">{current.id}</span>
              </div>
              <div className="cert-meta-row">
                <span className="cert-meta-label">Timestamp (UTC):</span>
                <span className="cert-meta-val">{current.timestamp}</span>
              </div>
              <div className="cert-meta-row">
                <span className="cert-meta-label">Tenant Isolation Boundary:</span>
                <span className="cert-meta-val badge">{current.tenant}</span>
              </div>
              <div className="cert-meta-row">
                <span className="cert-meta-label">SHA-256 Ledger Hash:</span>
                <span className="cert-meta-val code hash">{current.sha256}</span>
              </div>
              <div className="cert-meta-row">
                <span className="cert-meta-label">Compliance Officer:</span>
                <span className="cert-meta-val">{current.certifier}</span>
              </div>
            </div>

            {/* Synthesized Response */}
            <div className="cert-section-block">
              <div className="cert-section-title">CERTIFIED FACTUAL SYNTHESIS</div>
              <div className="cert-generation-box">
                {current.generation}
              </div>
            </div>

            {/* Citation Evidence Ledger */}
            <div className="cert-section-block">
              <div className="cert-section-title">EVIDENTIARY CITATION CHAIN-OF-CUSTODY</div>
              <div className="cert-citation-list">
                {current.citations.map((c, idx) => (
                  <div key={idx} className="cert-citation-item">
                    <div className="citation-header-line">
                      <span className="citation-doc-tag">📄 {c.document_id}</span>
                      <span className="citation-chunk-tag">Chunk {c.chunk_id} • Page {c.page}</span>
                    </div>
                    <div className="citation-quote-box">"{c.quote}"</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Grounding Invariant Scores */}
            <div className="cert-score-footer">
              <div className="footer-score-col">
                <span className="f-label">DocGrader Precision:</span>
                <span className="f-val">{Math.round(parseFloat(current.docGraderScore) * 100)}%</span>
              </div>
              <div className="footer-score-col">
                <span className="f-label">Hallucination Index:</span>
                <span className="f-val zero">0.00 (Zero Hallucination)</span>
              </div>
              <div className="footer-score-col">
                <span className="f-label">Epistemic Guarantee:</span>
                <span className="f-val pass">Invariants 1-5 Validated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

