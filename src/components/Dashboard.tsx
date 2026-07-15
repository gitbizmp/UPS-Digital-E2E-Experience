import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  CheckIcon,
  TrendingUpIcon,
  CallMadeIcon,
  LightbulbIcon,
  AssignmentIcon,
  ArrowRightAltIcon,
  OpenInNewIcon,
} from "./icons";
import ConnectStorePanel from "./ConnectStorePanel";
import InsurancePreferences from "./InsurancePreferences";
import shopifyImg from "../assets/solutions/shopify.svg";
import happyReturnsImg from "../assets/solutions/happy-returns.svg";
import insureShieldImg from "../assets/solutions/insureshield.svg";
import upsCargo from "../assets/stats/ups-cargo.png";
import upsSemitruck from "../assets/stats/ups-semitruck.png";
import upsDeliveryAlert from "../assets/stats/ups-delivery-alert.png";
import upsPackageAlert from "../assets/stats/ups-package-alert.png";
import upsPayBill from "../assets/stats/ups-pay-bill.png";
import upsPrice from "../assets/stats/ups-price.png";
import upsInsuranceShield from "../assets/stats/ups-insurance-shield.png";
import "./Dashboard.css";

/* ---------------------------------- Page header --------------------------------- */
function PageHeader() {
  return (
    <div className="page-header">
      <div className="page-header__titles">
        <h1 className="page-header__title">Dashboard</h1>
        <p className="page-header__subtitle">Here’s your operations summary.</p>
      </div>
      <div className="page-header__aside">
        <button className="range-select">
          Monthly
          <ChevronDown size={18} />
        </button>
        <p className="page-header__range">(March 16, 2026–April 16, 2026)</p>
      </div>
    </div>
  );
}

/* -------------------------------- Onboarding card ------------------------------- */
type OnboardingTask = {
  id: string;
  title: string;
  desc: string;
  cta: string;
  status: "complete" | "active" | "pending";
};

const onboardingTasks: OnboardingTask[] = [
  {
    id: "ecommerce",
    title: "Connect e-Commerce",
    desc: "Connect orders from your e-commerce and sales channels platforms.",
    cta: "Connect",
    status: "active",
  },
  {
    id: "insurance",
    title: "Insurance Preferences",
    desc: "Configure your insurance preferences for coverage to activate your policy.",
    cta: "Choose Preferences",
    status: "pending",
  },
];

function TaskDot({ status }: { status: OnboardingTask["status"] }) {
  if (status === "complete") {
    return (
      <span className="task-dot task-dot--done" aria-hidden>
        <CheckIcon size={11} />
      </span>
    );
  }
  return <span className="task-dot task-dot--pending" aria-hidden />;
}

