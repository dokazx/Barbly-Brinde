"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { ClientData } from "@/lib/clients";

const NAV = [
  {
    href: "/dashboard",
    label: "Visao Geral",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    href: "/dashboard/ads",
    label: "Anuncios",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    href: "/dashboard/seo",
    label: "SEO Local",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    href: "/dashboard/conteudo",
    label: "Conteudo",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    href: "/dashboard/competidores",
    label: "Concorrentes",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    href: "/dashboard/acoes",
    label: "Acoes",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

const TIER_LABELS: Record<string, string> = {
  starter: "Starter",
  growth: "Growth",
  dominance: "Dominance",
};

export default function DashboardShell({
  client,
  children,
}: {
  client: ClientData;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--black)" }}>
      {/* Sidebar */}
      <aside style={{
        width: 220,
        flexShrink: 0,
        background: "var(--surface)",
        borderRight: "1px solid var(--border)",
        display: "flex",
        flexDirection: "column",
        position: "sticky",
        top: 0,
        height: "100vh",
        overflow: "auto",
      }}>
        {/* Logo */}
        <div style={{ padding: "28px 20px 20px", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 5,
              border: "1px solid var(--gold-border)", background: "var(--gold-dim)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#b8963e" strokeWidth="2">
                <path d="M6 2v6l-2 4h16l-2-4V2M3 14v4a2 2 0 002 2h14a2 2 0 002-2v-4" />
                <line x1="12" y1="2" x2="12" y2="10" />
              </svg>
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 17, color: "var(--white)", fontWeight: 600 }}>
              Barber<span style={{ color: "var(--gold-bright)" }}>Growth</span>
            </span>
          </div>
          {/* Client info */}
          <div style={{
            background: "var(--gold-dim)", border: "1px solid var(--gold-border)",
            borderRadius: 6, padding: "10px 12px",
          }}>
            <p style={{ fontSize: 11, color: "var(--gold-bright)", fontWeight: 600, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {client.name}
            </p>
            <p style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
              {client.neighborhood} · {client.city}
            </p>
            <div style={{ marginTop: 8 }}>
              <span className="tag tag-gold" style={{ fontSize: 9 }}>{TIER_LABELS[client.tier]}</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "12px 12px" }}>
          <p style={{
            fontSize: 9, letterSpacing: 1.8, textTransform: "uppercase",
            color: "var(--text-dim)", fontFamily: "var(--font-mono)", padding: "8px 8px 6px",
          }}>
            Navegacao
          </p>
          {NAV.map((item) => {
            const active = item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 10px",
                  borderRadius: 6,
                  marginBottom: 2,
                  fontSize: 13,
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "all 0.15s",
                  color: active ? "var(--white)" : "var(--text)",
                  background: active ? "rgba(255,255,255,0.05)" : "transparent",
                  borderLeft: active ? "2px solid var(--gold)" : "2px solid transparent",
                }}
              >
                <span style={{ color: active ? "var(--gold-bright)" : "var(--text-dim)", flexShrink: 0 }}>
                  {item.icon}
                </span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Status + logout */}
        <div style={{ padding: "16px 12px", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
            <div className="status-dot live" />
            <span style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
              Sistema ao vivo
            </span>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="btn btn-ghost"
            style={{ width: "100%", justifyContent: "center", fontSize: 12, padding: "8px 14px" }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
            </svg>
            Sair
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflow: "auto", minWidth: 0 }}>
        {children}
      </main>
    </div>
  );
}
