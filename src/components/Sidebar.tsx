import { useState } from "react";
import {
  MenuIcon,
  DashboardIcon,
  OrdersIcon,
  TrackingIcon,
  ResolutionsIcon,
  ShieldIcon,
  HelpIcon,
  ChevronDown,
} from "./icons";
import upsLogo from "../assets/logos/ups-logo.png";
import "./Sidebar.css";

export type View = "dashboard" | "orders" | "tracking" | "claims" | "shipments" | "resolutions" | "profile";

type NavItem = { label: string; icon: React.ReactNode; view?: View };

const fulfillment: NavItem[] = [
  { label: "Orders", icon: <OrdersIcon size={16} />, view: "orders" },
];

const postPurchase: NavItem[] = [
  { label: "Tracking Pages", icon: <TrackingIcon size={16} />, view: "tracking" },
  { label: "Resolutions", icon: <ResolutionsIcon size={16} />, view: "resolutions" },
];

const insuranceSubtabs: { label: string; view: View }[] = [
  { label: "Claims", view: "claims" },
  { label: "Shipments", view: "shipments" },
];

function MenuLink({
  label,
  icon,
  active,
  onClick,
}: NavItem & { active?: boolean; onClick?: () => void }) {
  return (
    <button
      className={`menu-link${active ? " menu-link--active" : ""}`}
      onClick={onClick}
      title={label}
    >
      <span className="menu-link__icon">{icon}</span>
      <span className="menu-link__label">{label}</span>
    </button>
  );
}

export default function Sidebar({
  view,
  onNavigate,
  appLabel = "Store Ops",
  showNav = true,
}: {
  view: View;
  onNavigate: (view: View) => void;
  appLabel?: string;
  showNav?: boolean;
}) {
  const insuranceActive = view === "claims" || view === "shipments";
  const [insuranceOpen, setInsuranceOpen] = useState(insuranceActive);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside className={`sidebar${collapsed ? " sidebar--collapsed" : ""}`}>
      <div className="sidebar__inner">
        <div className="sidebar__top">
          <button
            type="button"
            className="sidebar__menu-btn"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand menu" : "Collapse menu"}
            aria-expanded={!collapsed}
          >
            <MenuIcon size={20} className="sidebar__menu" />
          </button>
          <div className="sidebar__brand">
            <img src={upsLogo} alt="UPS" className="sidebar__logo" />
            <span className="sidebar__brand-divider">|</span>
            <span className="sidebar__brand-name">{appLabel}</span>
          </div>
          <span className="sidebar__menu sidebar__menu--ghost" />
        </div>

        {showNav && (
          <nav className="sidebar__middle">
          <MenuLink
            label="Dashboard"
            icon={<DashboardIcon size={16} />}
            active={view === "dashboard"}
            onClick={() => onNavigate("dashboard")}
          />

          <div className="sidebar__section">
            <p className="sidebar__section-title">Fulfillment</p>
            {fulfillment.map((item) => (
              <MenuLink
                key={item.label}
                {...item}
                active={!!item.view && view === item.view}
                onClick={item.view ? () => onNavigate(item.view!) : undefined}
              />
            ))}
          </div>

          <div className="sidebar__section">
            <p className="sidebar__section-title">Post-Purchase</p>
            {postPurchase.map((item) => (
              <MenuLink
                key={item.label}
                {...item}
                active={!!item.view && view === item.view}
                onClick={item.view ? () => onNavigate(item.view!) : undefined}
              />
            ))}

            <button
              className={`menu-link${insuranceActive ? " menu-link--active" : ""}`}
              onClick={() => setInsuranceOpen((o) => !o)}
              aria-expanded={insuranceOpen}
            >
              <span className="menu-link__icon">
                <ShieldIcon size={16} />
              </span>
              <span className="menu-link__label">Insurance</span>
              <ChevronDown
                size={16}
                className={`menu-link__chevron${
                  insuranceOpen ? " menu-link__chevron--open" : ""
                }`}
              />
            </button>

            {insuranceOpen && (
              <div className="sidebar__submenu">
                {insuranceSubtabs.map((sub) => (
                  <button
                    key={sub.view}
                    className={`submenu-link${
                      view === sub.view ? " submenu-link--active" : ""
                    }`}
                    onClick={() => onNavigate(sub.view)}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
        )}

        <div className="sidebar__bottom">
          <button className="menu-link menu-link--help">
            <span className="menu-link__icon">
              <HelpIcon size={16} />
            </span>
            <span className="menu-link__label">Help</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
