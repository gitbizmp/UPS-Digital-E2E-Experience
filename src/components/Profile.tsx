import { useEffect, useState } from "react";
import {
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  AccountBoxIcon,
  PaymentIcon,
  ShieldIcon,
  DownloadIcon,
  AssignmentIcon,
  CloseIcon,
  StarIcon,
} from "./icons";
import "./Profile.css";
import riskIntelligenceImg from "../assets/solutions/risk-intelligence.svg";
import controlTowerImg from "../assets/solutions/control-tower.svg";
import symphonyImg from "../assets/solutions/symphony.svg";

type Tab = "settings" | "policy" | "billing" | "products";

const tabs: { key: Tab; label: string }[] = [
  { key: "settings", label: "Settings" },
  { key: "policy", label: "Policy" },
  { key: "billing", label: "Billing" },
  { key: "products", label: "Products" },
];

function Field({
  label,
  defaultValue,
  placeholder,
  type = "text",
}: {
  label: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className="profile-field">
      <span className="profile-field__label">{label}</span>
      <input
        className="profile-field__input"
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
      />
    </label>
  );
}

function SelectField({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <label className="profile-field">
      <span className="profile-field__label">{label}</span>
      <div className="profile-select">
        <select className="profile-field__input profile-select__input" defaultValue={options[0]}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown size={16} className="profile-select__icon" />
      </div>
    </label>
  );
}

function SettingsTab() {
  return (
    <>
      <section className="profile-card">
        <div className="profile-card__head">
          <AccountBoxIcon size={18} />
          <span>Profile Information</span>
        </div>
        <div className="profile-card__body">
          <Field label="Contact Name" defaultValue="Alex Johnson" />
          <Field label="Email" defaultValue="AJ@mywebsite.com" type="email" />

          <label className="profile-field">
            <span className="profile-field__label">Phone Number</span>
            <div className="profile-phone">
              <button type="button" className="profile-phone__country">
                <span className="profile-phone__flag" aria-hidden>
                  <svg width="20" height="14" viewBox="0 0 20 14" role="img" aria-label="US">
                    <rect width="20" height="14" rx="2" fill="#fff" />
                    <g fill="#b22234">
                      <rect width="20" height="1.08" y="0" />
                      <rect width="20" height="1.08" y="2.15" />
                      <rect width="20" height="1.08" y="4.31" />
                      <rect width="20" height="1.08" y="6.46" />
                      <rect width="20" height="1.08" y="8.62" />
                      <rect width="20" height="1.08" y="10.77" />
                      <rect width="20" height="1.08" y="12.92" />
                    </g>
                    <rect width="9" height="7.54" fill="#3c3b6e" />
                  </svg>
                </span>
                +1
                <ChevronDown size={14} />
              </button>
              <input
                className="profile-field__input"
                type="tel"
                defaultValue="(990) 123-456"
              />
            </div>
          </label>

          <button className="profile-save" type="button">
            Save
          </button>
        </div>
      </section>

      <section className="profile-card">
        <div className="profile-card__head">
          <PaymentIcon size={18} />
          <span>Business Information</span>
        </div>
        <div className="profile-card__body">
          <Field label="Business Name" defaultValue="Rockwell Co." />
          <Field label="Website" defaultValue="www.mywebsite.com" />
          <Field label="Business Address" defaultValue="35 Glenlake Pkwy NE" />

          <div className="profile-field-row">
            <Field label="City" defaultValue="Atlanta" />
            <Field label="State" defaultValue="Georgia" />
            <Field label="Zip Code" defaultValue="30328" />
          </div>

          <button className="profile-save" type="button">
            Save
          </button>
        </div>
      </section>
    </>
  );
}

function PolicyTab() {
  return (
    <>
      <section className="profile-card">
        <div className="profile-card__head">
          <ShieldIcon size={18} />
          <span>InsureShield Connect Policy Settings</span>
          <span className="profile-card__accessory">
            <span className="profile-policy-no">Policy #1234-567890</span>
            <span className="profile-badge">Active</span>
          </span>
        </div>
        <div className="profile-card__body">
          <SelectField label="Renewal Frequency" options={["Yearly", "Monthly", "Quarterly"]} />
          <SelectField label="Billing Preference" options={["Automatic", "Manual"]} />
          <button className="profile-save" type="button">
            Save
          </button>
        </div>
      </section>

      <section className="profile-card">
        <div className="profile-card__head">
          <ShieldIcon size={18} />
          <span>Insurance Settings</span>
        </div>
        <div className="profile-card__body">
          <SelectField
            label="Choose your coverage. What type of shipments should be protected?"
            options={[
              "All shipments",
              "Domestic shipments only",
              "International shipments only",
              "High-value shipments only",
            ]}
          />
          <Field label="Coverage Limit per Shipment" defaultValue="$5,000" />
          <button className="profile-save" type="button">
            Save
          </button>
        </div>
      </section>
    </>
  );
}

