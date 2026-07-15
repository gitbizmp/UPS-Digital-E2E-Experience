import { useState, useRef, useEffect, useCallback } from "react";
import {
  ShieldCheckIcon,
  MoreVertIcon,
  UnfoldMoreIcon,
  SearchIcon,
  FilterIcon,
  DownloadIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  ChevronRight,
  ChevronLeft,
  AssignmentIcon,
  PaymentIcon,
  AccountBoxIcon,
  ChatIcon,
  PhotoIcon,
  SendIcon,
} from "./icons";
import "./Claims.css";

/* ---------------------------------- Data types --------------------------------- */
type StatusKind = "paid" | "approved" | "review" | "denied" | "submitted";

type AddressBlock = {
  name: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  country: string;
};

type Claim = {
  claimNo: string;
  tracking: string;
  fileDate: string;
  claimed: string;
  carrier: string;
  status: StatusKind;
  detail: {
    depositDate: string;
    claimAmount: string;
    merchandiseValue: string;
    deductible: string;
    reason: string;
    category: string;
    destination: string;
    recipient: AddressBlock;
    contact: AddressBlock;
    comments: string;
    documents: string[];
  };
};

const statusLabels: Record<StatusKind, string> = {
  paid: "Paid",
  approved: "Approved",
  review: "In Review",
  denied: "Denied",
  submitted: "Submitted",
};

const address: AddressBlock = {
  name: "D4 MEDIA CORP.",
  email: "jenaholt@ups.com",
  phone: "999.999.9999",
  line1: "35 Glenlake Pkwy NE",
  line2: "Atlanta, Nevada 30328",
  country: "United States of America",
};

