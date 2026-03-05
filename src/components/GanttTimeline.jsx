import { useEffect, useRef, useCallback } from "react";
import { LEGS, REGS } from "../data/mockFlights";
import {
    DAY_START_H, TOTAL_HOURS, HEADER_H, LABEL_W,
    nowFraction, timeToFrac,
} from "../constants/ganttConstants";
import GanttRow from "./GanttRow";
import "../styles/timeline.css";

/**
 * Calculate the row height dynamically based on lane count.
 */
const BAR_H = 32;
const BAR_GAP = 4;
const ROW_PAD = 8;

function computeRowHeight(legs, utcMode) {
    const sorted = [...legs].map(leg => {
        const depT = utcMode ? leg.depUtc : leg.depLocal;
        const arrT = utcMode ? leg.arrUtc : leg.arrLocal;
        return { _f1: timeToFrac(depT, leg.date), _f2: timeToFrac(arrT, leg.date) };
    }).sort((a, b) => a._f1 - b._f1);

    const lanes = [];
    for (const leg of sorted) {
        if (leg._f2 <= leg._f1) leg._f2 = leg._f1 + 0.01;
        let placed = false;
        for (let i = 0; i < lanes.length; i++) {
            if (leg._f1 >= lanes[i]) { lanes[i] = leg._f2; placed = true; break; }
        }
        if (!placed) lanes.push(leg._f2);
    }
    const lc = Math.max(lanes.length, 1);
    return lc * (BAR_H + BAR_GAP) + ROW_PAD * 2 - BAR_GAP;
}

export default function GanttTimeline({
    filters, utcMode, zoom,
    selected, onSelect,
    hovered, onHover, onHoverEnd,
}) {
    const scrollRef = useRef(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const startY = useRef(0);
    const scrollLeft = useRef(0);
    const scrollTop = useRef(0);

    const nowFrac = nowFraction();
    const timelineW = 3000 * zoom;

    const hours = Array.from({ length: TOTAL_HOURS + 1 }, (_, i) => DAY_START_H + i);

    // ── Filter LEGS
    const { fDate, fService, fDep, fArr, fFlight, fSubtype } = filters;
    const filtered = LEGS.filter(l => {
        if (fDate !== "Tous" && l.date !== fDate) return false;
        if (fService !== "Tous" && l.service !== fService) return false;
        if (fDep !== "Tous" && l.dep !== fDep) return false;
        if (fArr !== "Tous" && l.arr !== fArr) return false;
        if (fSubtype !== "Tous types" && l.subtype !== fSubtype) return false;
        if (fFlight && !l.fn.toLowerCase().includes(fFlight.toLowerCase())) return false;
        return true;
    });

    const rows = REGS
        .map(reg => ({ reg, legs: filtered.filter(l => l.reg === reg) }))
        .filter(r => r.legs.length > 0);

    const handleMouseDown = (e) => {
        if (!scrollRef.current) return;
        // Only allow primary button for panning
        if (e.button !== 0) return;

        isDragging.current = true;
        startX.current = e.pageX - scrollRef.current.offsetLeft;
        startY.current = e.pageY - scrollRef.current.offsetTop;
        scrollLeft.current = scrollRef.current.scrollLeft;
        scrollTop.current = scrollRef.current.scrollTop;

        scrollRef.current.style.cursor = 'grabbing';
        scrollRef.current.style.userSelect = 'none';
    };

    const handleMouseMove = (e) => {
        if (!isDragging.current || !scrollRef.current) return;
        e.preventDefault();

        const x = e.pageX - scrollRef.current.offsetLeft;
        const y = e.pageY - scrollRef.current.offsetTop;
        const walkX = (x - startX.current);
        const walkY = (y - startY.current);

        scrollRef.current.scrollLeft = scrollLeft.current - walkX;
        scrollRef.current.scrollTop = scrollTop.current - walkY;
    };

    const handleMouseUpOrLeave = () => {
        if (!scrollRef.current) return;
        isDragging.current = false;
        scrollRef.current.style.cursor = 'grab';
        scrollRef.current.style.removeProperty('user-select');
    };

    return (
        <div
            className="gantt-scroll-outer"
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            style={{ cursor: 'grab' }}
        >
            <div style={{ minWidth: LABEL_W + timelineW + 40, position: "relative" }}>

                {/* ── Header row (hour ticks) */}
                <div className="gantt-header-row">
                    <div className="gantt-col-header" style={{ width: LABEL_W, height: HEADER_H }}>
                        <span className="gantt-col-header-text">Immatriculation</span>
                    </div>

                    <div className="gantt-time-axis" style={{ width: timelineW, height: HEADER_H }}>
                        {hours.map(h => {
                            const pct = (h / TOTAL_HOURS) * 100;
                            const isDayStart = h % 24 === 0;
                            const dayIndex = Math.floor(h / 24);
                            const dayLabels = ["Hier", "Aujourd'hui", "Demain"];

                            return (
                                <div key={h} className={`gantt-hour-tick ${isDayStart ? "day-start" : ""}`} style={{ left: `${pct}%` }}>
                                    <div className="gantt-hour-line" />
                                    {isDayStart && dayLabels[dayIndex] && (
                                        <span className="gantt-day-label">{dayLabels[dayIndex]}</span>
                                    )}
                                    <span className="gantt-hour-label">
                                        {String(h % 24).padStart(2, "0")}:00{utcMode ? "Z" : ""}
                                    </span>
                                </div>
                            );
                        })}

                        {nowFrac >= 0 && nowFrac <= 1 && (
                            <div className="gantt-now-header" style={{ left: `${nowFrac * 100}%` }}>
                                <div className="gantt-now-header-line" />
                                <span className="gantt-now-label">NOW</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* ── Empty state */}
                {rows.length === 0 && (
                    <div className="gantt-empty">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--color-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                        <p>Aucun vol correspond aux filtres sélectionnés</p>
                    </div>
                )}

                {/* ── Rows */}
                {rows.map((row, ri) => {
                    const rowH = computeRowHeight(row.legs, utcMode);
                    return (
                        <div key={row.reg} className={`gantt-row-wrap ${ri % 2 === 0 ? "even" : "odd"}`}>
                            {/* Hour grid lines across the row */}
                            <div
                                className="gantt-row-grid"
                                style={{ left: LABEL_W, width: timelineW, height: rowH }}
                            >
                                {hours.map(h => (
                                    <div
                                        key={h}
                                        className={`gantt-grid-line ${h % 24 === 0 ? "day-start" : ""}`}
                                        style={{ left: `${(h / TOTAL_HOURS) * 100}%` }}
                                    />
                                ))}
                                {nowFrac >= 0 && nowFrac <= 1 && (
                                    <div
                                        className="gantt-now-row"
                                        style={{ left: `${nowFrac * 100}%` }}
                                    />
                                )}
                            </div>

                            <GanttRow
                                row={row}
                                utcMode={utcMode}
                                zoom={zoom}
                                selected={selected}
                                onSelect={onSelect}
                                onHover={onHover}
                                onHoverEnd={onHoverEnd}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
