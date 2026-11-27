import React, { useState } from "https://esm.sh/react@18.2.0";
import { ROLE_CONFIGS, PRESET_PERSONAS } from "../hooks/useAuth.js";

export function Sidebar({
  activeTab,
  setActiveTab,
  user,
  onOpenProfile,
  onLogout,
  onSwitchRole,
  collapsed: externalCollapsed,
  setCollapsed: externalSetCollapsed,
  mobileOpen,
  onCloseMobile,
}) {
  // Support both controlled and uncontrolled collapsed state
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const isCollapsed = externalCollapsed !== undefined ? externalCollapsed : internalCollapsed;
  const setIsCollapsed = externalSetCollapsed || setInternalCollapsed;

  const activeRole = user?.role || "analyst";
  const roleConfig = ROLE_CONFIGS[activeRole] || ROLE_CONFIGS.analyst;
  const navItems = roleConfig.tabs || [];
  const roleTasks = roleConfig.tasks || [];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    if (onCloseMobile) {
      onCloseMobile();
    }
  };

  return (
    <aside
      className={`axiom-sidebar ${isCollapsed ? "collapsed" : ""} ${
        mobileOpen ? "mobile-open" : ""
      }`}
    >
      {/* 1. Brand Header */}
      <div className={`sidebar-brand ${isCollapsed ? "collapsed" : ""}`}>
        {isCollapsed ? (
          <div className="collapsed-brand-stack">
            <div
              className="brand-logo-mark clickable"
              onClick={() => setIsCollapsed(false)}
              title="Click to Expand Sidebar"
            >
              A
            </div>
            <button
              className="collapse-toggle-btn expand-btn"
              onClick={() => setIsCollapsed(false)}
              title="Expand Sidebar (▶)"
              aria-label="Expand Sidebar"
            >
              ▶
            </button>
          </div>
        ) : (
          <>
            <div className="brand-logo-mark">A</div>
            <div className="brand-titles">
              <div className="brand-name">AXIOM</div>
              <div className="brand-edition">SCORE ENGINE v1.2</div>
            </div>
            <button
              className="collapse-toggle-btn collapse-btn"
              onClick={() => setIsCollapsed(true)}
              title="Collapse Sidebar (◀)"
              aria-label="Collapse Sidebar"
            >
              ◀
            </button>
            {/* Mobile close button (shown only on mobile screens) */}
            <button
              className="mobile-sidebar-close-btn"
              onClick={onCloseMobile}
              title="Close Menu"
              aria-label="Close Navigation Menu"
            >
              ✕
            </button>
          </>
        )}
      </div>

      {/* 2. Interactive Role Switcher Pill Group */}
      {!isCollapsed && (
        <div className="sidebar-role-selector">
          <div className="role-selector-header">
            <span className="role-selector-title">ACTIVE ROLE VIEW</span>
            <span className="role-selector-status">RBAC Active</span>
          </div>
          <div className="role-pills-row">
            {PRESET_PERSONAS.map((p) => {
              const isSelected = activeRole === p.role;
              return (
                <button
                  key={p.role}
                  className={`role-pill-btn ${isSelected ? "selected" : ""}`}
                  onClick={() => onSwitchRole && onSwitchRole(p.role)}
                  title={`Switch to ${p.title} (${p.badgeLabel})`}
                >
                  <span className="pill-icon">{p.icon}</span>
                  <span className="pill-name">{p.role.charAt(0).toUpperCase() + p.role.slice(1)}</span>
                </button>
              );
            })}
          </div>
          <div className="active-role-tagline">
            <span className="tagline-icon">{roleConfig.icon}</span>
            <span className="tagline-text">{roleConfig.tagline}</span>
          </div>
        </div>
      )}

      {/* 3. Role-Dedicated Navigation Links */}
      <div className="sidebar-nav-section">
        {!isCollapsed && <div className="nav-section-title">ROLE SCREENS</div>}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item-btn ${activeTab === item.id ? "active" : ""}`}
              onClick={() => handleNavClick(item.id)}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              {!isCollapsed && <span className="nav-label">{item.label}</span>}
              {!isCollapsed && item.badge && <span className="nav-pill-badge">{item.badge}</span>}
            </button>
          ))}
        </nav>
      </div>

      {/* 4. Role Action Tasks Section */}
      {!isCollapsed && roleTasks.length > 0 && (
        <div className="sidebar-tasks-section">
          <div className="nav-section-title">ROLE TASKS</div>
          <div className="sidebar-tasks-list">
            {roleTasks.map((task) => (
              <button
                key={task.id}
                className={`sidebar-task-btn ${activeTab === task.tab ? "active" : ""}`}
                onClick={() => handleNavClick(task.tab)}
                title={`Launch task: ${task.label}`}
              >
                <span className="task-icon">{task.icon}</span>
                <span className="task-label">{task.label}</span>
                <span className="task-arrow">→</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 5. User Footer Card */}
      {user && (
        <div className="sidebar-footer">
          <div className="user-summary-card" onClick={onOpenProfile}>
            <div className="user-avatar-badge">{user.avatar || "U"}</div>
            {!isCollapsed && (
              <div className="user-info-text">
                <div className="user-display-name">{user.name}</div>
                <div className={`user-role-tag role-${user.role || "analyst"}`}>
                  {roleConfig.icon} {user.role?.toUpperCase()}
                </div>
              </div>
            )}
            {!isCollapsed && (
              <button
                className="user-exit-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  onLogout();
                }}
                title="Sign Out"
              >
                ⎋
              </button>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
