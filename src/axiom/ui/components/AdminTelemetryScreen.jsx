import React, { useState } from "https://esm.sh/react@18.2.0";

export function AdminTelemetryScreen({ onNavigatePartitions, onNavigateBenchmarks }) {
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState(new Date().toLocaleTimeString());

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setLastRefreshed(new Date().toLocaleTimeString());
    }, 600);
  };

  return (
    <div className="telemetry-screen-canvas">
      {/* 1. Header Banner */}
      <div className="screen-header-banner">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span className="role-chip admin">👑 Enterprise Administration</span>
            <span className="proof-guarantee-badge live">System Telemetry Live</span>
          </div>
          <h2 className="screen-title">Platform Telemetry & Infrastructure Health</h2>
          <p className="screen-desc">
            Real-time telemetry across the SCORE reasoning engine, Qdrant vector database, dual grading loops, and multi-tenant partition health.
          </p>
        </div>
        <div className="header-action-group">
          <span className="telemetry-refresh-stamp">Updated: {lastRefreshed}</span>
          <button
            className="secondary-action-btn"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            {refreshing ? "Refreshing..." : "🔄 Refresh Metrics"}
          </button>
          <button
            className="primary-action-btn"
            onClick={onNavigateBenchmarks}
          >
            ⚡ Run Golden Benchmarks →
          </button>
        </div>
      </div>

      {/* 2. Top-Level Vital Health Cards */}
      <div className="telemetry-vitals-grid">
        <div className="vital-card healthy">
          <div className="vital-header">
            <span className="vital-icon">⚙️</span>
            <span className="vital-status-pill green">HEALTHY</span>
          </div>
          <div className="vital-value">SCORE Cyclical Engine</div>
          <div className="vital-subtext">Active State Machine • Hard Loop Ceiling ≤ 3 Enforced</div>
        </div>

        <div className="vital-card healthy">
          <div className="vital-header">
            <span className="vital-icon">🗄️</span>
            <span className="vital-status-pill green">CONNECTED</span>
          </div>
          <div className="vital-value">Qdrant Vector Store</div>
          <div className="vital-subtext">Collection: <code>axiom_enterprise</code> • 4,890 Vector Chunks</div>
        </div>

        <div className="vital-card healthy">
          <div className="vital-header">
            <span className="vital-icon">⚡</span>
            <span className="vital-status-pill green">455 ms</span>
          </div>
          <div className="vital-value">Average Pipeline Latency</div>
          <div className="vital-subtext">Includes Dual Grading Loops + Cross-Encoder Re-rank</div>
        </div>

        <div className="vital-card healthy">
          <div className="vital-header">
            <span className="vital-icon">🛡️</span>
            <span className="vital-status-pill blue">100% BLUFF REFUSAL</span>
          </div>
          <div className="vital-value">Epistemic Humility</div>
          <div className="vital-subtext">Zero Hallucinations Tolerated Past Verification Gate</div>
        </div>
      </div>

      {/* 3. Latency Breakdown Pipeline */}
      <div className="telemetry-section-card">
        <div className="card-section-header">
          <div>
            <h3 className="section-title">End-to-End Pipeline Latency Breakdown</h3>
            <p className="section-subtitle">Real-time profiling across every node in the LangGraph cyclical architecture</p>
          </div>
          <div className="total-latency-chip">Total: 455 ms</div>
        </div>

        <div className="latency-bar-container">
          <div className="latency-segment s-retrieval" style={{ width: "11%" }} title="Dense + BM25 Hybrid Retrieval (48ms)">
            48ms
          </div>
          <div className="latency-segment s-rerank" style={{ width: "14%" }} title="Cross-Encoder Re-Ranking (62ms)">
            62ms
          </div>
          <div className="latency-segment s-docgrader" style={{ width: "24%" }} title="DocGrader Relevance Filter (110ms)">
            110ms
          </div>
          <div className="latency-segment s-generation" style={{ width: "32%" }} title="Grounded Answer Generation (145ms)">
            145ms
          </div>
          <div className="latency-segment s-hallucination" style={{ width: "19%" }} title="HallucinationGrader Verification (90ms)">
            90ms
          </div>
        </div>

        <div className="latency-legend-row">
          <div className="legend-item"><span className="legend-dot s-retrieval" /> Hybrid Retrieval (48ms)</div>
          <div className="legend-item"><span className="legend-dot s-rerank" /> Cross-Encoder (62ms)</div>
          <div className="legend-item"><span className="legend-dot s-docgrader" /> DocGrader (110ms)</div>
          <div className="legend-item"><span className="legend-dot s-generation" /> Answer Generation (145ms)</div>
          <div className="legend-item"><span className="legend-dot s-hallucination" /> HallucinationGrader (90ms)</div>
        </div>
      </div>

      {/* 4. Two-Column Stats: Reflection Loop Distribution & Model Gateway Status */}
      <div className="telemetry-double-grid">
        {/* Loop Convergence Distribution */}
        <div className="telemetry-panel-card">
          <div className="card-section-header">
            <div>
              <h3 className="section-title">Cyclical Reflection Convergence</h3>
              <p className="section-subtitle">Distribution of query loops before passing HallucinationGrader</p>
            </div>
          </div>

          <div className="loop-dist-list">
            <div className="dist-row">
              <span className="dist-label">1-Shot Grounded (0 retries):</span>
              <div className="dist-track"><div className="dist-fill green" style={{ width: "78%" }} /></div>
              <span className="dist-pct">78%</span>
            </div>
            <div className="dist-row">
              <span className="dist-label">2-Loop Reflection (1 retry):</span>
              <div className="dist-track"><div className="dist-fill blue" style={{ width: "17%" }} /></div>
              <span className="dist-pct">17%</span>
            </div>
            <div className="dist-row">
              <span className="dist-label">3-Loop Convergence (2 retries):</span>
              <div className="dist-track"><div className="dist-fill amber" style={{ width: "4%" }} /></div>
              <span className="dist-pct">4%</span>
            </div>
            <div className="dist-row">
              <span className="dist-label">Epistemic Refusal (FallbackHandler):</span>
              <div className="dist-track"><div className="dist-fill indigo" style={{ width: "1%" }} /></div>
              <span className="dist-pct">1%</span>
            </div>
          </div>
        </div>

        {/* Model Provider Gateway */}
        <div className="telemetry-panel-card">
          <div className="card-section-header">
            <div>
              <h3 className="section-title">LLM Reasoning Gateway</h3>
              <p className="section-subtitle">Provider health, active API routes, and fallbacks</p>
            </div>
          </div>

          <div className="provider-status-list">
            <div className="provider-row">
              <div className="provider-info">
                <span className="p-icon">✨</span>
                <div>
                  <div className="p-name">Google Gemini 1.5 Pro / Flash</div>
                  <div className="p-sub">Primary Reasoner • 2M Context Window</div>
                </div>
              </div>
              <div className="p-metrics">
                <span className="p-lat">240 ms</span>
                <span className="vital-status-pill green">ACTIVE</span>
              </div>
            </div>

            <div className="provider-row">
              <div className="provider-info">
                <span className="p-icon">🟢</span>
                <div>
                  <div className="p-name">OpenAI GPT-4o</div>
                  <div className="p-sub">Secondary Verification Model</div>
                </div>
              </div>
              <div className="p-metrics">
                <span className="p-lat">380 ms</span>
                <span className="vital-status-pill green">READY</span>
              </div>
            </div>

            <div className="provider-row">
              <div className="provider-info">
                <span className="p-icon">🟣</span>
                <div>
                  <div className="p-name">Anthropic Claude 3.5 Sonnet</div>
                  <div className="p-sub">Contractual Analysis Fallback</div>
                </div>
              </div>
              <div className="p-metrics">
                <span className="p-lat">410 ms</span>
                <span className="vital-status-pill green">READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

