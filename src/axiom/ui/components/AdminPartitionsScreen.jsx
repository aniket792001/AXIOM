import React, { useState } from "https://esm.sh/react@18.2.0";

export function AdminPartitionsScreen({ activeTenant, setActiveTenant, onNavigateGovernance }) {
  const [newPartitionName, setNewPartitionName] = useState("");
  const [partitions, setPartitions] = useState([
    {
      id: "default_tenant",
      name: "Master Enterprise Vault",
      type: "SHARED_ENTERPRISE",
      docsCount: 48,
      chunksCount: 1840,
      isolationLevel: "Strict Role Partitioned",
      status: "ACTIVE",
      createdAt: "2026-01-10",
      description: "Default enterprise partition containing baseline MSAs, governance charters, and global contracts.",
    },
    {
      id: "legal_contracts",
      name: "Legal & M&A Data Room",
      type: "LEGAL_ISOLATED",
      docsCount: 64,
      chunksCount: 2120,
      isolationLevel: "Tenant-Isolated (Analyst Assigned)",
      status: "ACTIVE",
      createdAt: "2026-03-15",
      description: "Confidential data room for M&A merger agreements, addenda, NDAs, and executive equity plans.",
    },
    {
      id: "financial_filings",
      name: "SEC Filings & Footnotes Data Room",
      type: "FINANCIAL_COMPLIANCE",
      docsCount: 30,
      chunksCount: 930,
      isolationLevel: "Auditor-Verified Read-Only",
      status: "ACTIVE",
      createdAt: "2026-06-20",
      description: "Quarterly 10-Q and annual 10-K filings with audited financial tables, footnote disclosures, and auditor certifications.",
    },
  ]);

  const handleCreatePartition = (e) => {
    e.preventDefault();
    if (!newPartitionName.trim()) return;
    const cleanId = newPartitionName.trim().toLowerCase().replace(/[^a-z0-9_]/g, "_");
    const newEntry = {
      id: cleanId,
      name: newPartitionName.trim(),
      type: "CUSTOM_PARTITION",
      docsCount: 0,
      chunksCount: 0,
      isolationLevel: "Isolated Virtual Partition",
      status: "ACTIVE",
      createdAt: new Date().toISOString().split("T")[0],
      description: "Custom enterprise data room partition.",
    };
    setPartitions([...partitions, newEntry]);
    setActiveTenant(cleanId);
    setNewPartitionName("");
  };

  return (
    <div className="partitions-screen-canvas">
      {/* 1. Header Banner */}
      <div className="screen-header-banner">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span className="role-chip admin">👑 Enterprise Administration</span>
            <span className="proof-guarantee-badge">Multi-Tenant Isolation</span>
          </div>
          <h2 className="screen-title">Tenant Partition & Data Room Manager</h2>
          <p className="screen-desc">
            Orchestrate multi-tenant data room boundaries. Each partition maintains strictly isolated Qdrant vector namespaces to eliminate cross-tenant data leakage.
          </p>
        </div>
        <div className="header-action-group">
          <button
            className="secondary-action-btn"
            onClick={onNavigateGovernance}
          >
            🗄️ Master Document Governance →
          </button>
        </div>
      </div>

      {/* 2. Create Partition Card */}
      <div className="create-partition-card">
        <form onSubmit={handleCreatePartition} className="create-partition-form">
          <div className="input-group-row">
            <label className="input-label">Create New Tenant Partition:</label>
            <input
              type="text"
              className="text-input"
              placeholder="e.g. Acme_Corp_Acquisition_2026"
              value={newPartitionName}
              onChange={(e) => setNewPartitionName(e.target.value)}
            />
            <button type="submit" className="primary-action-btn" disabled={!newPartitionName.trim()}>
              + Create Partition
            </button>
          </div>
        </form>
      </div>

      {/* 3. Partitions Grid */}
      <div className="partitions-grid">
        {partitions.map((p) => {
          const isCurrent = activeTenant === p.id;
          return (
            <div key={p.id} className={`partition-card ${isCurrent ? "current" : ""}`}>
              <div className="partition-card-header">
                <div>
                  <div className="p-type-tag">{p.type}</div>
                  <h3 className="p-card-title">{p.name}</h3>
                </div>
                {isCurrent ? (
                  <span className="current-badge">ACTIVE PARTITION</span>
                ) : (
                  <button
                    className="select-partition-btn"
                    onClick={() => setActiveTenant(p.id)}
                    title={`Switch active context to ${p.id}`}
                  >
                    Switch to Partition
                  </button>
                )}
              </div>

              <div className="partition-id-row">
                <span className="id-label">Partition Identifier:</span>
                <span className="id-code">{p.id}</span>
              </div>

              <p className="p-card-desc">{p.description}</p>

              <div className="p-stats-row">
                <div className="p-stat">
                  <span className="stat-num">{p.docsCount}</span>
                  <span className="stat-label">Documents</span>
                </div>
                <div className="p-stat">
                  <span className="stat-num">{p.chunksCount}</span>
                  <span className="stat-label">Vector Chunks</span>
                </div>
                <div className="p-stat">
                  <span className="stat-num">AES-256</span>
                  <span className="stat-label">Encryption</span>
                </div>
              </div>

              <div className="p-card-footer">
                <span className="isolation-text">🔒 {p.isolationLevel}</span>
                <span className="created-text">Created: {p.createdAt}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

