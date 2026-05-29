"use client";
import { ClientData } from "@/lib/clients";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from "recharts";

function StatRow({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 0", borderBottom: "1px solid var(--border)",
    }}>
      <div>
        <p style={{ fontSize: 12, color: "var(--text)" }}>{label}</p>
        {note && <p style={{ fontSize: 10, color: "var(--text-dim)", marginTop: 2 }}>{note}</p>}
      </div>
      <p style={{ fontSize: 14, fontWeight: 600, color: "var(--white)", fontFamily: "var(--font-mono)" }}>{value}</p>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 6, padding: "10px 14px" }}>
      <p style={{ fontSize: 11, color: "var(--text-dim)", marginBottom: 4 }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ fontSize: 12, color: p.color, fontFamily: "var(--font-mono)" }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  );
};

export default function AdsContent({ client }: { client: ClientData }) {
  const { ads } = client;

  const performanceData = [
    { label: "Google CTR", value: ads.google.ctr, benchmark: 5.2, full: ads.google.ctr },
    { label: "Meta Engaj.", value: ads.meta.engagement, benchmark: 2.8, full: ads.meta.engagement },
    { label: "Insta. Engaj.", value: ads.instagram.avgEngagement, benchmark: 3.5, full: ads.instagram.avgEngagement },
  ];

  const radarData = [
    { metric: "Alcance", value: 80, max: 100 },
    { metric: "Conversao", value: Math.min(100, ads.google.ctr * 10), max: 100 },
    { metric: "Engajamento", value: Math.min(100, ads.instagram.avgEngagement * 12), max: 100 },
    { metric: "Custo-efic.", value: Math.min(100, (20 / ads.google.cpa) * 100), max: 100 },
    { metric: "Audiencia", value: Math.min(100, ads.meta.reach / 500), max: 100 },
    { metric: "Volume", value: Math.min(100, ads.google.impressions / 400), max: 100 },
  ];

  return (
    <div style={{ padding: "36px 40px" }} className="animate-fade">
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          Gestao de Anuncios
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>
          Performance de Midia Paga
        </h1>
        <p style={{ fontSize: 13, color: "var(--text)" }}>
          Resumo consolidado de Google Ads, Meta Ads e Instagram para {client.name}
        </p>
      </div>

      {/* Platform cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 28 }}>

        {/* Google */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, #4285F4, transparent)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, background: "rgba(66,133,244,0.12)", border: "1px solid rgba(66,133,244,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 14 }}>G</span>
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>Google Ads</p>
              <p style={{ fontSize: 10, color: "var(--text-dim)" }}>Search + Display</p>
            </div>
          </div>
          <StatRow label="Orcamento mensal" value={`R$${ads.google.budget}`} />
          <StatRow label="Cliques" value={ads.google.clicks.toLocaleString("pt-BR")} />
          <StatRow label="Impressoes" value={ads.google.impressions.toLocaleString("pt-BR")} />
          <StatRow label="CTR" value={`${ads.google.ctr}%`} note={ads.google.ctr > 5 ? "Acima da media do setor" : "Abaixo da media"} />
          <StatRow label="Conversoes" value={`${ads.google.conversions}`} />
          <div style={{ paddingTop: 12 }}>
            <StatRow label="Custo por cliente" value={`R$${ads.google.cpa.toFixed(2)}`} note="Excelente — media do setor R$18-25" />
          </div>
        </div>

        {/* Meta */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, #0668E1, transparent)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, background: "rgba(6,104,225,0.12)", border: "1px solid rgba(6,104,225,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 14, color: "#4a8ff0" }}>M</span>
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>Meta Ads</p>
              <p style={{ fontSize: 10, color: "var(--text-dim)" }}>Facebook + Instagram</p>
            </div>
          </div>
          <StatRow label="Orcamento mensal" value={`R$${ads.meta.budget}`} />
          <StatRow label="Alcance" value={ads.meta.reach.toLocaleString("pt-BR")} />
          <StatRow label="Taxa de engajamento" value={`${ads.meta.engagement}%`} note={ads.meta.engagement > 3 ? "Acima da media" : "Otimizar criativos"} />
          <StatRow label="Leads gerados" value={`${ads.meta.leads}`} />
          <div style={{ paddingTop: 12 }}>
            <StatRow label="Custo por lead" value={`R$${ads.meta.cpl.toFixed(2)}`} note="Bom — media do setor R$12-20" />
          </div>
        </div>

        {/* Instagram */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 24, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, #E1306C, transparent)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ width: 32, height: 32, borderRadius: 6, background: "rgba(225,48,108,0.1)", border: "1px solid rgba(225,48,108,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 14, color: "#e1306c" }}>IG</span>
            </div>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: "var(--white)" }}>Instagram Organico</p>
              <p style={{ fontSize: 10, color: "var(--text-dim)" }}>Feed + Reels + Stories</p>
            </div>
          </div>
          <StatRow label="Seguidores" value={ads.instagram.followers.toLocaleString("pt-BR")} />
          <StatRow label="Posts este mes" value={`${ads.instagram.posts}`} note="Meta: 20+" />
          <StatRow label="Alcance medio/post" value={ads.instagram.avgReach.toLocaleString("pt-BR")} />
          <div style={{ paddingTop: 12 }}>
            <StatRow label="Taxa de engajamento" value={`${ads.instagram.avgEngagement}%`} note={ads.instagram.avgEngagement > 4 ? "Excelente — top 10%" : "Melhorar consistencia"} />
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 20 }}>
        {/* Bar chart */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "24px 24px 16px" }}>
          <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            CTR e Engajamento vs Benchmark
          </p>
          <p style={{ fontSize: 13, color: "var(--text)", marginBottom: 20 }}>
            Comparativo com a media do setor de barbearia
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={performanceData} barGap={6} barCategoryGap="30%">
              <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#5a554e" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#5a554e", fontFamily: "JetBrains Mono, monospace" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" name="Seu resultado" fill="#b8963e" radius={[3, 3, 0, 0]} />
              <Bar dataKey="benchmark" name="Media do setor" fill="rgba(255,255,255,0.06)" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "24px 24px 16px" }}>
          <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
            Score de Marketing Digital
          </p>
          <p style={{ fontSize: 13, color: "var(--text)", marginBottom: 8 }}>
            Pontuacao consolidada de todos os canais
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="metric" tick={{ fontSize: 10, fill: "#5a554e" }} />
              <Radar dataKey="value" stroke="#b8963e" fill="#b8963e" fillOpacity={0.12} strokeWidth={1.5} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