const claims: Claim[] = [
  {
    claimNo: "987654",
    tracking: "1Z765123456",
    fileDate: "05/16/26",
    claimed: "$109.00",
    carrier: "UPS",
    status: "paid",
    detail: {
      depositDate: "March 3, 2026",
      claimAmount: "$109.00",
      merchandiseValue: "$109.00",
      deductible: "$15.00",
      reason: "Loss",
      category: "Apparel",
      destination: "Portland, OR 97205",
      recipient: address,
      contact: address,
      comments: "I want the adjuster to know some more information about what happened.",
      documents: ["document.pdf", "receipt.xls"],
    },
  },
  {
    claimNo: "987655",
    tracking: "1Z765123457",
    fileDate: "05/14/26",
    claimed: "$254.50",
    carrier: "UPS",
    status: "approved",
    detail: {
      depositDate: "—",
      claimAmount: "$254.50",
      merchandiseValue: "$254.50",
      deductible: "$25.00",
      reason: "Damage",
      category: "Electronics",
      destination: "Seattle, WA 98101",
      recipient: address,
      contact: address,
      comments: "Package arrived crushed with visible damage to contents.",
      documents: ["damage-photos.zip"],
    },
  },
  {
    claimNo: "987656",
    tracking: "1Z765123458",
    fileDate: "05/12/26",
    claimed: "$78.00",
    carrier: "FedEx",
    status: "review",
    detail: {
      depositDate: "—",
      claimAmount: "$78.00",
      merchandiseValue: "$78.00",
      deductible: "$15.00",
      reason: "Loss",
      category: "Home Goods",
      destination: "Austin, TX 78701",
      recipient: address,
      contact: address,
      comments: "Tracking stopped updating after the origin scan.",
      documents: ["invoice.pdf"],
    },
  },
  {
    claimNo: "987657",
    tracking: "1Z765123459",
    fileDate: "05/09/26",
    claimed: "$1,240.00",
    carrier: "UPS",
    status: "submitted",
    detail: {
      depositDate: "—",
      claimAmount: "$1,240.00",
      merchandiseValue: "$1,240.00",
      deductible: "$50.00",
      reason: "Theft",
      category: "Jewelry",
      destination: "Miami, FL 33101",
      recipient: address,
      contact: address,
      comments: "Signature-required package marked delivered but never received.",
      documents: ["police-report.pdf", "receipt.xls"],
    },
  },
  {
    claimNo: "987658",
    tracking: "1Z765123460",
    fileDate: "05/06/26",
    claimed: "$42.99",
    carrier: "USPS",
    status: "denied",
    detail: {
      depositDate: "—",
      claimAmount: "$42.99",
      merchandiseValue: "$42.99",
      deductible: "$15.00",
      reason: "Damage",
      category: "Apparel",
      destination: "Denver, CO 80202",
      recipient: address,
      contact: address,
      comments: "Claim filed outside of the coverage window.",
      documents: [],
    },
  },
  {
    claimNo: "987659",
    tracking: "1Z765123461",
    fileDate: "05/03/26",
    claimed: "$317.25",
    carrier: "UPS",
    status: "paid",
    detail: {
      depositDate: "May 20, 2026",
      claimAmount: "$317.25",
      merchandiseValue: "$317.25",
      deductible: "$25.00",
      reason: "Loss",
      category: "Electronics",
      destination: "Chicago, IL 60601",
      recipient: address,
      contact: address,
      comments: "Carrier confirmed the shipment was lost in transit.",
      documents: ["confirmation.pdf"],
    },
  },
  {
    claimNo: "987660",
    tracking: "1Z765123462",
    fileDate: "04/29/26",
    claimed: "$88.40",
    carrier: "FedEx",
    status: "approved",
    detail: {
      depositDate: "—",
      claimAmount: "$88.40",
      merchandiseValue: "$88.40",
      deductible: "$15.00",
      reason: "Damage",
      category: "Home Goods",
      destination: "Boston, MA 02108",
      recipient: address,
      contact: address,
      comments: "Fragile item packaged without adequate protection.",
      documents: ["photos.zip", "receipt.xls"],
    },
  },
  {
    claimNo: "987661",
    tracking: "1Z765123463",
    fileDate: "04/25/26",
    claimed: "$156.00",
    carrier: "UPS",
    status: "review",
    detail: {
      depositDate: "—",
      claimAmount: "$156.00",
      merchandiseValue: "$156.00",
      deductible: "$25.00",
      reason: "Loss",
      category: "Apparel",
      destination: "Portland, OR 97205",
      recipient: address,
      contact: address,
      comments: "Awaiting proof-of-value documentation from the shipper.",
      documents: ["order.pdf"],
    },
  },
];

/* --------------------------------- Stat cards ---------------------------------- */
type Stat = { label: string; value: string; delta: string; up: boolean };

const stats: Stat[] = [
  { label: "Active Claims", value: "342", delta: "12.5%", up: true },
  { label: "Approval Rate", value: "127", delta: "12.5%", up: false },
  { label: "Avg. Processing Time", value: "91", delta: "4.2%", up: false },
  { label: "Total Protection Cost", value: "$2.4K", delta: "4.2%", up: true },
  { label: "Total Claim Payouts", value: "$2.4M", delta: "15.7%", up: true },
];

