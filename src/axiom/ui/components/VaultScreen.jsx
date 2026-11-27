import React, { useRef } from "https://esm.sh/react@18.2.0";

export function VaultScreen({
  vaultDocs,
  loading,
  uploadStatus,
  onUpload,
  onDelete,
  onOpenVisualizer,
  activeTenant,
  user,
}) {
  const fileInputRef = useRef(null);

  const activeRole = user?.role || "analyst";

  // Strict Role Permissions
  const canIngest = activeRole !== "auditor";
  const canDelete = activeRole === "admin";

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpload(file);
      e.target.value = "";
    }
  };

  const getRoleHeader = () => {
    if (activeRole === "admin") {
      return {
        badge: "👑 Master Governance Console",
        badgeClass: "admin",
        title: "Master Knowledge Governance & Global Index",
        desc: `Global document repository across all partitions (currently inspecting: ${activeTenant}). Administrators have authority to re-index, partition, and remove documents.`,
      };
    }
    if (activeRole === "auditor") {
      return {
        badge: "🛡️ SOC-2 Compliance Suite",
        badgeClass: "auditor",
        title: "Compliance Document Reviewer (Read-Only)",
        desc: `Auditing stored artifacts in partition ${activeTenant}. Document upload and deletion are strictly disabled to preserve evidentiary chain-of-custody.`,
      };
    }
    return {
      badge: "📊 Senior Analyst Workspace",
      badgeClass: "analyst",
      title: "Contract & Ingestion Vault",
      desc: `Isolated legal data room for ${user?.name || "your account"} (${activeTenant}). Documents are processed preserving Markdown tables, footnotes, and multi-hop citations.`,
    };
  };

  const headerInfo = getRoleHeader();

  return (
    <div className="vault-screen-canvas">
      {/* 1. Vault Header Banner */}
      <div className="screen-header-banner">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <span className={`role-chip ${headerInfo.badgeClass}`}>{headerInfo.badge}</span>
            <span className="proof-guarantee-badge">{activeRole === "auditor" ? "Read-Only Enforced" : "Isolated Partition"}</span>
          </div>
          <h2 className="screen-title" style={{ margin: 0 }}>
            {headerInfo.title}
          </h2>
          <p className="screen-desc">{headerInfo.desc}</p>
        </div>
        <div className="screen-stats-badge">
          <span className="stats-number">{vaultDocs.length}</span>
          <span className="stats-label">Indexed Documents</span>
        </div>
      </div>

      {/* 2. Upload Dropzone OR Compliance Notice */}
      {canIngest ? (
        <div
          className="upload-dropzone-card"
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
            accept=".pdf,.txt,.md,.json"
          />
          <div className="dropzone-icon">📁</div>
          <div className="dropzone-text-main">Click to upload contract, filing, or addendum</div>
          <div className="dropzone-subtext">
            Supports PDF, Markdown, Text, and JSON (automatically parsed with table & footnote retention)
          </div>

          {uploadStatus && (
            <div className={`upload-status-bar ${uploadStatus.error ? "error" : "success"}`}>
              {uploadStatus.text}
            </div>
          )}
        </div>
      ) : (
        <div className="upload-dropzone-card readonly-audit-mode" title="Auditor accounts are restricted to read-only compliance inspection">
          <div className="dropzone-icon">🛡️</div>
          <div className="dropzone-text-main">SOC-2 Read-Only Compliance Mode Active</div>
          <div className="dropzone-subtext">
            Document ingestion, editing, and deletion are locked to maintain tamper-evident integrity for partition <strong>{activeTenant}</strong>.
          </div>
        </div>
      )}

      {/* 3. Document Cards Section */}
      <div className="vault-docs-section">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3 className="section-title">
            {activeRole === "admin"
              ? `Master Partition Documents (${activeTenant})`
              : activeRole === "auditor"
              ? `Audited Artifacts in ${activeTenant}`
              : "My Isolated Contract Documents"}
          </h3>
          <span className="docs-count-tag">{vaultDocs.length} files available</span>
        </div>

        {loading ? (
          <div className="loading-state-card">Loading vault index...</div>
        ) : vaultDocs.length === 0 ? (
          <div className="empty-vault-card">
            <span className="empty-icon">📭</span>
            <div className="empty-title">No documents in this partition yet</div>
            <div className="empty-desc">
              {canIngest
                ? "Upload contracts or legal filings above to index them into this partition."
                : "No files currently archived in this partition."}
            </div>
          </div>
        ) : (
          <div className="docs-cards-grid">
            {vaultDocs.map((doc, idx) => (
              <div key={idx} className="doc-item-card">
                <div className="doc-card-header">
                  <div className="doc-icon-badge">📄</div>
                  <div className="doc-name-group">
                    <div className="doc-filename" title={doc.filename}>{doc.filename}</div>
                    <div className="doc-meta-sub">
                      {doc.chunk_count || 1} chunks • {doc.total_characters ? `${Math.round(doc.total_characters / 1000)}k chars` : "Indexed"}
                    </div>
                  </div>
                </div>

                <div className="doc-card-actions">
                  <button
                    className="doc-action-btn view"
                    onClick={() => onOpenVisualizer({ filename: doc.filename, page: 1 })}
                    title="Open in Document Visualizer"
                  >
                    👁️ Inspect & Highlight
                  </button>

                  {canDelete ? (
                    <button
                      className="doc-action-btn delete"
                      onClick={() => onDelete(doc.filename)}
                      title="Administrative removal from partition"
                    >
                      🗑️ Remove
                    </button>
                  ) : (
                    <div className="doc-protected-badge" title="Deletion restricted to Administrator role">
                      🔒 Protected
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
