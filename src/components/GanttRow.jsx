import { SERVICE_COLORS, STATE_COLORS, timeToFrac, LABEL_W } from "../constants/ganttConstants";

/**
 * Compute row height based on max stacking level so legs never overlap.
 * Each leg is assigned a "lane" such that no two legs in the same lane overlap in time.
 */
function assignLanes(legs, utcMode) {
    // Sort by departure time
    const sorted = [...legs].map(leg => {
        const depT = utcMode ? leg.depUtc : leg.depLocal;
        const arrT = utcMode ? leg.arrUtc : leg.arrLocal;
        return { ...leg, _f1: timeToFrac(depT, leg.date), _f2: timeToFrac(arrT, leg.date) };
    }).sort((a, b) => a._f1 - b._f1);

    const lanes = []; // each lane holds the end fraction of the last leg in it

    for (const leg of sorted) {
        if (leg._f2 <= leg._f1) leg._f2 = leg._f1 + 0.01;
        let placed = false;
        for (let i = 0; i < lanes.length; i++) {
            if (leg._f1 >= lanes[i]) {
                lanes[i] = leg._f2;
                leg._lane = i;
                placed = true;
                break;
            }
        }
        if (!placed) {
            leg._lane = lanes.length;
            lanes.push(leg._f2);
        }
    }
    return { legs: sorted, laneCount: Math.max(lanes.length, 1) };
}

const BAR_H = 32;
const BAR_GAP = 4;
const ROW_PAD = 8;

export default function GanttRow({ row, utcMode, zoom, selected, onSelect, onHover, onHoverEnd }) {
    const timelineW = 3000 * zoom;
    const { legs, laneCount } = assignLanes(row.legs, utcMode);
    const rowHeight = laneCount * (BAR_H + BAR_GAP) + ROW_PAD * 2 - BAR_GAP;

    return (
        <div className="gantt-row" style={{ height: rowHeight }}>
            {/* Label */}
            <div className="gantt-row-label" style={{ width: LABEL_W, height: rowHeight }}>
                <div className="row-label-reg">{row.reg}</div>
                <div className="row-label-sub">{row.legs[0]?.subtype}</div>
                <div className="row-label-badges">
                    {[...new Set(row.legs.map(l => l.service))].map(svc => (
                        <span
                            key={svc}
                            className="row-svc-badge"
                            style={{
                                color: SERVICE_COLORS[svc]?.text || "#fff",
                                background: SERVICE_COLORS[svc]?.bg || "#333",
                            }}
                        >
                            {svc}
                        </span>
                    ))}
                </div>
            </div>

            {/* Timeline bars */}
            <div className="gantt-row-timeline" style={{ width: timelineW, minWidth: timelineW, height: rowHeight }}>
                {legs.map(leg => {
                    let f1 = leg._f1;
                    let f2 = leg._f2;
                    f1 = Math.max(0, Math.min(1, f1));
                    f2 = Math.max(f1 + 0.005, Math.min(1, f2));

                    const leftPct = f1 * 100;
                    const widthPct = (f2 - f1) * 100;
                    const topPx = ROW_PAD + leg._lane * (BAR_H + BAR_GAP);

                    const sc = SERVICE_COLORS[leg.service] || SERVICE_COLORS.PAX;
                    const isSelected = selected?.id === leg.id;
                    const isLive = leg.state === "Airborne" || leg.state === "Boarding";

                    return (
                        <div
                            key={leg.id}
                            className={`gantt-bar ${isSelected ? "selected" : ""} ${isLive ? "live" : ""}`}
                            style={{
                                left: `${leftPct}%`,
                                width: `${widthPct}%`,
                                top: topPx,
                                height: BAR_H,
                                transform: "none",
                                background: isSelected
                                    ? `linear-gradient(135deg, ${sc.bar} 0%, ${sc.bar}dd 100%)`
                                    : `linear-gradient(135deg, ${sc.bar} 0%, ${sc.bar}bb 100%)`,
                                borderColor: isSelected ? "#fff" : `${sc.bar}`,
                                boxShadow: isSelected
                                    ? `0 0 0 2px rgba(255,255,255,0.3), 0 4px 20px ${sc.bar}60`
                                    : `0 2px 8px ${sc.bar}30`,
                                color: "#fff",
                            }}
                            onMouseEnter={e => onHover(leg, e)}
                            onMouseMove={e => onHover(leg, e)}
                            onMouseLeave={onHoverEnd}
                            onClick={() => onSelect(leg)}
                        >
                            {/* Delay strip */}
                            {leg.delay > 0 && <div className="gantt-bar-delay-strip" />}

                            {/* Live pulse */}
                            {isLive && (
                                <span className="gantt-bar-pulse" style={{ background: "#fff" }} />
                            )}

                            {/* Text */}
                            <div className="gantt-bar-inner">
                                <span className="gantt-bar-fn" style={{ color: "#fff" }}>{leg.fn}</span>
                                <span className="gantt-bar-route" style={{ color: "rgba(255,255,255,0.75)" }}>
                                    {leg.dep}→{leg.arr}
                                </span>
                                {leg.delay > 0 && (
                                    <span className="gantt-bar-delay" style={{ color: "#fef08a" }}>+{leg.delay}m</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
