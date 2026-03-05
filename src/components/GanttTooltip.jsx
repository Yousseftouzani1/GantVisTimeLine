import { SERVICE_COLORS, STATE_COLORS } from "../constants/ganttConstants";

export default function GanttTooltip({ leg, x, y }) {
    if (!leg) return null;
    const sc = SERVICE_COLORS[leg.service] || SERVICE_COLORS.PAX;

    const statusColor = STATE_COLORS[leg.state] || "#64748b";

    return (
        <div
            className="gantt-tooltip"
            style={{ left: x + 16, top: y - 10 }}
        >
            {/* Header */}
            <div className="gtt-header">
                <span className="gtt-dot" style={{ background: sc.bar }} />
                <span className="gtt-flight" style={{ color: sc.text }}>{leg.fn}</span>
                <span
                    className="gtt-state"
                    style={{ color: statusColor, background: `${statusColor}20`, border: `1px solid ${statusColor}40` }}
                >
                    {leg.state}
                </span>
            </div>

            {/* Route */}
            <div className="gtt-route">
                <span className="gtt-airport">{leg.dep}</span>
                <svg width="36" height="10" viewBox="0 0 36 10">
                    <line x1="0" y1="5" x2="30" y2="5" stroke={sc.bar} strokeWidth="1.5" />
                    <polygon points="30,2 36,5 30,8" fill={sc.bar} />
                </svg>
                <span className="gtt-airport">{leg.arr}</span>
            </div>

            {/* Grid */}
            <div className="gtt-grid">
                {[
                    ["Immat.", leg.reg],
                    ["Type", leg.subtype],
                    ["Service", leg.service],
                    ["UTC DEP", leg.depUtc + "Z"],
                    ["UTC ARR", leg.arrUtc + "Z"],
                    ...(leg.delay > 0 ? [["Retard", `+${leg.delay} min`]] : []),
                ].map(([k, v]) => (
                    <div key={k} className="gtt-cell">
                        <div className="gtt-cell-label">{k}</div>
                        <div className="gtt-cell-value" style={{ color: k === "Retard" ? "#ef4444" : undefined }}>
                            {v}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
