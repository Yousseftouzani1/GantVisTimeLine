import { useState } from "react";

const NAV_ITEMS = [
    {
        key: "gantt",
        label: "Gantt",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="3" rx="1" />
                <rect x="3" y="10" width="12" height="3" rx="1" />
                <rect x="3" y="16" width="15" height="3" rx="1" />
            </svg>
        ),
    },
    {
        key: "fleet",
        label: "Flotte",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
        ),
    },
    {
        key: "stats",
        label: "Statistiques",
        icon: (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
                <line x1="2" y1="20" x2="22" y2="20" />
            </svg>
        ),
    },
];

export default function Sidebar({ activeView, onViewChange }) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <aside
            className="sidebar"
            style={{ width: collapsed ? 64 : 200, transition: "width 0.28s cubic-bezier(0.16,1,0.3,1)" }}
        >
            {/* Logo / collapse button */}
            <div className="sidebar-logo">
                {!collapsed && (
                    <div className="sidebar-brand">
                        <span className="sidebar-brand-dot" />
                        <span className="sidebar-brand-text">RAM OPS</span>
                    </div>
                )}
                <button
                    className="sidebar-collapse-btn"
                    onClick={() => setCollapsed(c => !c)}
                    title={collapsed ? "Développer" : "Réduire"}
                >
                    {collapsed ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
                    ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
                    )}
                </button>
            </div>

            {/* Navigation items */}
            <nav className="sidebar-nav">
                {NAV_ITEMS.map(item => (
                    <button
                        key={item.key}
                        className={`sidebar-nav-item ${activeView === item.key ? "active" : ""}`}
                        onClick={() => onViewChange(item.key)}
                        title={collapsed ? item.label : ""}
                    >
                        <span className="sidebar-nav-icon">{item.icon}</span>
                        {!collapsed && <span className="sidebar-nav-label">{item.label}</span>}
                        {activeView === item.key && <span className="sidebar-active-bar" />}
                    </button>
                ))}
            </nav>

            {/* Bottom: version */}
            {!collapsed && (
                <div className="sidebar-footer">
                    <span>v2.0 · 2026</span>
                </div>
            )}
        </aside>
    );
}
