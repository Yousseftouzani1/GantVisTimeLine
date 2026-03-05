import { SERVICE_COLORS } from "../constants/ganttConstants";

export default function GanttLegend({ activeService, onServiceClick }) {
    return (
        <div className="legend-bar">
            <span className="legend-title">Services :</span>
            {Object.entries(SERVICE_COLORS).map(([key, val]) => {
                const isActive = activeService === key;
                const isDimmed = activeService !== "Tous" && !isActive;
                return (
                    <button
                        key={key}
                        className="legend-chip"
                        onClick={() => onServiceClick(isActive ? "Tous" : key)}
                        style={{
                            borderColor: isActive ? val.bar : "transparent",
                            opacity: isDimmed ? 0.35 : 1,
                        }}
                    >
                        <span className="legend-dot" style={{ background: val.bar }} />
                        <span style={{ color: isActive ? val.text : "var(--color-dim)", fontWeight: isActive ? 700 : 400 }}>
                            {key}
                        </span>
                    </button>
                );
            })}
            <div style={{ marginLeft: "auto", color: "var(--color-dimmer)", fontSize: 9, letterSpacing: 1 }}>
                Ctrl+Molette · Clic = détails · Survol = aperçu
            </div>
        </div>
    );
}
