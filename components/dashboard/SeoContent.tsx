"use client";
import { ClientData } from "@/lib/clients";

const trendArrow = (t: "up" | "down" | "stable") =>
  t === "up" ? { symbol: "↑", color: "var(--green-bright)" }
  : t === "down" ? { symbol: "↓", color: "var(--red-bright)" }
  : { symbol: "→", color: "var(--text-dim)" };

const positionBg = (pos: number) =>
  pos <= 3 ? "rgba(77,153,112,0.08)" : pos <= 10 ? "rgba(184,150,62,0.08)" : "rgba(192,72,72,0.06)";

const positionColor = (pos: number) =>
  pos <= 3 ? "var(--green-bright)" : pos <= 10 ? "var(--gold-bright)" : "var(--red-bright)";

export default function SeoContent({ client }: { client: ClientData }) {
  const { seo, name, city, neighborhood } = client;

  const scores = [
    { label: "Domain Authority", value: seo.domainAuthority, max: 100, note: "Construir mais backlinks locais" },
    { label: "Backlinks", value: Math.min(100, (seo.backlinks / 200) * 100), max: 100, note: `${seo.backlinks} backlinks ativos` },
    { label: "Local Pack", value: seo.localPackRank === 1 ? 100 : seo.localPackRank === 2 ? 70 : 40, max: 100, note: `Posicao #${seo.localPackRank} no Google Maps` },
  ];

  return (
    <div style={{ padding: "36px 40px" }} className="animate-fade">
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          SEO Local
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>
          Posicionamento Organico
        </h1>
        <p style={{ fontSize: 13, color: "var(--text)" }}>
          Visibilidade de {name} nas buscas do Google em {neighborhood}, {city}
        </p>
      </div>

      {/* Authority scores */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>
        {scores.map((s, i) => (
          <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24 }}>
            <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 14 }}>
              {s.label}
            </p>
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, color: "var(--white)" }}>
                  {s.label === "Backlinks" ? seo.backlinks : s.label === "Domain Authority" ? seo.domainAuthority : `#${seo.localPackRank}`}
                </span>
                <span style={{ fontSize: 11, color: "var(--text-dim)" }}>
                  {s.label === "Local Pack" ? "Google Maps" : `/ ${s.max}`}
                </span>
              </div>
              <div style={{ height: 4, background: "var(--border)", borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%", width: `${s.value}%`, borderRadius: 2,
                  background: s.value > 60 ? "var(--green-bright)" : s.value > 30 ? "var(--gold)" : "var(--red-bright)",
                  transition: "width 1s ease",
                }} />
              </div>
            </div>
            <p style={{ fontSize: 11, color: "var(--text-dim)" }}>{s.note}</p>
          </div>
        ))}
      </div>

      {/* Keywords table */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", marginBottom: 20 }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
              Palavras-chave Monitoradas
            </p>
            <p style={{ fontFamily: "var(--font-display)", fontSize: 18, color: "var(--white)", fontWeight: 600 }}>
              {seo.keywords.length} termos rastreados
            </p>
          </div>
          <span className="tag tag-gold">{city}, {client.state}</span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Palavra-chave", "Posicao Google", "Volume/mes", "Tendencia", "Oportunidade"].map((h) => (
                <th key={h} style={{
                  padding: "12px 24px", textAlign: "left",
                  fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase",
                  color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontWeight: 500,
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {seo.keywords.map((kw, i) => {
              const trend = trendArrow(kw.trend);
              const opp = kw.position > 3 ? "Otimizar GMB + conteudo" : kw.position > 1 ? "Fortalecer com avaliações" : "Manter e defender";
              return (
                <tr key={i} style={{
                  borderBottom: i < seo.keywords.length - 1 ? "1px solid var(--border)" : "none",
                  transition: "background 0.15s",
                }}>
                  <td style={{ padding: "16px 24px" }}>
                    <p style={{ fontSize: 13, color: "var(--white)", fontFamily: "var(--font-mono)" }}>{kw.term}</p>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <div style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      background: positionBg(kw.position),
                      padding: "4px 10px", borderRadius: 4,
                    }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: positionColor(kw.position), fontFamily: "var(--font-mono)" }}>
                        #{kw.position}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <span style={{ fontSize: 12, color: "var(--text)", fontFamily: "var(--font-mono)" }}>
                      {kw.volume.toLocaleString("pt-BR")}
                    </span>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <span style={{ fontSize: 14, color: trend.color, fontWeight: 600 }}>{trend.symbol}</span>
                  </td>
                  <td style={{ padding: "16px 24px" }}>
                    <span style={{ fontSize: 11, color: "var(--text-dim)" }}>{opp}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* SEO Checklist */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24 }}>
        <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 16 }}>
          Checklist de SEO Local — {name}
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
          {[
            { item: "Google Meu Negocio verificado e otimizado", done: true },
            { item: "Fotos atualizadas semanalmente", done: seo.localPackRank <= 2 },
            { item: "Resposta a 100% das avaliacoes", done: client.metrics.googleRating.value >= 4.8 },
            { item: "Nome, endereco e telefone consistentes", done: true },
            { item: "Website otimizado para mobile", done: true },
            { item: "Schema markup LocalBusiness", done: seo.domainAuthority > 20 },
            { item: "Paginas de bairro criadas", done: seo.backlinks > 50 },
            { item: "Link building local ativo", done: seo.backlinks > 50 },
            { item: "Posts semanais no GMB", done: seo.localPackRank === 1 },
            { item: "Citacoes em diretorios locais", done: seo.domainAuthority > 15 },
          ].map((c, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "12px 0",
              borderBottom: i < 8 ? "1px solid var(--border)" : "none",
              paddingRight: i % 2 === 0 ? 24 : 0,
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: 3, flexShrink: 0,
                background: c.done ? "rgba(77,153,112,0.12)" : "transparent",
                border: `1px solid ${c.done ? "rgba(77,153,112,0.3)" : "var(--border)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {c.done && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--green-bright)" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </div>
              <span style={{ fontSize: 12, color: c.done ? "var(--text)" : "var(--text-dim)" }}>{c.item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
