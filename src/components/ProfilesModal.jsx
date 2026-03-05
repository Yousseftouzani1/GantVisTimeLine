import { useState } from "react";
import { SERVICE_COLORS, SUBTYPE_OPTIONS } from "../constants/ganttConstants";
import { LEGS, DATES } from "../data/mockFlights";

const allDeps = ["Tous", ...[...new Set(LEGS.map(l => l.dep))].sort()];
const allArrs = ["Tous", ...[...new Set(LEGS.map(l => l.arr))].sort()];
const allServices = ["Tous", ...Object.keys(SERVICE_COLORS)];
const allDates = ["Tous", ...DATES];
const allSubtypes = SUBTYPE_OPTIONS;

export default function ProfilesModal({ profiles, onSave, onLoad, onDelete, onClose, currentFilters, zoom, utcMode }) {
    const [name, setName] = useState("");
    const [saved, setSaved] = useState(false);
    const [tab, setTab] = useState("list"); // list | create
    // Editable filter config for creation
    const [editFilters, setEditFilters] = useState({ ...currentFilters });
    const [editZoom, setEditZoom] = useState(zoom);
    const [editUtc, setEditUtc] = useState(utcMode);

    const handleSave = () => {
        if (!name.trim()) return;
        onSave({
            id: Date.now().toString(),
            name: name.trim(),
            filters: { ...editFilters },
            zoom: editZoom,
            utcMode: editUtc,
        });
        setName("");
        setSaved(true);
        setTimeout(() => { setSaved(false); setTab("list"); }, 1200);
    };

    const describeProfile = p => {
        const parts = [];
        if (p.filters?.fDate !== "Tous") parts.push(`Date: ${p.filters.fDate}`);
        if (p.filters?.fService !== "Tous") parts.push(p.filters.fService);
        if (p.filters?.fDep !== "Tous") parts.push(`DEP: ${p.filters.fDep}`);
        if (p.filters?.fArr !== "Tous") parts.push(`ARR: ${p.filters.fArr}`);
        if (p.filters?.fSubtype !== "Tous types") parts.push(p.filters.fSubtype);
        if (p.filters?.fFlight) parts.push(`"${p.filters.fFlight}"`);
        if (!parts.length) parts.push("Vue complète");
        return parts.join(" · ");
    };

    const changeEF = patch => setEditFilters(p => ({ ...p, ...patch }));

    const selStyle = {
        background: "var(--filter-bg)",
        border: "1px solid var(--filter-border)",
        borderRadius: 7, padding: "6px 10px",
        color: "var(--color-text)", fontSize: 11,
        fontWeight: 600, cursor: "pointer",
        outline: "none", fontFamily: "inherit",
        width: "100%",
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="profiles-modal" onClick={e => e.stopPropagation()}>
                {/* Header */}
                <div className="pmod-header">
                    <div>
                        <div className="pmod-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8102e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                <path d="M2 17l10 5 10-5" />
                                <path d="M2 12l10 5 10-5" />
                            </svg>
                            Profils de vue
                        </div>
                        <div className="pmod-subtitle">Enregistrez vos configurations de filtres préférées</div>
                    </div>
                    <button className="pmod-close-btn" onClick={onClose}>×</button>
                </div>

                {/* Tabs */}
                <div style={{ display: "flex", borderBottom: "1px solid var(--color-border)" }}>
                    {[["list", "Mes profils"], ["create", "Créer un profil"]].map(([k, v]) => (
                        <button
                            key={k}
                            className={`bp-tab ${tab === k ? "active" : ""}`}
                            style={{ borderBottomColor: tab === k ? "#c8102e" : "transparent", flex: 1, padding: "10px 0", borderLeft: "none", borderRight: "none", borderTop: "none" }}
                            onClick={() => setTab(k)}
                        >
                            {v}
                        </button>
                    ))}
                </div>

                {/* ── CREATE tab */}
                {tab === "create" && (
                    <div className="pmod-section" style={{ paddingBottom: 24 }}>
                        {/* Name */}
                        <div className="pmod-section-label">Nom du profil</div>
                        <input
                            className="pmod-input"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Ex: Vols PAX CMN matin"
                            onKeyDown={e => e.key === "Enter" && handleSave()}
                            style={{ marginBottom: 16 }}
                        />

                        {/* ── Snapshot of current state */}
                        <div className="pmod-section-label">État actuel (sera sauvegardé comme base)</div>
                        <div className="pmod-current-config" style={{ marginBottom: 16 }}>
                            <span className="pmod-config-value">{describeProfile({ filters: currentFilters })}</span>
                            <span className="pmod-config-meta">{utcMode ? "UTC" : "Local"} · Zoom {Math.round(zoom * 100)}%</span>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                            <button
                                className="pmod-load-btn"
                                style={{ flex: 1, textAlign: "center", padding: "7px 0" }}
                                onClick={() => {
                                    setEditFilters({ ...currentFilters });
                                    setEditZoom(zoom);
                                    setEditUtc(utcMode);
                                }}
                            >
                                Copier l'état actuel ↑
                            </button>
                        </div>

                        {/* ── Filter pickers */}
                        <div className="pmod-section-label" style={{ marginTop: 0 }}>Configurer les filtres du profil</div>
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
                            <div>
                                <div className="filter-label">Date</div>
                                <select style={selStyle} value={editFilters.fDate} onChange={e => changeEF({ fDate: e.target.value })}>
                                    {allDates.map(d => <option key={d} value={d}>{d === "Tous" ? "Toutes dates" : d}</option>)}
                                </select>
                            </div>
                            <div>
                                <div className="filter-label">Départ</div>
                                <select style={selStyle} value={editFilters.fDep} onChange={e => changeEF({ fDep: e.target.value })}>
                                    {allDeps.map(d => <option key={d} value={d}>{d === "Tous" ? "Tous" : d}</option>)}
                                </select>
                            </div>
                            <div>
                                <div className="filter-label">Arrivée</div>
                                <select style={selStyle} value={editFilters.fArr} onChange={e => changeEF({ fArr: e.target.value })}>
                                    {allArrs.map(a => <option key={a} value={a}>{a === "Tous" ? "Tous" : a}</option>)}
                                </select>
                            </div>
                            <div>
                                <div className="filter-label">Service</div>
                                <select style={selStyle} value={editFilters.fService} onChange={e => changeEF({ fService: e.target.value })}>
                                    {allServices.map(s => <option key={s} value={s}>{s === "Tous" ? "Tous services" : s}</option>)}
                                </select>
                            </div>
                            <div>
                                <div className="filter-label">Type avion</div>
                                <select style={selStyle} value={editFilters.fSubtype} onChange={e => changeEF({ fSubtype: e.target.value })}>
                                    {allSubtypes.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            <div>
                                <div className="filter-label">Vol N°</div>
                                <input
                                    className="pmod-input"
                                    style={{ width: "100%", padding: "6px 10px" }}
                                    placeholder="AT101..."
                                    value={editFilters.fFlight}
                                    onChange={e => changeEF({ fFlight: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* UTC + Zoom */}
                        <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                            <div style={{ flex: 1 }}>
                                <div className="filter-label">Mode temps</div>
                                <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                                    <button
                                        className={editUtc ? "pmod-load-btn" : "pmod-delete-btn"}
                                        style={{ flex: 1, textAlign: "center", fontSize: 11, padding: 6 }}
                                        onClick={() => setEditUtc(true)}
                                    >
                                        UTC
                                    </button>
                                    <button
                                        className={!editUtc ? "pmod-load-btn" : "pmod-delete-btn"}
                                        style={{ flex: 1, textAlign: "center", fontSize: 11, padding: 6 }}
                                        onClick={() => setEditUtc(false)}
                                    >
                                        Local
                                    </button>
                                </div>
                            </div>
                            <div style={{ flex: 1 }}>
                                <div className="filter-label">Zoom</div>
                                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                                    <input
                                        type="range" min="40" max="500" step="10"
                                        value={Math.round(editZoom * 100)}
                                        onChange={e => setEditZoom(Number(e.target.value) / 100)}
                                        style={{ flex: 1, accentColor: "#c8102e" }}
                                    />
                                    <span className="zoom-value">{Math.round(editZoom * 100)}%</span>
                                </div>
                            </div>
                        </div>

                        {/* Preview */}
                        <div className="pmod-current-config" style={{ marginBottom: 14 }}>
                            <span className="pmod-config-label">Aperçu :</span>
                            <span className="pmod-config-value">{describeProfile({ filters: editFilters })}</span>
                            <span className="pmod-config-meta">{editUtc ? "UTC" : "Local"} · Zoom {Math.round(editZoom * 100)}%</span>
                        </div>

                        {/* Save button */}
                        <button
                            className={`pmod-save-btn ${saved ? "saved" : ""}`}
                            onClick={handleSave}
                            style={{ width: "100%", justifyContent: "center", padding: "10px 0" }}
                        >
                            {saved ? (
                                <>
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                    Sauvegardé !
                                </>
                            ) : "Sauvegarder le profil"}
                        </button>
                    </div>
                )}

                {/* ── LIST tab */}
                {tab === "list" && (
                    <div className="pmod-section">
                        <div className="pmod-section-label">
                            Profils enregistrés
                            <span className="pmod-count">{profiles.length}</span>
                        </div>

                        {profiles.length === 0 ? (
                            <div className="pmod-empty">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                    <path d="M2 17l10 5 10-5" />
                                    <path d="M2 12l10 5 10-5" />
                                </svg>
                                <p>Aucun profil enregistré</p>
                                <p style={{ fontSize: 11 }}>Cliquez sur <b>"Créer un profil"</b> pour commencer</p>
                            </div>
                        ) : (
                            <div className="pmod-list">
                                {profiles.map(p => (
                                    <div key={p.id} className="pmod-profile-card">
                                        <div className="pmod-profile-icon">
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c8102e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                                                <path d="M2 17l10 5 10-5" />
                                            </svg>
                                        </div>
                                        <div className="pmod-profile-info">
                                            <div className="pmod-profile-name">{p.name}</div>
                                            <div className="pmod-profile-desc">{describeProfile(p)}</div>
                                            <div className="pmod-profile-meta">{p.utcMode ? "UTC" : "Local"} · Zoom {Math.round((p.zoom || 1) * 100)}%</div>
                                        </div>
                                        <div className="pmod-profile-actions">
                                            <button className="pmod-load-btn" onClick={() => { onLoad(p); onClose(); }}>
                                                Charger
                                            </button>
                                            <button className="pmod-delete-btn" onClick={() => onDelete(p.id)}>×</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
