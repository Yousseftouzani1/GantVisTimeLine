import { LEGS, DATES } from "../data/mockFlights";
import { SERVICE_COLORS, SUBTYPE_OPTIONS } from "../constants/ganttConstants";

const allDeps = ["Tous", ...[...new Set(LEGS.map(l => l.dep))].sort()];
const allArrs = ["Tous", ...[...new Set(LEGS.map(l => l.arr))].sort()];
const allServices = ["Tous", ...Object.keys(SERVICE_COLORS)];
const allDates = ["Tous", ...DATES];
const allSubtypes = SUBTYPE_OPTIONS;

export default function GanttFilterBar({
    filters, onChange,
    zoom, onZoomIn, onZoomOut, onZoomReset,
    onOpenProfiles,
}) {
    const { fDate, fService, fDep, fArr, fFlight, fSubtype } = filters;

    const sel = {
        background: "var(--filter-bg)",
        border: "1px solid var(--filter-border)",
        borderRadius: 8,
        padding: "6px 10px",
        color: "var(--color-muted)",
        fontSize: 11,
        fontWeight: 600,
        cursor: "pointer",
        outline: "none",
        fontFamily: "inherit",
        letterSpacing: 0.5,
        minWidth: 110,
    };

    return (
        <div className="filter-bar">
            {/* ── Filters ── */}
            <div className="filter-group">
                <span className="filter-label">Date</span>
                <select style={sel} value={fDate} onChange={e => onChange({ fDate: e.target.value })}>
                    {allDates.map(d => <option key={d} value={d}>{d === "Tous" ? "Toutes dates" : d}</option>)}
                </select>
            </div>

            <div className="filter-divider" />

            <div className="filter-group">
                <span className="filter-label">DEP</span>
                <select style={sel} value={fDep} onChange={e => onChange({ fDep: e.target.value })}>
                    {allDeps.map(d => <option key={d} value={d}>{d === "Tous" ? "Tous" : d}</option>)}
                </select>
            </div>

            <div className="filter-group">
                <span className="filter-label">ARR</span>
                <select style={sel} value={fArr} onChange={e => onChange({ fArr: e.target.value })}>
                    {allArrs.map(a => <option key={a} value={a}>{a === "Tous" ? "Tous" : a}</option>)}
                </select>
            </div>

            <div className="filter-divider" />

            <div className="filter-group">
                <span className="filter-label">Service</span>
                <select style={sel} value={fService} onChange={e => onChange({ fService: e.target.value })}>
                    {allServices.map(s => <option key={s} value={s}>{s === "Tous" ? "Tous services" : s}</option>)}
                </select>
            </div>

            <div className="filter-group">
                <span className="filter-label">Type avion</span>
                <select style={sel} value={fSubtype} onChange={e => onChange({ fSubtype: e.target.value })}>
                    {allSubtypes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>

            <div className="filter-group">
                <span className="filter-label">Vol N°</span>
                <div className="filter-search-wrap">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="var(--color-dim)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        className="filter-input"
                        type="text"
                        placeholder="AT101..."
                        value={fFlight}
                        onChange={e => onChange({ fFlight: e.target.value })}
                    />
                    {fFlight && (
                        <button className="filter-clear-btn" onClick={() => onChange({ fFlight: "" })}>×</button>
                    )}
                </div>
            </div>

            {/* ── Right actions ── */}
            <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
                {/* Zoom */}
                <div className="zoom-control">
                    <span className="filter-label">Zoom</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <button className="zoom-btn" onClick={onZoomOut}>−</button>
                        <span className="zoom-value">{Math.round(zoom * 100)}%</span>
                        <button className="zoom-btn" onClick={onZoomIn}>+</button>
                        <button className="zoom-reset-btn" onClick={onZoomReset}>↺</button>
                    </div>
                </div>

                {/* Profiles button */}
                <button className="profiles-btn" onClick={onOpenProfiles}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                    </svg>
                    <span>Profils de vue</span>
                    <span className="profiles-btn-badge">PRO</span>
                </button>
            </div>
        </div>
    );
}
