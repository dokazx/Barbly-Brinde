"use client";
import { ClientData } from "@/lib/clients";

const statusStyle: Record<string, { bg: string; color: string; label: string }> = {
  scheduled: { bg: "rgba(77,153,112,0.08)", color: "var(--green-bright)", label: "Agendado" },
  pending: { bg: "var(--gold-dim)", color: "var(--gold-bright)", label: "Pendente" },
  done: { bg: "rgba(90,85,78,0.15)", color: "var(--text-dim)", label: "Publicado" },
};

const platformColor: Record<string, string> = {
  Instagram: "#E1306C",
  TikTok: "#EE1D52",
  Facebook: "#1877F2",
  YouTube: "#FF0000",
};

const contentIdeas = [
  { type: "Reels", hook: "Antes e depois em 30 segundos", caption: "Mostrar transformacao completa com musica trending. Gravar do angulo do espelho.", engagement: "Alta" },
  { type: "Reels", hook: "Tutorial — como pedir o corte certo", caption: "Conteudo educativo gera salvamentos. Use legenda e subtitulos.", engagement: "Alta" },
  { type: "Post", hook: "Resultado do cliente VIP da semana", caption: "Tag o cliente (com permissao). Storytelling curto sobre o estilo escolhido.", engagement: "Media" },
  { type: "Stories", hook: "Enquete — qual corte esta em alta?", caption: "Use enquete nativa do Instagram. Resultado vira conteudo para o dia seguinte.", engagement: "Alta" },
  { type: "Reels", hook: "Dia na vida do barbeiro", caption: "De 60 segundos. Mostra abertura, atendimentos e fechamento. Humaniza a marca.", engagement: "Muito alta" },
  { type: "Post", hook: "Flatlay dos produtos usados no atendimento", caption: "Luz natural, fundo neutro. Cita marcas para possivel parceria futura.", engagement: "Media" },
  { type: "Stories", hook: "Bastidores — preparacao antes de abrir", caption: "Organizacao das ferramentas, higienizacao. Transmite profissionalismo.", engagement: "Media" },
  { type: "Reels", hook: "3 cortes que todo homem deveria conhecer", caption: "Formato educativo/listicle. Salvar e compartilhar garantidos.", engagement: "Muito alta" },
  { type: "Post", hook: "Depoimento de cliente — print ou video curto", caption: "Prova social e confianca. Peça ao cliente permissao para publicar.", engagement: "Alta" },
];

const engagementColor: Record<string, string> = {
  "Muito alta": "var(--green-bright)",
  "Alta": "var(--gold-bright)",
  "Media": "var(--text)",
};

export default function ConteudoContent({ client }: { client: ClientData }) {
  const { contentCalendar, name } = client;

  return (
    <div style={{ padding: "36px 40px" }} className="animate-fade">
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          Estrategia de Conteudo
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>
          Calendario Editorial
        </h1>
        <p style={{ fontSize: 13, color: "var(--text)" }}>
          Plano semanal personalizado para {name}
        </p>
      </div>

      {/* Weekly calendar */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden", marginBottom: 24 }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
          <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            Proxima semana
          </p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--white)", fontWeight: 600 }}>
            7 publicacoes planejadas
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 0 }}>
          {contentCalendar.map((item, i) => {
            const s = statusStyle[item.status];
            const pColor = platformColor[item.platform] ?? "var(--text-dim)";
            return (
              <div key={i} style={{
                padding: "20px 16px",
                borderRight: i < 6 ? "1px solid var(--border)" : "none",
                display: "flex", flexDirection: "column", gap: 10,
              }}>
                <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
                  {item.day}
                </p>
                <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid var(--border)", borderRadius: 6, padding: "10px 10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 6 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: pColor, flexShrink: 0 }} />
                    <span style={{ fontSize: 9, color: "var(--text-dim)", fontFamily: "var(--font-mono)", letterSpacing: 0.5 }}>{item.platform}</span>
                  </div>
                  <p style={{ fontSize: 11, color: "var(--white)", lineHeight: 1.4, marginBottom: 8 }}>{item.type}</p>
                  <p style={{ fontSize: 10, color: "var(--text-dim)", lineHeight: 1.4 }}>{item.title}</p>
                  <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 4, background: s.bg, padding: "2px 7px", borderRadius: 3 }}>
                    <span style={{ fontSize: 9, color: s.color, fontFamily: "var(--font-mono)" }}>{s.label}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Content idea bank */}
      <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, overflow: "hidden" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)" }}>
          <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            Banco de Ideias
          </p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--white)", fontWeight: 600 }}>
            Formatos de alto desempenho para barbearia
          </p>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {["Formato", "Gancho / Ideia", "Instrucao de execucao", "Engajamento esperado"].map((h) => (
                <th key={h} style={{
                  padding: "12px 24px", textAlign: "left",
                  fontSize: 10, letterSpacing: 1.2, textTransform: "uppercase",
                  color: "var(--text-dim)", fontFamily: "var(--font-mono)", fontWeight: 500,
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {contentIdeas.map((idea, i) => (
              <tr key={i} style={{ borderBottom: i < contentIdeas.length - 1 ? "1px solid var(--border)" : "none" }}>
                <td style={{ padding: "16px 24px" }}>
                  <span className="tag tag-gold" style={{ fontSize: 9 }}>{idea.type}</span>
                </td>
                <td style={{ padding: "16px 24px" }}>
                  <p style={{ fontSize: 13, color: "var(--white)", fontWeight: 500 }}>{idea.hook}</p>
                </td>
                <td style={{ padding: "16px 24px", maxWidth: 300 }}>
                  <p style={{ fontSize: 12, color: "var(--text)", lineHeight: 1.5 }}>{idea.caption}</p>
                </td>
                <td style={{ padding: "16px 24px" }}>
                  <span style={{ fontSize: 12, color: engagementColor[idea.engagement] ?? "var(--text)", fontWeight: 500 }}>
                    {idea.engagement}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
