import { useState, useEffect, useCallback } from "https://esm.sh/react@18.2.0";
import { api } from "../services/api.js";

export const PRESET_PERSONAS = [
  {
    role: "admin",
    name: "Alex Vance",
    email: "admin@axiom.ai",
    title: "Enterprise Administrator",
    avatar: "AV",
    tenant: "default_tenant",
    badgeLabel: "Full Control",
    desc: "Administrative privileges: System telemetry, partition management, RAGAS benchmarks, and master governance.",
    icon: "👑",
  },
  {
    role: "analyst",
    name: "Sarah Chen",
    email: "analyst@axiom.ai",
    title: "Senior Legal & Financial Analyst",
    avatar: "SC",
    tenant: "legal_contracts",
    badgeLabel: "Analysis & Synthesis",
    desc: "Query the SCORE cyclical engine, resolve contract contradictions, and inspect citation deep-links.",
    icon: "📊",
  },
  {
    role: "auditor",
    name: "Marcus Stone",
    email: "auditor@axiom.ai",
    title: "SOC-2 Compliance Officer",
    avatar: "MS",
    tenant: "financial_filings",
    badgeLabel: "Read-Only Audit",
    desc: "Verify zero-hallucination proofs, inspect immutable audit trails, and generate cryptographic certificates.",
    icon: "🛡️",
  },
];

export const ROLE_CONFIGS = {
  analyst: {
    id: "analyst",
    label: "Senior Analyst",
    shortLabel: "Analyst",
    icon: "📊",
    badge: "Analysis & Synthesis",
    tagline: "Legal & Financial Reasoning Studio",
    defaultTab: "analyst_inquiry",
    defaultTenant: "legal_contracts",
    tabs: [
      { id: "analyst_inquiry", icon: "💬", label: "Reasoning Studio", badge: "SCORE" },
      { id: "analyst_diff", icon: "⚖️", label: "Contract Diff", badge: "M&A" },
      { id: "analyst_vault", icon: "📚", label: "Contract Vault", badge: null },
    ],
    tasks: [
      { id: "task_diff", label: "M&A Precedence Diff", tab: "analyst_diff", icon: "⚖️" },
      { id: "task_query", label: "Query Complex Agreement", tab: "analyst_inquiry", icon: "💬" },
      { id: "task_upload", label: "Ingest Deal Document", tab: "analyst_vault", icon: "📤" },
    ],
  },
  auditor: {
    id: "auditor",
    label: "Compliance Auditor",
    shortLabel: "Auditor",
    icon: "🛡️",
    badge: "SOC-2 Compliance",
    tagline: "Zero-Hallucination Audit & Proof Suite",
    defaultTab: "auditor_history",
    defaultTenant: "financial_filings",
    tabs: [
      { id: "auditor_history", icon: "📜", label: "Audit Trail Log", badge: "Immutable" },
      { id: "auditor_proofs", icon: "🛡️", label: "Proof Inspector", badge: "0-Bluff" },
      { id: "auditor_cert", icon: "📑", label: "Certificate Center", badge: "SOC-2" },
      { id: "auditor_vault", icon: "🔒", label: "Compliance Vault", badge: "Read-Only" },
    ],
    tasks: [
      { id: "task_cert", label: "Export SOC-2 Certificate", tab: "auditor_cert", icon: "📑" },
      { id: "task_proofs", label: "Inspect Grounding Proofs", tab: "auditor_proofs", icon: "🛡️" },
      { id: "task_audit_log", label: "Review Audit Timeline", tab: "auditor_history", icon: "📜" },
    ],
  },
  admin: {
    id: "admin",
    label: "Enterprise Admin",
    shortLabel: "Admin",
    icon: "👑",
    badge: "Full Control",
    tagline: "Platform Governance & Infrastructure Telemetry",
    defaultTab: "admin_telemetry",
    defaultTenant: "default_tenant",
    tabs: [
      { id: "admin_telemetry", icon: "⚡", label: "System Telemetry", badge: "Live" },
      { id: "admin_partitions", icon: "🏢", label: "Tenant Partitions", badge: null },
      { id: "admin_benchmarks", icon: "📊", label: "Quality Suite", badge: "RAGAS" },
      { id: "admin_governance", icon: "🗄️", label: "Master Governance", badge: "Global" },
    ],
    tasks: [
      { id: "task_benchmarks", label: "Run Golden Quality Suite", tab: "admin_benchmarks", icon: "📊" },
      { id: "task_partitions", label: "Manage Tenant Partitions", tab: "admin_partitions", icon: "🏢" },
      { id: "task_telemetry", label: "Inspect Qdrant Vector Health", tab: "admin_telemetry", icon: "⚡" },
    ],
  },
};