const upcomingCharges = [
  { date: "June 28", label: "Risk Intelligence", amount: "$25" },
  { date: "June 28", label: "Post Purchase", amount: "$25" },
  { date: "July 31", label: "InsureShield Connect", amount: "$25" },
  { date: "July 31", label: "InsureShield Connect", amount: "$25" },
  { date: "July 31", label: "InsureShield Connect", amount: "$25" },
];

const paymentMethods = [
  { brand: "visa", label: "Visa", last4: "3465", exp: "01/2029", isDefault: true },
  { brand: "mastercard", label: "Mastercard", last4: "8821", exp: "07/2027", isDefault: false },
  { brand: "amex", label: "Amex", last4: "1004", exp: "11/2026", isDefault: false },
];

const paymentHistory = [
  { date: "Oct 14, 2024", invoice: "QWE123456-012", price: "$50.00" },
  { date: "Oct 10, 2024", invoice: "ERTY345697-011", price: "$40.00" },
  { date: "Oct 8, 2024", invoice: "TYUI345678-010", price: "$390.00" },
  { date: "Oct 1, 2024", invoice: "WERT234566-09", price: "$25.00" },
];

function BillingHistory({ title, rows }: { title: string; rows: typeof paymentHistory }) {
  return (
    <section className="billing-panel">
      <div className="billing-panel__head">
        <AssignmentIcon size={16} />
        <span>{title}</span>
      </div>
      <div className="billing-table">
        <div className="billing-row billing-row--head">
          <span>Billing Date</span>
          <span>Invoice ID</span>
          <span>Status</span>
          <span>Price</span>
          <span />
        </div>
        {rows.map((r, i) => (
          <div className="billing-row" key={i}>
            <span>{r.date}</span>
            <span className="billing-cell--muted">{r.invoice}</span>
            <span>
              <span className="profile-badge">Paid</span>
            </span>
            <span>{r.price}</span>
            <span className="billing-cell--dl">
              <button className="billing-dl" aria-label="Download invoice">
                <DownloadIcon size={18} />
              </button>
            </span>
          </div>
        ))}
      </div>
      <div className="billing-pager">
        <button className="billing-pager__nav" aria-label="Previous">
          <ChevronLeft size={16} />
        </button>
        <span>1-5 of 1</span>
        <button className="billing-pager__nav" aria-label="Next">
          <ChevronRight size={16} />
        </button>
      </div>
    </section>
  );
}

