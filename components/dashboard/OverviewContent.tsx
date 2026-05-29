"use client";
import { ClientData } from "@/lib/clients";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const fmt = (n: number) =>
  n >= 1000 ? `R$${(n / 1000).toFixed(1)}k` : `R$${n}`;

function MetricCard({
  label, value, delta, format = "number", accent = false,
}: {
  label: string; value: number; delta: number; format?: "number" | "currency" | "percent" | "rating"; accent?: boolean;
}) {
  const isUp = delta > 0;
  const displayVal = format === "currency" ? fmt(value)
    : format === "percent" ? `${value}%`
    : format === "rating" ? value.toFixed(1)
    : value.toLocaleString("pt-BR");

  return (
    <div style={{
      background: accent ? "linear-gradient(135deg, var(--card), rgba(184,150,62,0.05))" : "var(--card)",
      border: `1px solid ${accent ? "var(--gold-border)" : "var(--border)"}`,
      borderRadius: 10,
      padding: "22px 24px",
      position: "relative",
      overflow: "hidden",
    }}>
      {accent && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "linear-gradient(90deg, transparent, var(--gold), transparent)",
        }} />
      )}
      <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 10 }}>
        {label}
      </p>
      <p style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 600, color: "var(--white)", lineHeight: 1, marginBottom: 8 }}>
        {displayVal}
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{
          fontSize: 11, fontWeight: 600, color: isUp ? "var(--green-bright)" : "var(--red-bright)",
          fontFamily: "var(--font-mono)",
        }}>
          {isUp ? "+" : ""}{delta}{format === "percent" || format === "rating" ? "" : "%"}
        </span>
        <span style={{ fontSize: 11, color: "var(--text-dim)" }}>vs mês anterior</span>
      </div>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: 8, padding: "12px 16px",
    }}>
      <p style={{ fontSize: 11, color: "var(--text-dim)", marginBottom: 6, fontFamily: "var(--font-mono)" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} style={{ fontSize: 13, color: p.color, fontFamily: "var(--font-mono)" }}>
          {p.dataKey === "value" ? "Real" : "Meta"}: {fmt(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function OverviewContent({ client }: { client: ClientData }) {
  const { metrics, monthlyRevenue, actionItems } = client;
  const critical = actionItems.filter((a) => a.priority === "critical" || a.priority === "high").slice(0, 4);

  const priorityColor: Record<string, string> = {
    critical: "var(--red-bright)",
    high: "var(--gold-bright)",
    medium: "var(--text)",
    low: "var(--text-dim)",
  };
  const priorityLabel: Record<string, string> = {
    critical: "Critico",
    high: "Alto",
    medium: "Medio",
    low: "Baixo",
  };

  return (
    <div style={{ padding: "36px 40px" }} className="animate-fade">
      {/* Header */}
      <div style={{ marginBottom: 36 }}>
        <p style={{ fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "var(--gold)", fontFamily: "var(--font-mono)", marginBottom: 8 }}>
          Visao Geral
        </p>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 600, color: "var(--white)", marginBottom: 4 }}>
          {client.name}
        </h1>
        <p style={{ fontSize: 13, color: "var(--text)" }}>
          {client.neighborhood}, {client.city} — {client.state} · Desde {client.since}
        </p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 32 }}>
        <MetricCard label="Faturamento" value={metrics.revenue.value} delta={metrics.revenue.delta} format="currency" accent />
        <MetricCard label="Agendamentos" value={metrics.appointments.value} delta={metrics.appointments.delta} />
        <MetricCard label="Novos Clientes" value={metrics.newClients.value} delta={metrics.newClients.delta} />
        <MetricCard label="Ticket Medio" value={metrics.avgTicket.value} delta={metrics.avgTicket.delta} format="currency" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 32 }}>
        <MetricCard label="Retencao" value={metrics.retention.value} delta={metrics.retention.delta} format="percent" />
        <MetricCard label="Custo / Cliente" value={metrics.costPerClient.value} delta={Math.abs(metrics.costPerClient.delta)} format="currency" />
        <MetricCard label="Nota Google" value={metrics.googleRating.value} delta={metrics.googleRating.delta} format="rating" accent />
        <MetricCard label="Seguidores" value={metrics.followers.value} delta={metrics.followers.delta} />
      </div>

      {/* Revenue chart + actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 20 }}>
        {/* Chart */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "24px 24px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
            <div>
              <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>
                Evolucao de Faturamento
              </p>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 20, color: "var(--white)", fontWeight: 600 }}>
                {fmt(monthlyRevenue[monthlyRevenue.length - 1].value)}
                <span style={{ fontSize: 13, color: "var(--text-dim)", fontFamily: "var(--font-body)", fontWeight: 400, marginLeft: 8 }}>
                  este mes
                </span>
              </p>
            </div>
            <span className="tag tag-green">
              <span style={{ fontFamily: "var(--font-mono)" }}>+{metrics.revenue.delta}%</span>
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={monthlyRevenue} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#b8963e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#b8963e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="targetGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4d9970" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#4d9970" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#5a554e", fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#5a554e", fontFamily: "var(--font-mono)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v / 1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="target" stroke="#4d9970" strokeWidth={1} strokeDasharray="4 4" fill="url(#targetGrad)" dot={false} />
              <Area type="monotone" dataKey="value" stroke="#b8963e" strokeWidth={2} fill="url(#goldGrad)" dot={{ fill: "#b8963e", r: 3, strokeWidth: 0 }} activeDot={{ r: 5, fill: "#d4a84b" }} />
            </AreaChart>
          </ResponsiveContainer>
          <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 16, height: 2, background: "var(--gold)" }} />
              <span style={{ fontSize: 11, color: "var(--text-dim)" }}>Faturamento real</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 16, height: 1, background: "var(--green-bright)", borderTop: "1px dashed var(--green-bright)" }} />
              <span style={{ fontSize: 11, color: "var(--text-dim)" }}>Meta</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: "24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--text-dim)", fontFamily: "var(--font-mono)" }}>
              Acoes Prioritarias
            </p>
            <a href="/dashboard/acoes" style={{ fontSize: 11, color: "var(--gold)", textDecoration: "none" }}>Ver todas</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {critical.map((item, i) => (
              <div key={i} style={{
                padding: "14px 0",
                borderBottom: i < critical.length - 1 ? "1px solid var(--border)" : "none",
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <div style={{
                    width: 5, height: 5, borderRadius: "50%", marginTop: 5, flexShrink: 0,
                    background: priorityColor[item.priority],
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12, fontWeight: 500, color: "var(--white)", lineHeight: 1.4, marginBottom: 4 }}>
                      {item.action}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 10, color: priorityColor[item.priority], fontFamily: "var(--font-mono)" }}>
                        {priorityLabel[item.priority]}
                      </span>
                      <span style={{ fontSize: 10, color: "var(--text-dim)" }}>·</span>
                      <span style={{ fontSize: 10, color: "var(--text-dim)" }}>{item.category}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
