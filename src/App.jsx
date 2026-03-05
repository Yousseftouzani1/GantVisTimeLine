import { useState, useCallback, useRef, useEffect } from "react";

// ── Components
import Sidebar from "./components/Sidebar";
import GanttTopbar from "./components/GanttTopbar";
import GanttFilterBar from "./components/GanttFilterBar";
import GanttLegend from "./components/GanttLegend";
import GanttTimeline from "./components/GanttTimeline";
import GanttTooltip from "./components/GanttTooltip";
import GanttBottomPanel from "./components/GanttBottomPanel";
import ProfilesModal from "./components/ProfilesModal";
import FleetView from "./components/FleetView";
import StatsView from "./components/StatsView";

// ── Styles
import "./App.css";

// ── Default filter state
const DEFAULT_FILTERS = {
  fDate: "Tous",
  fService: "Tous",
  fDep: "Tous",
  fArr: "Tous",
  fFlight: "",
  fSubtype: "Tous types",
};

export default function App() {
  // ── Theme
  const [isDark, setIsDark] = useState(true);
  const [utcMode, setUtcMode] = useState(true);

  // ── Navigation
  const [activeView, setActiveView] = useState("gantt");

  // ── Filters
  const [filters, setFilters] = useState({ ...DEFAULT_FILTERS });

  // ── Zoom
  const [zoom, setZoom] = useState(1);

  // ── Gantt state
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // ── Profiles
  const [profiles, setProfiles] = useState([]);
  const [showProfiles, setShowProfiles] = useState(false);

  // ── Scroll ref forwarded to GanttTimeline for ctrl+wheel zoom
  const ganttScrollRef = useRef(null);

  const handleWheel = useCallback(e => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      setZoom(z => Math.min(5, Math.max(0.4, z - e.deltaY * 0.002)));
    }
  }, []);

  useEffect(() => {
    const el = ganttScrollRef.current;
    if (!el) return;
    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [handleWheel]);

  // ── Filter helpers
  const changeFilter = patch => setFilters(f => ({ ...f, ...patch }));

  // ── Hover handler
  const handleHover = useCallback((leg, e) => {
    setHovered(leg);
    setMousePos({ x: e.clientX, y: e.clientY });
  }, []);
  const handleHoverEnd = useCallback(() => setHovered(null), []);

  // ── Select handler
  const handleSelect = useCallback(leg => {
    setSelected(s => s?.id === leg.id ? null : leg);
  }, []);

  // ── Profile handlers
  const saveProfile = p => setProfiles(prev => [...prev, p]);
  const loadProfile = p => {
    setFilters({ ...DEFAULT_FILTERS, ...p.filters });
    setZoom(p.zoom ?? 1);
    setUtcMode(p.utcMode ?? true);
  };
  const deleteProfile = id => setProfiles(prev => prev.filter(p => p.id !== id));

  // ── CSS class on body for dark mode
  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("light", !isDark);
  }, [isDark]);

  const panelOpen = !!selected;

  return (
    <div className={`app-root ${isDark ? "dark" : "light"}`}>
      {/* ── Sidebar */}
      <Sidebar activeView={activeView} onViewChange={v => { setActiveView(v); setSelected(null); }} />

      {/* ── Main */}
      <div className="app-main">
        {/* Topbar */}
        <GanttTopbar
          isDark={isDark}
          utcMode={utcMode}
          onToggleDark={() => setIsDark(d => !d)}
          onToggleUtc={() => setUtcMode(u => !u)}
        />

        {/* ── GANTT VIEW */}
        {activeView === "gantt" && (
          <>
            <GanttFilterBar
              filters={filters}
              onChange={changeFilter}
              zoom={zoom}
              onZoomIn={() => setZoom(z => Math.min(5, z + 0.2))}
              onZoomOut={() => setZoom(z => Math.max(0.4, z - 0.2))}
              onZoomReset={() => setZoom(1)}
              onOpenProfiles={() => setShowProfiles(true)}
            />

            <GanttLegend
              activeService={filters.fService}
              onServiceClick={svc => changeFilter({ fService: svc })}
            />

            <div
              className="gantt-area"
              ref={ganttScrollRef}
              style={{ marginBottom: panelOpen ? 230 : 0, transition: "margin-bottom 0.3s" }}
            >
              <GanttTimeline
                filters={filters}
                utcMode={utcMode}
                zoom={zoom}
                selected={selected}
                onSelect={handleSelect}
                hovered={hovered}
                onHover={handleHover}
                onHoverEnd={handleHoverEnd}
              />
            </div>

            {/* Hover tooltip */}
            {hovered && (
              <GanttTooltip leg={hovered} x={mousePos.x} y={mousePos.y} />
            )}

            {/* Bottom detail panel */}
            {selected && (
              <GanttBottomPanel leg={selected} onClose={() => setSelected(null)} />
            )}
          </>
        )}

        {/* ── FLEET VIEW */}
        {activeView === "fleet" && <FleetView />}

        {/* ── STATS VIEW */}
        {activeView === "stats" && <StatsView />}
      </div>

      {/* ── Profiles modal */}
      {showProfiles && (
        <ProfilesModal
          profiles={profiles}
          onSave={saveProfile}
          onLoad={loadProfile}
          onDelete={deleteProfile}
          onClose={() => setShowProfiles(false)}
          currentFilters={filters}
          zoom={zoom}
          utcMode={utcMode}
        />
      )}
    </div>
  );
}