export function useAuth() {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem("axiom_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    try {
      return sessionStorage.getItem("axiom_token") || null;
    } catch {
      return null;
    }
  });

  const [activeTenant, setActiveTenant] = useState(() => {
    try {
      const saved = sessionStorage.getItem("axiom_user");
      if (saved) {
        const u = JSON.parse(saved);
        return u.default_tenant || "default_tenant";
      }
    } catch {
      // fallback
    }
    return "default_tenant";
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user?.default_tenant) {
      setActiveTenant(user.default_tenant);
    }
  }, [user]);

  const login = useCallback(async ({ email, password, role, tenant }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.login({ email, password, role });
      setUser(data.user);
      setToken(data.token);
      sessionStorage.setItem("axiom_user", JSON.stringify(data.user));
      sessionStorage.setItem("axiom_token", data.token);
      if (tenant) {
        setActiveTenant(tenant);
      } else if (data.user?.default_tenant) {
        setActiveTenant(data.user.default_tenant);
      }
      return { success: true, user: data.user };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.register(userData);
      setUser(data.user);
      setToken(data.token);
      sessionStorage.setItem("axiom_user", JSON.stringify(data.user));
      sessionStorage.setItem("axiom_token", data.token);
      setActiveTenant(data.user.default_tenant || "default_tenant");
      return { success: true, user: data.user };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    sessionStorage.removeItem("axiom_user");
    sessionStorage.removeItem("axiom_token");
  }, []);

  const updateProfile = useCallback(async (profileData) => {
    if (!token) return { success: false, error: "Unauthenticated" };
    try {
      const res = await api.updateProfile(token, profileData);
      setUser(res.user);
      sessionStorage.setItem("axiom_user", JSON.stringify(res.user));
      if (profileData.default_tenant) setActiveTenant(profileData.default_tenant);
      return { success: true, user: res.user };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [token]);

  const changePassword = useCallback(async (currentPassword, newPassword) => {
    if (!token) return { success: false, error: "Unauthenticated" };
    try {
      const res = await api.changePassword(token, currentPassword, newPassword);
      return { success: true, message: res.message };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }, [token]);

  const updateActiveTenant = useCallback((newTenant) => {
    if (user && user.role !== "admin") {
      // Non-admins are strictly isolated to their own workspace
      return;
    }
    setActiveTenant(newTenant);
  }, [user]);

  // Fast persona/role switcher for live role testing & demonstration
  const switchRole = useCallback((targetRoleId) => {
    const persona = PRESET_PERSONAS.find((p) => p.role === targetRoleId);
    if (persona) {
      const newUser = {
        id: `user_${targetRoleId}`,
        email: persona.email,
        name: persona.name,
        role: persona.role,
        title: persona.title,
        avatar: persona.avatar,
        default_tenant: persona.tenant,
        permissions: targetRoleId === "admin" 
          ? ["all"] 
          : targetRoleId === "analyst" 
          ? ["query", "ingest", "contradiction"] 
          : ["read_audit", "export_cert", "view_docs"],
      };
      setUser(newUser);
      setActiveTenant(persona.tenant);
      sessionStorage.setItem("axiom_user", JSON.stringify(newUser));
      return newUser;
    }
    return null;
  }, []);

  return {
    user,
    token,
    activeTenant,
    setActiveTenant: updateActiveTenant,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    switchRole,
  };
}
