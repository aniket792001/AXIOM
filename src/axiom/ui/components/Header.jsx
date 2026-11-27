import React from "https://esm.sh/react@18.2.0";
import { ROLE_CONFIGS } from "../hooks/useAuth.js";

export function Header({
  activeTab,
  activeTenant,
  setActiveTenant,
  theme,
  setTheme,
  modelProvider,
  setModelProvider,
  user,
  onOpenProfile,
  isProcessing,
  onSwitchRole,
  onToggleMobileMenu,
}) {
  const activeRole = user?.role || "analyst";
  const roleConfig = ROLE_CONFIGS[activeRole] || ROLE_CONFIGS.analyst;

  const tabTitles = {
    // Analyst Screens
    analyst_inquiry: {
      title: "Reasoning Studio",
      subtitle: "SCORE Cyclical Reasoning • Multi-Hop Clause Traversal",
    },
    analyst_diff: {
      title: "Contract Contradiction Studio",
      subtitle: "Merger Doctrine Precedence Resolver • Clause Severity Matrix",
    },
    analyst_vault: {
      title: "Contract & Filing Vault",
      subtitle: "Isolated Data Room • Table & Footnote Extraction",
    },

    // Auditor Screens
    auditor_history: {
      title: "Audit Trail Log & History",
      subtitle: "Cryptographic Audit Trail • Immutable Execution Traces",
    },
    auditor_proofs: {
      title: "Zero-Hallucination Proofs",
      subtitle: "DocGrader & HallucinationGrader Verification",
    },
    auditor_cert: {
      title: "Cryptographic Certificate Center",
      subtitle: "SOC-2 Type II Certified Reports • SHA-256 Ledger",
    },
    auditor_vault: {
      title: "Compliance Document Reviewer",
      subtitle: "Read-Only Data Room • Tamper-Evident Hash Audit",
    },

    // Admin Screens
    admin_telemetry: {
      title: "Platform Telemetry & Health",
      subtitle: "SCORE Engine Status • Qdrant Vector Store & Latency",
    },
    admin_partitions: {
      title: "Tenant Partition Manager",
      subtitle: "Cross-Tenant Partition Isolation • Quotas & Governance",
    },
    admin_benchmarks: {
      title: "RAGAS Quality Benchmarks",
      subtitle: "Golden Dataset Evaluation Suite • Regression Testing",
    },
    admin_governance: {
      title: "Master Knowledge Governance",
      subtitle: "Global Index Orchestration • Document Partitioning",
    },

    // Legacy fallbacks
    chat: { title: "Reasoning Chat", subtitle: "SCORE Cyclical Verification Engine" },
    vault: { title: "Knowledge Vault", subtitle: "Partitioned Multi-Tenant Data Room" },
    contradiction: { title: "Contract Contradiction Studio", subtitle: "Merger Doctrine Precedence Resolver" },
    benchmark: { title: "RAGAS Quality Benchmarks", subtitle: "Golden Dataset Evaluation Suite" },
    history: { title: "Customer Audit History", subtitle: "Cryptographic Audit Log & Verification" },
  };

  const currentMeta = tabTitles[activeTab] || tabTitles.analyst_inquiry || { title: "Axiom Studio", subtitle: "Enterprise SCORE RAG" };

  return (
    <header className="axiom-topbar">
      {/* 1. Left Area: Hamburger Button + Breadcrumb Navigation Zone */}
      <div className="topbar-left-zone">
        <button
          className="mobile-hamburger-btn"
          onClick={onToggleMobileMenu}
          title="Toggle Navigation Menu"
          aria-label="Toggle Navigation Menu"
        >
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
          <span className="hamburger-bar" />
        </button>

        <div className="topbar-breadcrumb-zone">
          <div className="breadcrumb-nav">
            <span className="breadcrumb-root">Axiom</span>
            <span className="breadcrumb-sep">/</span>
            <span className={`breadcrumb-role-pill role-${activeRole}`}>
              {roleConfig.icon} {roleConfig.shortLabel || roleConfig.label}
            </span>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current" title={currentMeta.title}>{currentMeta.title}</span>
          </div>
          <div className="topbar-subtitle" title={currentMeta.subtitle}>{currentMeta.subtitle}</div>
        </div>
      </div>

      {/* 2. Right Controls & Telemetry */}
      <div className="topbar-controls">
        {/* Tenant Partition Selector */}
        <div className="tenant-badge-selector">
          <span className="tenant-icon">🏢</span>
          {activeRole === "admin" ? (
            <select
              className="tenant-select"
              value={activeTenant}
              onChange={(e) => setActiveTenant(e.target.value)}
              title="Administrator Cross-Tenant Partition Selector"
            >
              <option value="default_tenant">Master Enterprise Vault</option>
              <option value="legal_contracts">Legal & Compliance Vault</option>
              <option value="financial_filings">Financial Filings</option>
              {user?.default_tenant && user.default_tenant !== "default_tenant" && (
                <option value={user.default_tenant}>Private Vault ({user.default_tenant})</option>
              )}
            </select>
          ) : (
            <div
              className="tenant-locked-badge"
              title={`Role-Isolated Workspace: Access restricted to ${activeTenant}`}
            >
              <span className="locked-icon">🔒</span>
              <span className="locked-tenant-name">{activeTenant}</span>
              <span className="locked-pill">Isolated</span>
            </div>
          )}
        </div>

        {/* Model Provider */}
        <select
          className="model-select"
          value={modelProvider}
          onChange={(e) => setModelProvider(e.target.value)}
          title="LLM Reasoning Provider"
        >
          <option value="gemini">Google Gemini 1.5</option>
          <option value="openai">OpenAI GPT-4o</option>
          <option value="anthropic">Claude 3.5 Sonnet</option>
        </select>

        {/* Engine Status Pulse */}
        <div className={`engine-status-chip ${isProcessing ? "active" : "ready"}`}>
          <span className="status-dot" />
          <span className="status-text">{isProcessing ? "Reasoning & Grading..." : "SCORE Grounded"}</span>
        </div>

        {/* Theme Toggle */}
        <button
          className="topbar-icon-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title={`Toggle Theme (currently ${theme})`}
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>

        {/* User Avatar Action */}
        {user && (
          <button
            className="topbar-avatar-btn"
            onClick={onOpenProfile}
            title={`${user.name} (${user.role?.toUpperCase()})`}
          >
            <span>{user.avatar || user.name?.charAt(0) || "U"}</span>
          </button>
        )}
      </div>
    </header>
  );
}
