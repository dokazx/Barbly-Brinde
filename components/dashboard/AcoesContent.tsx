"use client";
import { ClientData } from "@/lib/clients";

const priorityConfig: Record<string, { color: string; bg: string; border: string; label: string; order: number }> = {
  critical: { color: "var(--red-bright)", bg: "rgba(192,72,72,0.06)", border: "rgba(192,72,72,0.2)", label: "Critico", order: 1 },
  high: { color: "var(--gold-bright)", bg: "var(--gold-dim)", border: "var(--gold-border)", label: "Alto", order: 2 },
  medium: { color: "var(--text)", bg: "rgba(255,255,255,0.03)", border: "var(--border)", label: "Medio", order: 3 },
  low: { color: "var(--text-dim)", bg: "transparent", border: "var(--border)", label: "Baixo", order: 4 },
};

const effortLabel: Record<string, string> = { low: "Baixo esforco", medium: "Esforco medio", high: "Alto esforco" };
const effortColor: Record<string, string> = { low: "var(--green-bright)", medium: "var(--gold)", high: "var(--text-dim)" };

export default function AcoesContent({ client }: { client: ClientData }) {
  const { actionItems, name } = client;
  const sorted = [...actionItems].sort((a, b) => priorityConfig[a.priority].order - priorityConfig[b.priority].order);

  const byPriority = sorted.reduce<Record<string, typeof sorted>>((acc, item) => {
    if (!acc[item.priority]) acc[item.priority] = [];
    acc[item.priority].push(item);
    return acc;
  }, {});

  return (
    <div style={{ padding: "36px 40px" }} className="animate-fade">
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          Plano de Acao
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>
          Acoes Prioritarias
        </h1>
        <p style={{ fontSize: 13, color: "var(--text)" }}>
          Lista de acoes personalizada para crescimento de {name}
        </p>
      </div>

      {/* Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 32 }}>
        {(["critical", "high", "medium", "low"] as const).map((p) => {
          const cfg = priorityConfig[p];
          const count = (byPriority[p] ?? []).length;
          return (
            <div key={p} style={{
              background: cfg.bg, border: `1px solid ${cfg.border}`,
              borderRadius: 10, padding: "20px 24px",
            }}>
              <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: cfg.color, fontFamily: "var(--font-mono)", marginBottom: 8 }}>
                {cfg.label}
              </p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600, color: "var(--white)" }}>{count}</p>
              <p style={{ fontSize: 11, color: "var(--text-dim)", marginTop: 2 }}>
                {count === 1 ? "acao" : "acoes"}
              </p>
            </div>
          );
        })}
      </div>

      {/* Actions by group */}
      {(["critical", "high", "medium", "low"] as const).map((priority) => {
        const items = byPriority[priority] ?? [];
        if (!items.length) return null;
        const cfg = priorityConfig[priority];
        return (
          <div key={priority} style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: cfg.color, flexShrink: 0 }} />
              <p style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: cfg.color, fontFamily: "var(--font-mono)", fontWeight: 600 }}>
                {cfg.label} — {items.length} {items.length === 1 ? "acao" : "acoes"}
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {items.map((item, i) => (
                <div key={i} style={{
                  background: "var(--card)", border: `1px solid var(--border)`,
                  borderLeft: `3px solid ${cfg.color}`,
                  borderRadius: "0 10px 10px 0",
                  padding: "20px 24px",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 20,
                  alignItems: "start",
                }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <span className="tag tag-neutral" style={{ fontSize: 9 }}>{item.category}</span>
                    </div>
                    <p style={{ fontSize: 14, color: "var(--white)", fontWeight: 500, lineHeight: 1.5, marginBottom: 10 }}>
                      {item.action}
                    </p>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      background: "rgba(77,153,112,0.06)", border: "1px solid rgba(77,153,112,0.12)",
                      borderRadius: 5, padding: "6px 12px",
                    }}>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--green-bright)" strokeWidth="2">
                        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                        <polyline points="17 6 23 6 23 12" />
                      </svg>
                      <span style={{ fontSize: 12, color: "var(--green-bright)" }}>{item.impact}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>ESFORCO</p>
                    <p style={{ fontSize: 12, color: effortColor[item.effort], fontWeight: 500 }}>{effortLabel[item.effort]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {/* Footer guidance */}
      <div style={{
        background: "linear-gradient(135deg, var(--card), rgba(184,150,62,0.04))",
        border: "1px solid var(--gold-border)",
        borderRadius: 10, padding: 28, marginTop: 8,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
        <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 10 }}>
          Metodologia de Execucao
        </p>
        <p style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--white)", fontWeight: 600, marginBottom: 8 }}>
          Foque nas acoes criticas e de alto impacto primeiro
        </p>
        <p style={{ fontSize: 13, color: "var(--text)", lineHeight: 1.7, maxWidth: 640 }}>
          Implante as acoes criticas nos proximos 3 dias. Acoes de alto impacto com baixo esforco devem ser feitas ainda essa semana. 
          Reserve acoes de esforco alto para um planejamento de 2 a 4 semanas. Revise este painel semanalmente para acompanhar o progresso.
        </p>
      </div>
    </div>
  );
}