function OnboardingCard({
  statuses,
  onConnect,
  onInsurance,
}: {
  statuses: Record<string, OnboardingTask["status"]>;
  onConnect: () => void;
  onInsurance: () => void;
}) {
  const tasks = onboardingTasks.map((t) => ({ ...t, status: statuses[t.id] ?? t.status }));
  const done = tasks.filter((t) => t.status === "complete").length;

  const handlers: Record<string, () => void> = {
    ecommerce: onConnect,
    insurance: onInsurance,
  };

  return (
    <section className="onboarding">
      <p className="onboarding__lead">
        Welcome, Alex! Here’s what we recommend you do next to get the most from your experience.
      </p>

      <div className="onboarding__panel">
        <div className="onboarding__progress">
          <span className="onboarding__radio" />
          <span>
            {done} of {tasks.length} tasks complete
          </span>
        </div>

        <p className="onboarding__section">Complete Setup</p>

        <div className="onboarding__tasks">
          {tasks.map((task) =>
            task.status === "active" ? (
              <div className="onboarding__task" key={task.id}>
                <div className="onboarding__task-body">
                  <div className="onboarding__task-head">
                    <TaskDot status={task.status} />
                    <span className="onboarding__task-title">{task.title}</span>
                  </div>
                  <p className="onboarding__task-desc">{task.desc}</p>
                </div>
                <button className="btn btn--outline btn--sm" onClick={handlers[task.id]}>
                  {task.cta}
                  <ChevronRight size={14} />
                </button>
              </div>
            ) : (
              <div className="onboarding__step" key={task.id}>
                <TaskDot status={task.status} />
                <span className="onboarding__task-title">{task.title}</span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Operations summary ----------------------------- */
const metrics = [
  { label: "Total shipments", value: "2,000", link: true },
  { label: "Delayed shipments", value: "0", link: true },
  { label: "Claims in Progress", value: "0", link: false },
];

function OperationsSummary() {
  return (
    <div className="metrics">
      {metrics.map((m) => (
        <div className="metric-card" key={m.label}>
          <div className="metric-card__head">
            <span>{m.label}</span>
            {m.link && <CallMadeIcon size={16} className="metric-card__link" />}
          </div>
          <p className="metric-card__value">{m.value}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ Dashboard analytics ----------------------------- */
const stats = [
  { value: "2,000", label: "Total Shipments", delta: "12.5%" },
  { value: "300", label: "In Transit", delta: "12.5%" },
  { value: "1,400", label: "Delivered", delta: "12.5%" },
  { value: "200", label: "Exceptions", delta: "12.5%" },
];

const statIcon: Record<string, React.ReactNode> = {
  "Total Shipments": <img src={upsCargo} alt="" className="stat-card__img" />,
  "In Transit": <img src={upsSemitruck} alt="" className="stat-card__img" />,
  Delivered: <img src={upsDeliveryAlert} alt="" className="stat-card__img" />,
  Exceptions: <img src={upsPackageAlert} alt="" className="stat-card__img" />,
  "Premiums Paid": <img src={upsPayBill} alt="" className="stat-card__img" />,
  "Total Claims Payouts": <img src={upsPrice} alt="" className="stat-card__img" />,
  "Claims Approved": <img src={upsInsuranceShield} alt="" className="stat-card__img" />,
};

const insightStats = [
  { value: "$3,462.73", label: "Premiums Paid", delta: "12.5%" },
  { value: "$9,786.00", label: "Total Claims Payouts", delta: "12.5%" },
  { value: "312", label: "Claims Approved", delta: "12.5%" },
];

// Stacked bar chart data: [gold, teal, green] pixel heights per month (from Figma).
const bars = [
  { month: "Jan ’24", seg: [5, 17, 78] },
  { month: "Feb ’24", seg: [31, 41, 126] },
  { month: "Mar ’24", seg: [14, 17, 131] },
  { month: "Apr ’24", seg: [12, 65, 141] },
  { month: "May ’24", seg: [16, 104, 120] },
  { month: "June ’24", seg: [5, 17, 78] },
];

const yTicks = [700, 600, 500, 400, 300, 200, 100, 0];

// Line chart data (Claims Filed / Exceptions Over Time).
const lineMonths = ["Aug ’24", "Sept ’24", "Oct ’24", "Nov ’24", "Dec ’24", "Jan ’25"];
const lineValues = [100, 450, 380, 660, 480, 620];
const lineTicks = [800, 600, 400, 200, 0];
const lineMax = 800;

// Top 5 exception reasons (horizontal bars).
const exceptionReasons = [
  { label: "Incorrect Address", value: 46 },
  { label: "Failed Delivery Attempt", value: 37 },
  { label: "Operational Delay", value: 30 },
  { label: "Lost Package", value: 18 },
  { label: "Damaged Label/Package", value: 11 },
];
const reasonTicks = [10, 20, 30, 40, 50];
const reasonMax = 50;

const PAD = 0.05; // horizontal inset for line-chart points

function StatCard({ s }: { s: { value: string; label: string; delta: string } }) {
  return (
    <div className="stat-card">
      <div className="stat-card__icon" aria-hidden>
        {statIcon[s.label]}
      </div>
      <p className="stat-card__value">{s.value}</p>
      <div className="stat-card__delta">
        <TrendingUpIcon size={20} />
        {s.delta}
      </div>
      <p className="stat-card__label">{s.label}</p>
    </div>
  );
}

function LineChart({
  title,
  annotationLabel,
}: {
  title: string;
  annotationLabel: string;
}) {
  const n = lineValues.length;
  const points = lineValues.map((v, i) => {
    const x = (PAD + (i / (n - 1)) * (1 - 2 * PAD)) * 1000;
    const y = (1 - v / lineMax) * 260;
    return { x, y, xPct: PAD + (i / (n - 1)) * (1 - 2 * PAD), yPct: 1 - v / lineMax };
  });
  const poly = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const peak = points.reduce((a, b) => (b.yPct < a.yPct ? b : a), points[0]);

  return (
    <div className="chart-card">
      <p className="chart-card__title">{title}</p>
      <hr className="chart-card__divider" />
      <div className="linechart">
        <div className="linechart__yaxis">
          {lineTicks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="linechart__plot">
          {lineTicks.map((_, i) => (
            <span className="linechart__grid" key={i} />
          ))}
          <svg
            className="linechart__svg"
            viewBox="0 0 1000 260"
            preserveAspectRatio="none"
            aria-hidden
          >
            <polyline
              points={poly}
              fill="none"
              stroke="var(--teal)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {points.map((p, i) => (
            <span
              key={i}
              className="linechart__dot"
              style={{ left: `${p.xPct * 100}%`, top: `${p.yPct * 100}%` }}
            />
          ))}
          <div className="chart-annot" style={{ left: `${peak.xPct * 100}%` }}>
            <span className="chart-annot__value">700</span>
            <span className="chart-annot__label">{annotationLabel}</span>
            <span className="chart-annot__delta">▲ 2%</span>
          </div>
        </div>
      </div>
      <div className="linechart__xaxis">
        {lineMonths.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

function ExceptionReasons() {
  return (
    <div className="chart-card">
      <p className="chart-card__title">Top 5 Exception Reasons</p>
      <p className="hbar__subtitle">
        Top 5 At-Risk SKUs based on chargeback to transaction ratio
      </p>
      <hr className="chart-card__divider" />
      <div className="hbar">
        {exceptionReasons.map((r) => (
          <div className="hbar__row" key={r.label}>
            <span className="hbar__label">{r.label}</span>
            <div className="hbar__track">
              <span
                className="hbar__fill"
                style={{ width: `${(r.value / reasonMax) * 100}%` }}
              />
              <span className="hbar__value">{r.value}</span>
            </div>
          </div>
        ))}
        <div className="hbar__axis">
          {reasonTicks.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

type AnalyticsTab = "tracking" | "insights" | "exceptions";

function DashboardAnalytics() {
  const [tab, setTab] = useState<AnalyticsTab>("tracking");

  return (
    <section className="analytics">
      <h2 className="analytics__title">Analytics</h2>
      <div className="tab-group">
        <button
          className={`tab${tab === "tracking" ? " tab--active" : ""}`}
          onClick={() => setTab("tracking")}
        >
          Tracking Analytics
        </button>
        <button
          className={`tab${tab === "insights" ? " tab--active" : ""}`}
          onClick={() => setTab("insights")}
        >
          Insights
        </button>
        <button
          className={`tab${tab === "exceptions" ? " tab--active" : ""}`}
          onClick={() => setTab("exceptions")}
        >
          Exceptions
        </button>
      </div>

      {tab === "tracking" && (
        <>
          <div className="stat-grid">
            {stats.map((s) => (
              <StatCard s={s} key={s.label} />
            ))}
          </div>

          <div className="chart-card">
            <div className="chart-card__head">
              <p className="chart-card__title">Shipment Activity Over Time</p>
              <span className="chart-card__yoy">▲ 52% YoY</span>
            </div>
            <hr className="chart-card__divider" />

            <div className="chart-body">
              <div className="chart-plot">
                <div className="chart-yaxis">
                  {yTicks.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="chart-area">
                  {yTicks.map((_, i) => (
                    <span className="chart-gridline" key={i} />
                  ))}
                  <div className="chart-bars">
                    {bars.map((b) => (
                      <div className="bar-group" key={b.month}>
                        <span className="bar bar--gold" style={{ height: b.seg[0] }} />
                        <span className="bar bar--teal" style={{ height: b.seg[1] }} />
                        <span className="bar bar--green" style={{ height: b.seg[2] }} />
                      </div>
                    ))}
                  </div>
                </div>
                <ul className="chart-legend">
                  <li>
                    <span className="dot dot--green" />
                    Delivered
                  </li>
                  <li>
                    <span className="dot dot--teal" />
                    In Transit
                  </li>
                  <li>
                    <span className="dot dot--gold" />
                    Lost
                  </li>
                </ul>
              </div>
              <div className="chart-xaxis">
                {bars.map((b) => (
                  <span key={b.month}>{b.month}</span>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === "insights" && (
        <>
          <div className="stat-grid stat-grid--3">
            {insightStats.map((s) => (
              <StatCard s={s} key={s.label} />
            ))}
          </div>
          <LineChart title="Claims Filed Over Time" annotationLabel="Current Score*" />
        </>
      )}

      {tab === "exceptions" && (
        <>
          <LineChart title="Exceptions Over Time" annotationLabel="Exception Avg." />
          <ExceptionReasons />
        </>
      )}
    </section>
  );
}

/* ------------------------------ Explore solutions ------------------------------ */
type Solution = {
  name: string;
  image: string;
  desc: string;
  cta: string;
  featured?: boolean;
};

const solutions: Solution[] = [
  {
    name: "Shopify",
    image: shopifyImg,
    desc: "Build, brand, and scale your online store with a connected app ecosystem.",
    cta: "Configure",
  },
  {
    name: "Happy Returns",
    image: happyReturnsImg,
    desc: "Streamline product returns with reverse logistics that delight shoppers.",
    cta: "Contact Support",
    featured: true,
  },
  {
    name: "InsureShield",
    image: insureShieldImg,
    desc: "Multi-carrier, multi-modal coverage that protects your goods in transit.",
    cta: "Contact Support",
    featured: true,
  },
];

function ExploreSolutions() {
  return (
    <section className="solutions">
      <h2 className="section-heading">Explore More Solutions</h2>
      <div className="solutions__grid">
        {solutions.map((s) => (
          <article className="solution-card" key={s.name}>
            <div className="solution-card__media">
              <img className="solution-card__image" src={s.image} alt={`${s.name} logo`} />
              {s.featured && (
                <span className="pill pill--featured solution-card__badge">Featured</span>
              )}
            </div>
            <h3 className="solution-card__name">{s.name}</h3>
            <p className="solution-card__desc">{s.desc}</p>
            <button className="btn btn--primary btn--block btn--pill">
              {s.cta}
              <ChevronRight size={14} />
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------- Right rail --------------------------------- */
function RightRail() {
  return (
    <aside className="right-rail">
      <div className="rail-card rail-card--policy">
        <div className="rail-policy__row">
          <span className="rail-policy__name">InsureShield Connect</span>
          <span className="pill pill--active">Active</span>
        </div>
        <p className="rail-policy__num">Policy #1234-567890</p>
      </div>

      <div className="rail-card">
        <div className="rail-card__head">
          <LightbulbIcon size={16} />
          <span>Need A Boost?</span>
        </div>
        <ul className="rail-list">
          <li className="rail-list__item">
            <span>Policy Recap</span>
            <ArrowRightAltIcon size={16} />
          </li>
          <li className="rail-list__item">
            <span>FAQs</span>
            <ArrowRightAltIcon size={16} />
          </li>
          <li className="rail-list__item">
            <span>Insurance Glossary</span>
            <OpenInNewIcon size={16} />
          </li>
        </ul>
      </div>

      <div className="rail-card rail-card--todo">
        <div className="rail-card__head">
          <AssignmentIcon size={16} />
          <span>To-Do</span>
        </div>
        <p className="rail-todo__empty">
          Once you <a href="#setup">set up post-purchase</a>, you can see your customer resolution tasks here.
        </p>
      </div>
    </aside>
  );
}

export default function Dashboard() {
  const [panel, setPanel] = useState<null | "connect" | "insurance">(null);
  const [ecommerceDone, setEcommerceDone] = useState(false);
  const [insuranceDone, setInsuranceDone] = useState(false);

  const taskStatuses: Record<string, OnboardingTask["status"]> = {
    ecommerce: ecommerceDone ? "complete" : "active",
    insurance: insuranceDone ? "complete" : ecommerceDone ? "active" : "pending",
  };

  return (
    <main className="dashboard">
      <div className={`dashboard__body ${panel ? "dashboard__body--compact" : ""}`}>
        <div className="dashboard__main">
          <PageHeader />
          {!insuranceDone && (
            <OnboardingCard
              statuses={taskStatuses}
              onConnect={() => setPanel("connect")}
              onInsurance={() => setPanel("insurance")}
            />
          )}
          <OperationsSummary />
          <DashboardAnalytics />
          <ExploreSolutions />
        </div>
        <RightRail />
        <ConnectStorePanel
          open={panel === "connect"}
          onClose={() => setPanel(null)}
          onComplete={() => setEcommerceDone(true)}
        />
        <InsurancePreferences
          open={panel === "insurance"}
          onClose={() => setPanel(null)}
          onComplete={() => setInsuranceDone(true)}
        />
      </div>
    </main>
  );
}
