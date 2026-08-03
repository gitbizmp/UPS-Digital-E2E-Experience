import { useState } from "react";
import { ChevronRight, CheckIcon } from "./icons";
import ConnectStorePanel from "./ConnectStorePanel";
import InsurancePreferences from "./InsurancePreferences";
import "./Dashboard.css";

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
                <button className="btn btn--primary btn--sm btn--pill" onClick={handlers[task.id]}>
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

/* ----------------------------- Set-up complete banner ----------------------------- */
function OperateSkeleton() {
  return (
    <div className="setup-mock" aria-hidden>
      <div className="setup-mock__topbar">
        <span className="setup-mock__dot" />
        <span className="setup-mock__pill" />
        <span className="setup-mock__pill setup-mock__pill--wide" />
        <span className="setup-mock__avatar" />
      </div>
      <div className="setup-mock__body">
        <div className="setup-mock__side">
          <span className="setup-mock__nav setup-mock__nav--active" />
          <span className="setup-mock__nav" />
          <span className="setup-mock__nav" />
          <span className="setup-mock__nav" />
        </div>
        <div className="setup-mock__content">
          <div className="setup-mock__cards">
            <span className="setup-mock__card" />
            <span className="setup-mock__card" />
            <span className="setup-mock__card" />
          </div>
          <div className="setup-mock__chart">
            <span className="setup-mock__bar" style={{ height: "40%" }} />
            <span className="setup-mock__bar" style={{ height: "70%" }} />
            <span className="setup-mock__bar" style={{ height: "55%" }} />
            <span className="setup-mock__bar" style={{ height: "85%" }} />
            <span className="setup-mock__bar" style={{ height: "60%" }} />
            <span className="setup-mock__bar" style={{ height: "45%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SetupCompleteBanner({ onGoToOperate }: { onGoToOperate?: () => void }) {
  return (
    <section className="setup-done">
      <div className="setup-done__text">
        <span className="setup-done__badge">
          <CheckIcon size={14} />
          You&rsquo;re all set up
        </span>
        <h3 className="setup-done__title">You&rsquo;re ready to go, Alex!</h3>
        <p className="setup-done__lead">
          Your account is connected and your insurance is active. From here on:
        </p>
        <ul className="setup-done__list">
          <li>
            <strong>Set things up in Integrate</strong> — manage integrations, configurations, and
            add-ons right here.
          </li>
          <li>
            <strong>Run your day-to-day in Operate</strong> — track shipments, manage orders, and
            handle claims.
          </li>
        </ul>
        {onGoToOperate && (
          <button className="setup-done__cta" onClick={onGoToOperate}>
            Go to Operate
            <ChevronRight size={14} />
          </button>
        )}
      </div>
      <OperateSkeleton />
    </section>
  );
}

/* ----------------------------- Self-contained onboarding ----------------------------- */
export default function Onboarding({ onGoToOperate }: { onGoToOperate?: () => void }) {
  const [panel, setPanel] = useState<null | "connect" | "insurance">(null);
  const [ecommerceDone, setEcommerceDone] = useState(false);
  const [insuranceDone, setInsuranceDone] = useState(false);

  const taskStatuses: Record<string, OnboardingTask["status"]> = {
    ecommerce: ecommerceDone ? "complete" : "active",
    insurance: insuranceDone ? "complete" : ecommerceDone ? "active" : "pending",
  };

  if (ecommerceDone && insuranceDone) {
    return <SetupCompleteBanner onGoToOperate={onGoToOperate} />;
  }

  return (
    <div className="onboarding-split">
      <div className="onboarding-split__page">
        <OnboardingCard
          statuses={taskStatuses}
          onConnect={() => setPanel("connect")}
          onInsurance={() => setPanel("insurance")}
        />
      </div>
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
  );
}
