"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";

const ThreeBackground = dynamic(() => import("@/components/three/Background"), { ssr: false });

export default function LoginPage() {
  const router = useRouter();
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!key.trim()) return;
    setLoading(true);
    setError("");

    const result = await signIn("credentials", {
      key: key.trim().toUpperCase(),
      redirect: false,
    });

    if (result?.ok) {
      router.push("/dashboard");
    } else {
      setError("Chave de acesso inválida. Verifique e tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: "var(--black)" }}>
      <ThreeBackground />

      {/* Radial glow */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 1, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(184,150,62,0.05) 0%, transparent 70%)",
      }} />

      <div style={{ position: "relative", zIndex: 2, width: "100%", maxWidth: 420, padding: "0 24px" }}>

        {/* Logo */}
        <div className="animate-up" style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 16,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 6, border: "1px solid var(--gold-border)",
              background: "var(--gold-dim)", display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b8963e" strokeWidth="1.5">
                <path d="M6 2v6l-2 4h16l-2-4V2M3 14v4a2 2 0 002 2h14a2 2 0 002-2v-4" />
                <line x1="12" y1="2" x2="12" y2="10" />
              </svg>
            </div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--white)", fontWeight: 600, letterSpacing: "-0.5px" }}>
              Barber<span style={{ color: "var(--gold-bright)" }}>Growth</span>
            </span>
          </div>
          <p style={{ fontSize: 12, color: "var(--text-dim)", letterSpacing: 2, textTransform: "uppercase", fontFamily: "var(--font-mono)" }}>
            Plataforma Exclusiva
          </p>
        </div>

        {/* Card */}
        <div className="animate-up delay-100" style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          borderRadius: 12,
          padding: "36px 32px",
          position: "relative",
          overflow: "hidden",
        }}>
          {/* Top accent line */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1,
            background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
          }} />

          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, color: "var(--white)", marginBottom: 6, lineHeight: 1.2 }}>
            Acesso à sua área
          </h1>
          <p style={{ fontSize: 13, color: "var(--text)", marginBottom: 32 }}>
            Insira a chave exclusiva do seu negócio para acessar o painel personalizado.
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: 20 }}>
              <label style={{
                display: "block", fontSize: 11, fontWeight: 500, letterSpacing: 1.5,
                textTransform: "uppercase", color: "var(--text-dim)", marginBottom: 8,
                fontFamily: "var(--font-mono)",
              }}>
                Chave de acesso
              </label>
              <input
                className="input"
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="••••••••••"
                autoComplete="current-password"
                style={{ letterSpacing: key ? 3 : 0 }}
              />
              {error && (
                <p style={{ fontSize: 12, color: "var(--red-bright)", marginTop: 8 }}>
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: "100%", justifyContent: "center", padding: "13px 22px", fontSize: 14 }}
            >
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}>
                    <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                    <path d="M12 2a10 10 0 0110 10" />
                  </svg>
                  Verificando...
                </span>
              ) : (
                <>
                  Acessar painel
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </form>

          <div style={{ marginTop: 28, paddingTop: 24, borderTop: "1px solid var(--border)" }}>
            <p style={{ fontSize: 12, color: "var(--text-dim)", lineHeight: 1.6 }}>
              Sem chave de acesso?{" "}
              <a href="/" style={{ color: "var(--gold)", textDecoration: "none" }}>
                Conheça a plataforma
              </a>{" "}
              e fale com nossa equipe.
            </p>
          </div>
        </div>

        {/* Demo hint */}
        <div className="animate-up delay-200" style={{
          marginTop: 20, padding: "14px 18px",
          border: "1px solid var(--border)", borderRadius: 8,
          background: "rgba(255,255,255,0.01)",
        }}>
          <p style={{ fontSize: 11, color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
            DEMONSTRACAO — tente: KINGS2024 / COROA2024 / VOLT2024
          </p>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
