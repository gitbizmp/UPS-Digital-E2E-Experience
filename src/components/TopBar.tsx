import { useEffect, useRef, useState } from "react";
import { BellIcon, AppsIcon } from "./icons";
import "./TopBar.css";

function AppBadge({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <span className="app-badge" style={{ background: bg }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        {children}
      </svg>
    </span>
  );
}

const StoreOpsIcon = () => (
  <AppBadge bg="linear-gradient(135deg, #1a4b8c 0%, #2e6fc7 100%)">
    <path d="M4 5h16l-1 3.2a2.6 2.6 0 0 1-5.2 0 2.6 2.6 0 0 1-5.2 0L4 5Z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M5.2 9v9a1 1 0 0 0 1 1h11.6a1 1 0 0 0 1-1V9" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M10 19v-4.5h4V19" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
  </AppBadge>
);

const LynkUpIcon = () => (
  <AppBadge bg="linear-gradient(135deg, #6a3fd6 0%, #9b6bff 100%)">
    <path d="M10 14a3.5 3.5 0 0 0 5 0l2.5-2.5a3.5 3.5 0 0 0-5-5L11.2 7.8" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 10a3.5 3.5 0 0 0-5 0l-2.5 2.5a3.5 3.5 0 0 0 5 5l1.3-1.3" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </AppBadge>
);

const ControlTowerIcon = () => (
  <AppBadge bg="linear-gradient(135deg, #0f9d8c 0%, #2fc9a5 100%)">
    <path d="M9 21l1-9h4l1 9" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9.4 15h5.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M7 8.5 12 6l5 2.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="5" r="1.3" fill="#fff" />
  </AppBadge>
);

const DevPortalIcon = () => (
  <AppBadge bg="linear-gradient(135deg, #33415c 0%, #5a6b8c 100%)">
    <path d="m9 8-4 4 4 4M15 8l4 4-4 4" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </AppBadge>
);

type AppItem = {
  key: string;
  label: string;
  icon: React.ReactNode;
};

export type AppKey = "store-ops" | "lynkup" | "control-tower" | "ups-developer";

export const apps: AppItem[] = [
  { key: "store-ops", label: "Store Ops", icon: <StoreOpsIcon /> },
  { key: "lynkup", label: "LynkUp", icon: <LynkUpIcon /> },
  { key: "control-tower", label: "Control Tower", icon: <ControlTowerIcon /> },
  { key: "ups-developer", label: "UPS Developer Portal", icon: <DevPortalIcon /> },
];

export default function TopBar({
  onProfile,
  activeApp,
  onAppChange,
}: {
  onProfile?: () => void;
  activeApp: AppKey;
  onAppChange: (app: AppKey) => void;
}) {
  const [appsOpen, setAppsOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!appsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setAppsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAppsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [appsOpen]);

  return (
    <header className="topbar">
      <div className="topbar__left" />
      <div className="topbar__right">
        <button className="topbar__icon-btn" aria-label="Notifications">
          <BellIcon size={24} />
        </button>

        <div className="app-switcher" ref={switcherRef}>
          <button
            className="topbar__icon-btn"
            aria-label="Switch apps"
            aria-haspopup="true"
            aria-expanded={appsOpen}
            onClick={() => setAppsOpen((v) => !v)}
          >
            <AppsIcon size={24} />
          </button>

          {appsOpen && (
            <div className="app-switcher__drop" role="menu">
              {apps.map((app) => (
                <button
                  key={app.key}
                  type="button"
                  role="menuitemradio"
                  aria-checked={activeApp === app.key}
                  className={`app-tile${activeApp === app.key ? " app-tile--active" : ""}`}
                  onClick={() => {
                    onAppChange(app.key as AppKey);
                    setAppsOpen(false);
                  }}
                >
                  <span className="app-tile__icon">{app.icon}</span>
                  <span className="app-tile__label">{app.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <button className="topbar__user" onClick={onProfile} aria-label="Open profile">
          <span className="topbar__biz">Rockwell&nbsp;Co.</span>
          <span className="topbar__avatar">R</span>
        </button>
      </div>
    </header>
  );
}
