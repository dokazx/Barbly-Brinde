import Link from "next/link";

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--black)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", textAlign: "center" }}>
      <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 16 }}>
        Plataforma Exclusiva
      </p>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 600, color: "var(--white)", marginBottom: 16, lineHeight: 1.1 }}>
        Barber<span style={{ color: "var(--gold-bright)" }}>Growth</span>
      </h1>
      <p style={{ fontSize: 16, color: "var(--text)", maxWidth: 480, marginBottom: 40, lineHeight: 1.7 }}>
        Marketing digital de alto desempenho construido exclusivamente para barbearias. Acesso por chave personalizada.
      </p>
      <Link href="/login" style={{
        display: "inline-flex", alignItems: "center", gap: 10,
        background: "var(--gold)", color: "var(--black)",
        padding: "14px 32px", borderRadius: 6, textDecoration: "none",
        fontSize: 14, fontWeight: 600, letterSpacing: 0.3,
        transition: "background 0.2s",
      }}>
        Acessar painel
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </Link>
      <p style={{ marginTop: 24, fontSize: 12, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
        Ja tem sua chave de acesso — use em /login
      </p>
    </div>
  );
}
