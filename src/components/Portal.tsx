import { useState } from "react";
import Sidebar, { type View } from "./Sidebar";
import TopBar, { apps, type AppKey } from "./TopBar";
import Dashboard from "./Dashboard";
import Orders from "./Orders";
import TrackingPages from "./TrackingPages";
import Claims from "./Claims";
import Shipments from "./Shipments";
import Resolutions from "./Resolutions";
import Profile from "./Profile";

export default function Portal() {
  const [view, setView] = useState<View>("dashboard");
  const [app, setApp] = useState<AppKey>("store-ops");

  const appLabel = apps.find((a) => a.key === app)?.label ?? "Store Ops";

  return (
    <div className="app-shell">
      <Sidebar view={view} onNavigate={setView} appLabel={appLabel} showNav={app === "store-ops"} />
      <div className="app-content">
        <TopBar
          onProfile={() => setView("profile")}
          activeApp={app}
          onAppChange={(next) => {
            setApp(next);
            setView("dashboard");
          }}
        />
        {app !== "store-ops" ? (
          <main className="app-placeholder">
            <h1 className="app-placeholder__title">{appLabel}</h1>
            <p className="app-placeholder__text">This part of the suite is coming soon.</p>
          </main>
        ) : view === "dashboard" ? (
          <Dashboard />
        ) : view === "orders" ? (
          <Orders />
        ) : view === "tracking" ? (
          <TrackingPages />
        ) : view === "shipments" ? (
          <Shipments />
        ) : view === "resolutions" ? (
          <Resolutions />
        ) : view === "profile" ? (
          <Profile />
        ) : (
          <Claims />
        )}
      </div>
    </div>
  );
}
