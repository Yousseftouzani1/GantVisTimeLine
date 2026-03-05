import { FLEET, LEGS } from "../data/mockFlights";
import { SERVICE_COLORS, STATE_COLORS } from "../constants/ganttConstants";

export default function FleetView() {
    // Compute per-aircraft stats
    const fleetWithStats = FLEET.map(ac => {
        const acLegs = LEGS.filter(l => l.reg === ac.reg);
        const delayed = acLegs.filter(l => l.delay > 0).length;
        const services = [...new Set(acLegs.map(l => l.service))];
        const lastState = acLegs.at(-1)?.state ?? "—";
        return { ...ac, legs: acLegs.length, delayed, services, lastState };
    });

    return (
        <div className="view-container">
            <div className="view-header">
                <h2 className="view-title">Flotte</h2>
                <span className="view-subtitle">{FLEET.length} appareils · {LEGS.length} legs aujourd'hui</span>
            </div>

            <div className="fleet-grid">
                {fleetWithStats.map(ac => {
                    const sc = SERVICE_COLORS[ac.services[0]] || SERVICE_COLORS.PAX;
                    const stateColor = STATE_COLORS[ac.lastState] || "#64748b";
                    return (
                        <div key={ac.reg} className="fleet-card">
                            {/* Header */}
                            <div className="fleet-card-header" style={{ borderLeftColor: sc.bar }}>
                                <div>
                                    <div className="fleet-card-reg">{ac.reg}</div>
                                    <div className="fleet-card-type">{ac.subtype}</div>
                                </div>
                                <span
                                    className="fleet-card-state"
                                    style={{ color: stateColor, background: `${stateColor}18`, borderColor: `${stateColor}40` }}
                                >
                                    {ac.lastState}
                                </span>
                            </div>

                            {/* Stats row */}
                            <div className="fleet-card-stats">
                                <div className="fleet-stat">
                                    <span className="fleet-stat-label">Legs</span>
                                    <span className="fleet-stat-value">{ac.legs}</span>
                                </div>
                                <div className="fleet-stat">
                                    <span className="fleet-stat-label">Sièges</span>
                                    <span className="fleet-stat-value">{ac.seats}</span>
                                </div>
                                <div className="fleet-stat">
                                    <span className="fleet-stat-label">Retards</span>
                                    <span className="fleet-stat-value" style={{ color: ac.delayed > 0 ? "#ef4444" : "#22c55e" }}>
                                        {ac.delayed}
                                    </span>
                                </div>
                            </div>

                            {/* Services */}
                            <div className="fleet-card-services">
                                {ac.services.map(svc => (
                                    <span
                                        key={svc}
                                        className="row-svc-badge"
                                        style={{ color: SERVICE_COLORS[svc]?.text, background: SERVICE_COLORS[svc]?.bg }}
                                    >
                                        {svc}
                                    </span>
                                ))}
                            </div>

                            {/* Flights list */}
                            {ac.legs > 0 && (
                                <div className="fleet-card-flights">
                                    {LEGS.filter(l => l.reg === ac.reg).map(l => (
                                        <div key={l.id} className="fleet-flight-item">
                                            <span className="fleet-fn">{l.fn}</span>
                                            <span className="fleet-route">{l.dep}→{l.arr}</span>
                                            <span className="fleet-time">{l.depUtc}Z</span>
                                            <span
                                                className="fleet-state-mini"
                                                style={{ color: STATE_COLORS[l.state] || "#64748b" }}
                                            >
                                                {l.state}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