function BillingTab() {
  return (
    <div className="billing">
      <div className="billing-top">
        <section className="profile-card billing-summary">
          <div className="billing-summary__body">
            <p className="billing-summary__title">Outstanding Balance</p>
            <p className="billing-summary__amount">$2,340.58</p>
            <p className="billing-summary__due">Due May 30</p>
          </div>
          <button className="billing-cta" type="button">
            Pay Now
            <ChevronRight size={16} />
          </button>
        </section>

        <section className="profile-card billing-summary">
          <div className="billing-summary__body">
            <p className="billing-summary__title">Payment Methods</p>
            <div className="billing-cards" style={{ ["--count" as string]: paymentMethods.length }}>
              {[...paymentMethods]
                .sort((a, b) => Number(a.isDefault) - Number(b.isDefault))
                .map((m, i) => (
                  <div
                    className={`billing-card billing-card--${m.brand}`}
                    style={{ ["--i" as string]: i }}
                    key={m.last4}
                  >
                    <div className="billing-card__top">
                      <span className="billing-card__brand">{m.label}</span>
                      {m.isDefault && <span className="billing-card__badge">Default</span>}
                    </div>
                    <span className="billing-card__chip" />
                    <div className="billing-card__foot">
                      <span className="billing-card__num">&bull;&bull;&bull;&bull; {m.last4}</span>
                      <span className="billing-card__exp">Exp {m.exp}</span>
                    </div>
                  </div>
                ))}
            </div>
          </div>
          <button className="billing-cta" type="button">
            Manage Payment Methods
            <ChevronRight size={16} />
          </button>
        </section>

        <section className="profile-card billing-summary">
          <div className="billing-summary__body">
            <p className="billing-summary__title">Upcoming Charges</p>
            <ul className="billing-charges">
              {upcomingCharges.map((c, i) => (
                <li className="billing-charge" key={i}>
                  <span className="billing-charge__date">{c.date}</span>
                  <span className="billing-charge__label">{c.label}</span>
                  <span className="billing-charge__amount">{c.amount}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="billing-pager billing-pager--inline">
            <span>1-5 of 8</span>
            <button className="billing-pager__nav" aria-label="Next charges">
              <ChevronRight size={16} />
            </button>
          </div>
        </section>
      </div>

      <BillingHistory title="Payment History" rows={paymentHistory} />
      <BillingHistory title="Invoice History" rows={paymentHistory} />
    </div>
  );
}

type ProductEducation = {
  tagline: string;
  intro: string;
  steps: { title: string; body?: string }[];
  testimonial: { quote: string; name: string; role: string };
};

type Product = {
  name: string;
  image: string;
  desc: string;
  cta: string;
  education: ProductEducation;
};

const products: Product[] = [
  {
    name: "Risk Intelligence",
    image: riskIntelligenceImg,
    desc: "Predict and prevent shipment risks with AI-driven insights across your network.",
    cta: "Learn More",
    education: {
      tagline: "Stop fraud before you ship.",
      intro: "Prevent fraud in real time and save revenue on every transaction",
      steps: [
        { title: "Integrate via Checkout Cart API", body: "No code required!" },
        {
          title: "Customer order is analyzed at checkout",
          body: "ML model analyzes 40+ signals: Wifi network, velocity patterns, proxy detection, address mismatches, and more.",
        },
        {
          title: "Risk score generated (0-1000)",
          body: "Decision made in under 80ms. Blocks 94% of fraudulent orders with <0.3% false positive rate.",
        },
        { title: "Safe orders pass, risky orders are blocked" },
      ],
      testimonial: {
        quote:
          "\"We were losing $2,800/month to fraud. Risk Intelligence caught 94% of it in the first month—now we're saving $2,300/month after the service cost.\"",
        name: "Derrick Laing",
        role: "Operations Manager, StyleBox",
      },
    },
  },
  {
    name: "Control Tower",
    image: controlTowerImg,
    desc: "Gain end-to-end visibility and orchestrate exceptions from a single command center.",
    cta: "Learn More",
    education: {
      tagline: "See everything. Act on anything.",
      intro: "Track every shipment and resolve exceptions before they become problems",
      steps: [
        { title: "Connect your carriers and systems", body: "One-click integrations for 50+ carriers and platforms." },
        { title: "Live tracking across your network", body: "Every shipment, updated in real time on a single map." },
        {
          title: "Exceptions surface automatically",
          body: "Delays, misroutes, and stuck packages are flagged the moment they happen.",
        },
        { title: "Resolve from one command center" },
      ],
      testimonial: {
        quote:
          "\"We cut our exception resolution time in half. Control Tower shows us problems before customers even notice them.\"",
        name: "Priya Nair",
        role: "Head of Logistics, Northwind",
      },
    },
  },
  {
    name: "Symphony",
    image: symphonyImg,
    desc: "Automate post-purchase workflows and harmonize your fulfillment operations.",
    cta: "Learn More",
    education: {
      tagline: "Orchestrate your entire supply chain.",
      intro: "Access all your UPS-managed warehouse and transportation data in one place",
      steps: [
        { title: "Unify your fulfillment data", body: "Warehouse, transportation, and order data in a single view." },
        { title: "Spot bottlenecks with insights", body: "AI highlights exactly where orders slow down." },
        { title: "Automate repetitive workflows", body: "Trigger actions across systems without manual steps." },
        { title: "Optimize your supply chain end to end" },
      ],
      testimonial: {
        quote:
          "\"Symphony gave our team one source of truth. We optimized routes and shaved days off our fulfillment cycle.\"",
        name: "Marcus Webb",
        role: "VP Operations, Fielded",
      },
    },
  },
];

type EduTab = "overview" | "demo" | "started";

const eduTabs: { key: EduTab; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "demo", label: "Demo" },
  { key: "started", label: "Get Started" },
];

function ProductEducationDrawer({ product, onClose }: { product: Product; onClose: () => void }) {
  const [tab, setTab] = useState<EduTab>("overview");
  const edu = product.education;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <aside
      className="prodedu"
      role="region"
      aria-label={`${product.name} product education`}
    >
      <div className="prodedu__head">
          <div className="prodedu__titles">
            <p className="prodedu__title">{product.name}</p>
            <p className="prodedu__subtitle">{edu.tagline}</p>
          </div>
          <button className="icon-btn prodedu__close" aria-label="Close" onClick={onClose}>
            <CloseIcon size={20} />
          </button>
        </div>

        <div className="prodedu__tabs">
          {eduTabs.map((t) => (
            <button
              key={t.key}
              className={`prodedu-tab${tab === t.key ? " prodedu-tab--active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="prodedu__body">
          {tab === "overview" ? (
            <>
              <p className="prodedu__intro">{edu.intro}</p>
              <ol className="prodedu__steps">
                {edu.steps.map((s, i) => (
                  <li className="prodedu-step" key={i}>
                    <span className="prodedu-step__num">{i + 1}</span>
                    <div className="prodedu-step__text">
                      <p className="prodedu-step__title">{s.title}</p>
                      {s.body && <p className="prodedu-step__body">{s.body}</p>}
                    </div>
                  </li>
                ))}
              </ol>
              <figure className="prodedu-quote">
                <div className="prodedu-quote__stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} size={18} />
                  ))}
                </div>
                <blockquote className="prodedu-quote__text">{edu.testimonial.quote}</blockquote>
                <figcaption className="prodedu-quote__cite">
                  <span className="prodedu-quote__name">{edu.testimonial.name}</span>
                  <span className="prodedu-quote__role">{edu.testimonial.role}</span>
                </figcaption>
              </figure>
            </>
          ) : (
            <p className="prodedu__placeholder">
              {tab === "demo"
                ? `A live ${product.name} demo isn't available in this preview yet.`
                : `Get Started steps for ${product.name} aren't available in this preview yet.`}
            </p>
          )}
        </div>
    </aside>
  );
}

function ProductsTab({ onDrawerChange }: { onDrawerChange: (open: boolean) => void }) {
  const [active, setActive] = useState<Product | null>(null);
  useEffect(() => {
    onDrawerChange(!!active);
    return () => onDrawerChange(false);
  }, [active, onDrawerChange]);
  return (
    <div className={`profile-products${active ? " profile-products--open" : ""}`}>
      <div className="profile-products__main">
        <div className="profile-products__grid">
          {products.map((p) => (
            <article className="profile-product" key={p.name}>
              <div className="profile-product__media">
                <img className="profile-product__image" src={p.image} alt={`${p.name} logo`} />
              </div>
              <h3 className="profile-product__name">{p.name}</h3>
              <p className="profile-product__desc">{p.desc}</p>
              <button className="profile-product__cta" type="button" onClick={() => setActive(p)}>
                {p.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
      {active && <ProductEducationDrawer product={active} onClose={() => setActive(null)} />}
    </div>
  );
}

function PlaceholderTab({ label }: { label: string }) {
  return (
    <section className="profile-card">
      <div className="profile-card__body">
        <p className="profile-empty">
          {label} settings are not available in this demo yet.
        </p>
      </div>
    </section>
  );
}

export default function Profile() {
  const [tab, setTab] = useState<Tab>("settings");
  const [productDrawerOpen, setProductDrawerOpen] = useState(false);
  const compact = tab === "products" && productDrawerOpen;

  return (
    <main className="profile">
      <div className={`profile-page${compact ? " profile-page--drawer" : ""}`}>
        <nav className="profile-breadcrumb">
          <a href="#home" onClick={(e) => e.preventDefault()}>
            Home
          </a>
          <ChevronRight size={14} />
          <a href="#profile" onClick={(e) => e.preventDefault()}>
            Profile
          </a>
          <ChevronRight size={14} />
          <span>{tabs.find((t) => t.key === tab)?.label}</span>
        </nav>

        <h1 className="profile-title">Profile</h1>

        <div className="profile-tabs">
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`profile-tab${tab === t.key ? " is-active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className={`profile-content${tab === "billing" || tab === "products" ? " profile-content--wide" : ""}`}>
          {tab === "settings" ? (
            <SettingsTab />
          ) : tab === "policy" ? (
            <PolicyTab />
          ) : tab === "billing" ? (
            <BillingTab />
          ) : tab === "products" ? (
            <ProductsTab onDrawerChange={setProductDrawerOpen} />
          ) : (
            <PlaceholderTab label={tabs.find((t) => t.key === tab)?.label ?? ""} />
          )}
        </div>
      </div>
    </main>
  );
}
