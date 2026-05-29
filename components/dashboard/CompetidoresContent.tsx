"use client";
import { ClientData } from "@/lib/clients";

export default function CompetidoresContent({ client }: { client: ClientData }) {
  const { competitors, name, metrics, seo } = client;

  return (
    <div style={{ padding: "36px 40px" }} className="animate-fade">
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          Analise de Mercado
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>
          Inteligencia Competitiva
        </h1>
        <p style={{ fontSize: 13, color: "var(--text)" }}>
          Mapeamento de concorrentes diretos de {name}
        </p>
      </div>

      {/* You vs them header */}
      <div style={{
        background: "linear-gradient(135deg, var(--card), rgba(184,150,62,0.04))",
        border: "1px solid var(--gold-border)",
        borderRadius: 10, padding: 24, marginBottom: 24,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span className="tag tag-gold" style={{ marginBottom: 12, display: "inline-flex" }}>Sua posicao</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 26, color: "var(--white)", marginBottom: 4 }}>{name}</h2>
            <p style={{ fontSize: 13, color: "var(--text)" }}>
              #{seo.localPackRank} no Google Maps · {metrics.googleRating.value.toFixed(1)} estrelas
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, textAlign: "center" }}>
            {[
              { label: "Nota Google", value: metrics.googleRating.value.toFixed(1) + " / 5.0" },
              { label: "Local Pack", value: `#${seo.localPackRank}` },
              { label: "Seguidores IG", value: client.ads.instagram.followers.toLocaleString("pt-BR") },
            ].map((s, i) => (
              <div key={i}>
                <p style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--gold-bright)" }}>{s.value}</p>
                <p style={{ fontSize: 10, color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: 1, fontFamily: "var(--font-mono)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Competitors */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
        {competitors.map((comp, i) => {
          const youWin = metrics.googleRating.value > comp.googleRating;
          return (
            <div key={i} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 20 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <p style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--white)", fontWeight: 600 }}>{comp.name}</p>
                    {youWin && <span className="tag tag-green" style={{ fontSize: 9 }}>Voce esta na frente</span>}
                  </div>
                  <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
                    <span style={{ fontSize: 12, color: "var(--text-dim)" }}>{comp.distance} de distancia</span>
                    <span style={{ fontSize: 12, color: "var(--text-dim)" }}>{comp.reviews} avaliacoes no Google</span>
                  </div>
                  <div style={{
                    background: "rgba(77,153,112,0.06)", border: "1px solid rgba(77,153,112,0.15)",
                    borderRadius: 6, padding: "12px 16px",
                  }}>
                    <p style={{ fontSize: 10, letterSpacing: 1, textTransform: "uppercase", color: "var(--green-bright)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
                      Fraqueza identificada
                    </p>
                    <p style={{ fontSize: 13, color: "var(--text)" }}>{comp.weakness}</p>
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>NOTA GOOGLE</p>
                  <p style={{
                    fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600,
                    color: comp.googleRating >= 4.7 ? "var(--gold-bright)" : comp.googleRating >= 4.4 ? "var(--text)" : "var(--red-bright)",
                  }}>
                    {comp.googleRating.toFixed(1)}
                  </p>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, justifyContent: "flex-end", marginTop: 4 }}>
                    {[1,2,3,4,5].map((star) => (
                      <div key={star} style={{
                        width: 8, height: 8, borderRadius: 1,
                        background: star <= Math.round(comp.googleRating) ? "var(--gold)" : "var(--border)",
                      }} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Comparison bars */}
              <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {[
                  { label: "Nota", you: metrics.googleRating.value, them: comp.googleRating, max: 5 },
                  { label: "Avaliacoes", you: Math.min(500, client.ads.instagram.followers / 10), them: comp.reviews, max: Math.max(500, comp.reviews * 1.2) },
                  { label: "Presenca digital", you: client.ads.instagram.followers / 100, them: 20, max: client.ads.instagram.followers / 100 },
                ].map((bar, bi) => (
                  <div key={bi}>
                    <p style={{ fontSize: 10, color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>{bar.label}</p>
                    <div style={{ display: "flex", gap: 6 }}>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 9, color: "var(--gold)", marginBottom: 3 }}>Voce</p>
                        <div style={{ height: 4, background: "var(--border)", borderRadius: 2 }}>
                          <div style={{ height: "100%", width: `${Math.min(100, (bar.you / bar.max) * 100)}%`, background: "var(--gold)", borderRadius: 2 }} />
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 9, color: "var(--text-dim)", marginBottom: 3 }}>Concorrente</p>
                        <div style={{ height: 4, background: "var(--border)", borderRadius: 2 }}>
                          <div style={{ height: "100%", width: `${Math.min(100, (bar.them / bar.max) * 100)}%`, background: "rgba(255,255,255,0.15)", borderRadius: 2 }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Strategic opportunities */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24 }}>
        <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 16 }}>
          Oportunidades estrategicas identificadas
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { title: "Diferenciar pelo conteudo", desc: "Nenhum concorrente proximo tem presenca forte no Instagram. Publique 5x/semana e domine o digital local." },
            { title: "Capturar busca organica", desc: `Palavra-chave "${client.city.toLowerCase()} barbearia" tem alto volume. Com GMB otimizado, voce pode capturar 60% dos cliques.` },
            { title: "Programa de indicacao", desc: "Concorrentes nao oferecem beneficio por indicacao. Implante um programa simples: desconto no proximo corte por cliente indicado." },
            { title: "Agendamento online como diferencial", desc: "A maioria dos concorrentes so atende por ordem de chegada. Agendamento online e diferencial competitivo forte para o cliente moderno." },
          ].map((opp, i) => (
            <div key={i} style={{
              background: "rgba(184,150,62,0.04)", border: "1px solid var(--gold-border)",
              borderRadius: 8, padding: "16px 18px",
            }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--white)", marginBottom: 6 }}>{opp.title}</p>
              <p style={{ fontSize: 12, color: "var(--text)", lineHeight: 1.6 }}>{opp.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
