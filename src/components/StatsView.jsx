import { LEGS } from "../data/mockFlights";
import { SERVICE_COLORS, STATE_COLORS } from "../constants/ganttConstants";

// Compute stats from mock data
const totalLegs = LEGS.length;
const delayed = LEGS.filter(l => l.delay > 0);
const cancelled = LEGS.filter(l => l.state === "Cancelled");
const ontime = LEGS.filter(l => l.delay === 0 && l.state !== "Cancelled");
const avgDelay = delayed.length > 0
    ? Math.round(delayed.reduce((s, l) => s + l.delay, 0) / delayed.length)
    : 0;

const byService = Object.entries(
    LEGS.reduce((acc, l) => { acc[l.service] = (acc[l.service] || 0) + 1; return acc; }, {})
).sort((a, b) => b[1] - a[1]);

const byState = Object.entries(
    LEGS.reduce((acc, l) => { acc[l.state] = (acc[l.state] || 0) + 1; return acc; }, {})
).sort((a, b) => b[1] - a[1]);

const delayedLegs = [...delayed].sort((a, b) => b.delay - a.delay);

function StatCard({ label, value, sub, accent }) {
    return (
        <div className="stat-card">
            <div className="stat-accent" style={{ background: accent }} />
            <div className="stat-value" style={{ color: accent }}>{value}</div>
            <div className="stat-label">{label}</div>
            {sub && <div className="stat-sub">{sub}</div>}
        </div>
    );
}

function BarChart({ data, colorFn }) {
    const max = Math.max(...data.map(d => d[1]));
    return (
        <div className="bar-chart">
            {data.map(([key, val]) => (
                <div key={key} className="bar-row">
                    <span className="bar-key">{key}</span>
                    <div className="bar-track">
                        <div
                            className="bar-fill"
                            style={{
                                width: `${(val / max) * 100}%`,
                                background: colorFn ? colorFn(key) : "#c8102e",
                            }}
                        />
                    </div>
                    <span className="bar-val">{val}</span>
                </div>
            ))}
        </div>
    );
}

export default function StatsView() {
    return (
        <div className="view-container">
            <div className="view-header">
                <h2 className="view-title">Statistiques</h2>
                <span className="view-subtitle">Tableau de bord opérationnel · {new Date().toLocaleDateString("fr-FR")}</span>
            </div>

            {/* KPI cards */}
            <div className="stats-kpi-row">
                <StatCard label="Total legs" value={totalLegs} accent="#c8102e" />
                <StatCard label="Dans les temps" value={ontime.length} sub={`${Math.round(ontime.length / totalLegs * 100)}%`} accent="#22c55e" />
                <StatCard label="Retards" value={delayed.length} sub={`Moy. +${avgDelay} min`} accent="#ef4444" />
                <StatCard label="Annulations" value={cancelled.length} sub={cancelled.length > 0 ? cancelled.map(l => l.fn).join(", ") : "—"} accent="#6b7280" />
            </div>

            {/* Charts row */}
            <div className="stats-charts-row">
                {/* By service */}
                <div className="stats-card">
                    <div className="stats-card-title">Répartition par service</div>
                    <BarChart
                        data={byService}
                        colorFn={k => SERVICE_COLORS[k]?.bar || "#c8102e"}
                    />
                </div>

                {/* By state */}
                <div className="stats-card">
                    <div className="stats-card-title">Répartition par statut</div>
                    <BarChart
                        data={byState}
                        colorFn={k => STATE_COLORS[k] || "#64748b"}
                    />
                </div>

                {/* Top delays */}
                <div className="stats-card">
                    <div className="stats-card-title">Top retards</div>
                    {delayedLegs.length === 0 ? (
                        <div className="stats-empty">Aucun retard 🎉</div>
                    ) : (
                        <div className="delay-list">
                            {delayedLegs.map(l => (
                                <div key={l.id} className="delay-item">
                                    <span className="delay-fn">{l.fn}</span>
                                    <span className="delay-route">{l.dep}→{l.arr}</span>
                                    <span className="delay-mins">+{l.delay} min</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Legs table */}
            <div className="stats-card" style={{ marginTop: 0 }}>
                <div className="stats-card-title">Tous les vols d'aujourd'hui</div>
                <div className="legs-table-wrap">
                    <table className="legs-table">
                        <thead>
                            <tr>
                                <th>Vol</th><th>Immat.</th><th>Type</th><th>Service</th>
                                <th>DEP</th><th>ARR</th><th>DEP UTC</th><th>ARR UTC</th>
                                <th>Retard</th><th>Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            {LEGS.map(l => (
                                <tr key={l.id}>
                                    <td className="td-mono">{l.fn}</td>
                                    <td className="td-mono">{l.reg}</td>
                                    <td>{l.subtype}</td>
                                    <td>
                                        <span className="row-svc-badge" style={{ color: SERVICE_COLORS[l.service]?.text, background: SERVICE_COLORS[l.service]?.bg }}>
                                            {l.service}
                                        </span>
                                    </td>
                                    <td className="td-airport">{l.dep}</td>
                                    <td className="td-airport">{l.arr}</td>
                                    <td className="td-time">{l.depUtc}Z</td>
                                    <td className="td-time">{l.arrUtc}Z</td>
                                    <td style={{ color: l.delay > 0 ? "#ef4444" : "#22c55e", fontWeight: 700 }}>
                                        {l.delay > 0 ? `+${l.delay}m` : "—"}
                                    </td>
                                    <td>
                                        <span style={{ color: STATE_COLORS[l.state] || "#64748b", fontSize: 11, fontWeight: 600 }}>
                                            {l.state}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