function StatCards() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const update = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 1);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    update();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollByCards = (dir: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 220), behavior: "smooth" });
  };

  return (
    <div className="claims-stats-wrap">
      <div className="claims-stats" ref={scrollerRef}>
        {stats.map((s) => (
          <div className="claims-stat" key={s.label}>
            <p className="claims-stat__label">{s.label}</p>
            <div className="claims-stat__row">
              <span className="claims-stat__value">{s.value}</span>
              <span className={`claims-stat__delta ${s.up ? "is-up" : "is-down"}`}>
                {s.up ? <TrendingUpIcon size={16} /> : <TrendingDownIcon size={16} />}
                {s.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      {canLeft && (
        <button
          className="claims-stats__nav claims-stats__nav--left"
          onClick={() => scrollByCards(-1)}
          aria-label="Show previous stats"
        >
          <ChevronLeft size={20} />
        </button>
      )}
      {canRight && (
        <button
          className="claims-stats__nav claims-stats__nav--right"
          onClick={() => scrollByCards(1)}
          aria-label="Show more stats"
        >
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
}

/* ---------------------------------- Table -------------------------------------- */
const columns = ["Claim No.", "File Date", "Claimed ($)", "Status"];

function ClaimsTable({
  selected,
  onSelect,
}: {
  selected: number;
  onSelect: (i: number) => void;
}) {
  return (
    <div className="claims-table" role="table">
      <div className="claims-row claims-row--head" role="row">
        <span className="claims-cell claims-cell--shield" />
        {columns.map((c) => (
          <span className="claims-cell claims-cell--head" role="columnheader" key={c}>
            {c}
            <UnfoldMoreIcon size={14} className="claims-sort" />
          </span>
        ))}
        <span className="claims-cell claims-cell--more" />
      </div>

      {claims.map((claim, i) => (
        <div
          className={`claims-row claims-row--data${i === selected ? " is-selected" : ""}`}
          role="row"
          key={claim.claimNo}
          onClick={() => onSelect(i)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(i);
            }
          }}
        >
          <span className="claims-cell claims-cell--shield">
            <ShieldCheckIcon size={20} className="claims-shield" />
          </span>
          <span className="claims-cell claims-cell--strong">{claim.claimNo}</span>
          <span className="claims-cell">{claim.fileDate}</span>
          <span className="claims-cell">{claim.claimed}</span>
          <span className="claims-cell claims-cell--status">
            <span className={`status-badge status-badge--${claim.status}`}>
              {statusLabels[claim.status]}
            </span>
          </span>
          <span className="claims-cell claims-cell--more">
            <button
              className="icon-btn"
              aria-label="More actions"
              onClick={(e) => e.stopPropagation()}
            >
              <MoreVertIcon size={20} />
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------ Detail panel ----------------------------------- */
function KeyValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="detail-kv">
      <span className="detail-kv__key">{label}</span>
      <span className="detail-kv__val">{value}</span>
    </div>
  );
}

function AddressLines({ block }: { block: AddressBlock }) {
  return (
    <div className="detail-address">
      <span>{block.name}</span>
      <span>{block.email}</span>
      <span>{block.phone}</span>
      <span>{block.line1}</span>
      <span>{block.line2}</span>
      <span>{block.country}</span>
    </div>
  );
}

/* ------------------------------ Messages tab ----------------------------------- */
type ChatMessage = {
  from: "customer" | "adjuster";
  name: string;
  role?: string;
  time: string;
  text: string;
  showPills?: boolean;
};

const conversation: ChatMessage[] = [
  {
    from: "customer",
    name: "John Doe",
    time: "Apr 23 10:56 AM",
    text: "Hi, can you explain what notice to carrier is? I see you're requesting that, but I don't know what that is.",
  },
  {
    from: "adjuster",
    name: "Tina Marie",
    role: ", Adjuster",
    time: "Apr 23 11:00 AM",
    text: "It is a document that proves you have notified your transportation carrier that you have filed a claim with us.",
  },
  {
    from: "customer",
    name: "John Doe",
    time: "Apr 23 2:01 PM",
    text: "Makes sense. I will submit this ASAP.",
  },
  {
    from: "adjuster",
    name: "Tina Marie",
    role: ", Adjuster",
    time: "Apr 24 9:00 AM",
    text: "Is there anything else I can help you with?",
    showPills: true,
  },
  {
    from: "customer",
    name: "John Doe",
    time: "Apr 24 9:30 AM",
    text: "Nope, that's all. Thank you!",
  },
  {
    from: "adjuster",
    name: "Tina Marie",
    role: ", Adjuster",
    time: "Apr 24 9:30 AM",
    text: "Thank you!",
  },
];

const quickReplies = ["Nope, that's all. Thank you!", "I still need help."];

function MessagesTab() {
  const [step, setStep] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const visible = conversation.slice(0, step);
  const last = visible[visible.length - 1];
  const hasMore = step < conversation.length;

  // Awaiting-reply note: the customer sent the last message and the adjuster hasn't replied yet.
  const awaitingReply = !!last && last.from === "customer" && hasMore;
  // Quick-reply pills: shown when the adjuster asks the closing question.
  const showPills = !!last && !!last.showPills && hasMore;
  // It is the customer's turn when nothing is pending from the adjuster.
  const isUserTurn = hasMore && (!last || last.from === "adjuster");

  const advance = () => setStep((s) => Math.min(s + 1, conversation.length));

  // After the customer sends, the adjuster responds automatically after a short delay.
  useEffect(() => {
    if (!awaitingReply) return;
    const timer = setTimeout(
      () => setStep((s) => Math.min(s + 1, conversation.length)),
      1600
    );
    return () => clearTimeout(timer);
  }, [awaitingReply, step]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [step]);

  return (
    <div className="claim-messages">
      <div className="claim-messages__header">
        <p className="claim-messages__subtitle">
          Leave a message and your adjuster will get back to you within 24 hours.
        </p>
      </div>

      <div className="claim-messages__list" ref={listRef}>
        {visible.map((m, i) => (
          <div className="chat-bubble" key={i}>
            <div className="chat-bubble__head">
              <span className={`chat-bubble__avatar chat-bubble__avatar--${m.from}`}>
                {m.name.charAt(0)}
              </span>
              <div className="chat-bubble__meta">
                <span className="chat-bubble__name">
                  {m.name}
                  {m.role && <span className="chat-bubble__role">{m.role}</span>}
                </span>
                <span className="chat-bubble__time">{m.time}</span>
              </div>
            </div>
            <p className="chat-bubble__text">{m.text}</p>
          </div>
        ))}

        {awaitingReply && (
          <p className="claim-messages__note">
            Thank you for your message. Your adjuster will respond as soon as possible.
          </p>
        )}

        {showPills && (
          <div className="claim-messages__pills">
            {quickReplies.map((label) => (
              <button
                type="button"
                className="chat-pill"
                key={label}
                onClick={advance}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <form
        className="claim-messages__composer"
        onSubmit={(e) => {
          e.preventDefault();
          e.currentTarget.reset();
          if (isUserTurn) advance();
        }}
      >
        <input type="text" placeholder="Message your adjuster..." />
        <button
          type="submit"
          className="claim-messages__send"
          aria-label="Send message"
          disabled={!isUserTurn}
        >
          <SendIcon size={16} />
        </button>
      </form>
    </div>
  );
}

function ClaimDetail({ claim }: { claim: Claim }) {
  const d = claim.detail;
  const [tab, setTab] = useState<"detail" | "shipment" | "messages">("detail");

  return (
    <aside className="claim-detail">
      <div className="claim-detail__tabs">
        <button
          className={`claim-tab${tab === "detail" ? " claim-tab--active" : ""}`}
          onClick={() => setTab("detail")}
        >
          Claim Detail
        </button>
        <button
          className={`claim-tab${tab === "shipment" ? " claim-tab--active" : ""}`}
          onClick={() => setTab("shipment")}
        >
          Shipment Detail
        </button>
        <button
          className={`claim-tab${tab === "messages" ? " claim-tab--active" : ""}`}
          onClick={() => setTab("messages")}
        >
          Messages
        </button>
      </div>

      {tab === "messages" ? (
        <MessagesTab />
      ) : tab === "shipment" ? (
        <div className="claim-detail__body">
          <p className="detail-comment detail-comment--muted">
            Shipment details are not available for this claim yet.
          </p>
        </div>
      ) : (
        <div className="claim-detail__body">
        <section className="detail-section">
          <div className="detail-section__head">
            <AssignmentIcon size={16} />
            <span>Claim Summary</span>
          </div>
          <div className="detail-kvs">
            <KeyValue label="Status" value={statusLabels[claim.status]} />
            <KeyValue label="Claim No." value={claim.claimNo} />
            <KeyValue label="File Date" value={claim.fileDate} />
            <KeyValue label="Tracking No." value={claim.tracking} />
            <KeyValue label="Carrier" value={claim.carrier} />
            <KeyValue label="Deposit Date" value={d.depositDate} />
            <KeyValue label="Claim Amount" value={d.claimAmount} />
            <KeyValue label="Merchandise Value" value={d.merchandiseValue} />
            <KeyValue label="Deductible" value={d.deductible} />
            <KeyValue label="Claim Reason" value={d.reason} />
            <KeyValue label="Product Category" value={d.category} />
            <KeyValue label="Destination" value={d.destination} />
          </div>
        </section>

        <section className="detail-section">
          <div className="detail-section__head">
            <PaymentIcon size={16} />
            <span>Claim Payment Recipient</span>
          </div>
          <AddressLines block={d.recipient} />
        </section>

        <section className="detail-section">
          <div className="detail-section__head">
            <AccountBoxIcon size={16} />
            <span>Contact Information</span>
          </div>
          <AddressLines block={d.contact} />
        </section>

        <section className="detail-section">
          <div className="detail-section__head">
            <ChatIcon size={16} />
            <span>Additional Comments</span>
          </div>
          <p className="detail-comment">{d.comments}</p>
        </section>

        <section className="detail-section">
          <div className="detail-section__head">
            <PhotoIcon size={16} />
            <span>Uploaded Documents</span>
          </div>
          {d.documents.length ? (
            <div className="detail-docs">
              {d.documents.map((doc) => (
                <a className="detail-doc" href="#doc" key={doc} onClick={(e) => e.preventDefault()}>
                  {doc}
                </a>
              ))}
            </div>
          ) : (
            <p className="detail-comment detail-comment--muted">No documents uploaded.</p>
          )}
        </section>
        </div>
      )}
    </aside>
  );
}

/* --------------------------------- Claims page --------------------------------- */
export default function Claims() {
  const [selected, setSelected] = useState(0);
  const [scope, setScope] = useState<"all" | "open">("all");

  return (
    <main className="claims">
      <div className="claims-layout">
        <div className="claims-main">
          <div className="claims-header">
            <nav className="claims-breadcrumb">
              <a href="#dashboard" onClick={(e) => e.preventDefault()}>
                Dashboard
              </a>
              <ChevronRight size={14} />
              <a href="#insurance" onClick={(e) => e.preventDefault()}>
                Insurance
              </a>
              <ChevronRight size={14} />
              <span>Claims</span>
            </nav>

            <div className="claims-head">
              <h1 className="claims-title">Claims</h1>
              <div className="claims-scope">
                <button
                  className={`scope-btn${scope === "all" ? " is-active" : ""}`}
                  onClick={() => setScope("all")}
                >
                  Filed Claims
                </button>
                <button
                  className={`scope-btn${scope === "open" ? " is-active" : ""}`}
                  onClick={() => setScope("open")}
                >
                  Drafts
                </button>
              </div>
            </div>

            <StatCards />

            <div className="claims-toolbar">
              <label className="claims-search">
                <SearchIcon size={16} />
                <input type="text" placeholder="Search" />
              </label>
              <div className="claims-toolbar__actions">
                <button className="tool-btn">
                  <FilterIcon size={16} />
                  Filter
                </button>
                <button className="tool-btn">
                  <DownloadIcon size={16} />
                  Export
                </button>
              </div>
            </div>
          </div>

          <ClaimsTable selected={selected} onSelect={setSelected} />
        </div>

        <ClaimDetail claim={claims[selected]} />
      </div>
    </main>
  );
}
