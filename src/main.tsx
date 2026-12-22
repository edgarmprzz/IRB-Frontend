import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  DoorOpen,
  MapPin,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Users,
  X,
  Map as MapIcon,
  ArrowUpRight,
  Info,
  Car,
  Accessibility,
  Utensils,
  ShieldCheck,
  Star,
  Volume2,
} from "lucide-react";
import type { Filters, SearchCriteria, Space } from "./models";
import { availability, demoRepository, hours, images, total } from "./data";
import "./styles.css";
import {
  occasionGroups,
  normalizeOccasion,
  occasionLabel,
  occasionSuggestions,
} from "./occasions";

const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
const dateText = (d: string) =>
  new Date(`${d}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const localToday = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const defaults: SearchCriteria = {
  location: "Austin",
  date: "2026-12-19",
  start: "14:00",
  end: "18:00",
  attendees: 20,
  occasion: "",
};
const emptyFilters: Filters = {
  maxPrice: "",
  type: "",
  access: false,
  food: false,
  instant: false,
  sound: "",
  parking: "",
  keyword: "",
  radius: 10,
};
function OccasionOptions() {
  return (
    <>
      {occasionGroups.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.occasions.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </optgroup>
      ))}
      <option value="other">Other occasion</option>
    </>
  );
}
const permittedSoundLabels = {
  conversation: "Conversation only",
  moderate: "Moderate sound allowed",
  amplified: "Amplified music allowed",
  unknown: "Sound policy unknown",
};
function SoundOptions() {
  return (
    <>
      <option value="">All permitted sound</option>
      {(["conversation", "moderate", "amplified"] as const).map((level) => (
        <option key={level} value={level}>
          {permittedSoundLabels[level]}
        </option>
      ))}
    </>
  );
}
const canReview = (s: Space, c: SearchCriteria) =>
  availability(s, c) !== "unavailable" && c.attendees <= s.seated;
function readStored(): SearchCriteria {
  try {
    const c = JSON.parse(sessionStorage.getItem("room-search") || "null");
    return c &&
      typeof c.location === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(c.date) &&
      hours(c) > 0 &&
      c.attendees > 0
      ? { ...defaults, ...c, occasion: normalizeOccasion(c.occasion) }
      : defaults;
  } catch {
    return defaults;
  }
}
function Img({ src, alt, ...rest }: React.ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={src}
      alt={alt}
      {...rest}
      onError={(e) => {
        e.currentTarget.style.visibility = "hidden";
        e.currentTarget.parentElement?.classList.add("image-unavailable");
      }}
    />
  );
}
function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = ref.current;
    dialog?.showModal();
    return () => {
      dialog?.close();
      opener?.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const controls = Array.from(
          e.currentTarget.querySelectorAll<HTMLElement>(
            "button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [href]",
          ),
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="dialog-title"
    >
      <div className="dialog-heading">
        <h2 id="dialog-title">{title}</h2>
        <button
          className="icon-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={22} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
function SearchForm({
  criteria,
  onSearch,
  compact = false,
}: {
  criteria: SearchCriteria;
  onSearch: (c: SearchCriteria) => void;
  compact?: boolean;
}) {
  const [draft, setDraft] = useState(criteria);
  const [error, setError] = useState("");
  useEffect(() => {
    setDraft(criteria);
  }, [criteria]);
  function update<K extends keyof SearchCriteria>(
    key: K,
    value: SearchCriteria[K],
  ) {
    setDraft((c) => ({ ...c, [key]: value }));
    setError("");
  }
  return (
    <form
      className={`search-form ${compact ? "compact" : ""}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (hours(draft) <= 0) {
          setError(
            "End time must be after start time. Choose a same-day event period.",
          );
          return;
        }
        if (draft.date < localToday()) {
          setError("Choose today or a future event date.");
          return;
        }
        setError("");
        onSearch({ ...draft, location: draft.location.trim() });
      }}
    >
      <div className="search-fields">
        <label className="location-field">
          <span>
            <MapPin size={16} /> Where
          </span>
          <input
            aria-label="Location"
            list="locations"
            required
            value={draft.location}
            onChange={(e) => update("location", e.target.value)}
            placeholder="City, neighborhood or ZIP"
          />
          <datalist id="locations">
            <option value="Austin">Texas, United States</option>
            <option value="Chicago">Illinois, United States</option>
            <option value="East Austin">Texas, United States</option>
          </datalist>
        </label>
        <label>
          <span>
            <CalendarDays size={16} /> Event date
          </span>
          <input
            aria-label="Event date"
            type="date"
            required
            min={localToday()}
            value={draft.date}
            onChange={(e) => update("date", e.target.value)}
          />
        </label>
        <label>
          <span>
            <Clock3 size={16} /> Start time
          </span>
          <input
            aria-label="Start time"
            type="time"
            required
            value={draft.start}
            onChange={(e) => update("start", e.target.value)}
          />
        </label>
        <label>
          <span>
            <Clock3 size={16} /> End time
          </span>
          <input
            aria-label="End time"
            type="time"
            required
            value={draft.end}
            onChange={(e) => update("end", e.target.value)}
          />
        </label>
        <label className="attendees-field">
          <span>
            <Users size={16} /> Attendees
          </span>
          <input
            aria-label="Attendees"
            type="number"
            min="1"
            max="1000"
            required
            value={draft.attendees}
            onChange={(e) => update("attendees", Number(e.target.value))}
          />
        </label>
        <button type="submit" className="primary search-button">
          <Search size={19} />
          {compact ? "Search" : "Find spaces"}
        </button>
      </div>
      {error && (
        <p role="alert" className="form-error">
          {error}
        </p>
      )}
      {!compact && (
        <div className="search-foot">
          <label>
            What’s the occasion?{" "}
            <select
              aria-label="Occasion"
              value={draft.occasion}
              onChange={(e) => update("occasion", e.target.value)}
            >
              <option value="">Any occasion</option>
              <OccasionOptions />
            </select>
          </label>
          <span>Times are local to the venue</span>
        </div>
      )}
    </form>
  );
}
function App() {
  const [criteria, setCriteria] = useState<SearchCriteria>(readStored);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [route, setRoute] = useState(location.hash.slice(1) || "");
  const [catalog, setCatalog] = useState<Space[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [retry, setRetry] = useState(0);
  const [sort, setSort] = useState("recommended");
  const [modal, setModal] = useState<
    "filters" | "about" | "signin" | "register" | null
  >(null);
  const [mobileMap, setMobileMap] = useState(false);
  const [active, setActive] = useState("");
  const [zoom, setZoom] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [outcome, setOutcome] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const listener = () => {
      setRoute(location.hash.slice(1));
      setOutcome(false);
      setPhotoIndex(0);
      window.scrollTo(0, 0);
      setTimeout(() => mainRef.current?.focus({ preventScroll: true }), 0);
    };
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
  }, []);
  useEffect(() => {
    sessionStorage.setItem("room-search", JSON.stringify(criteria));
  }, [criteria]);
  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    demoRepository
      .search(criteria, controller.signal)
      .then((s) => {
        setCatalog(s);
        setStatus("ready");
      })
      .catch((e) => {
        if (e.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, [criteria, retry]);
  const go = (path: string) => {
    location.hash = path;
  };
  const search = (c: SearchCriteria) => {
    setCriteria(c);
    setActive("");
    go("results");
  };
  const selected = catalog.find((s) => s.id === route.split("/")[1]);
  const review = route.startsWith("review/");
  const detail = route.startsWith("space/");
  const results = route === "results";
  const landing = !results && !review && !detail;
  const patch = (next: Partial<Filters>) =>
    setFilters((f) => ({ ...f, ...next }));
  const entries: [keyof Filters, string][] = [];
  if (filters.maxPrice)
    entries.push(["maxPrice", `Up to ${money(Number(filters.maxPrice))}`]);
  if (filters.type) entries.push(["type", filters.type]);
  if (filters.access) entries.push(["access", "Step-free access"]);
  if (filters.food) entries.push(["food", "Outside food allowed"]);
  if (filters.instant) entries.push(["instant", "Instant booking"]);
  if (filters.sound)
    entries.push(["sound", permittedSoundLabels[filters.sound]]);
  if (filters.parking)
    entries.push(["parking", `${filters.parking}+ dedicated parking spots`]);
  if (filters.keyword) entries.push(["keyword", `“${filters.keyword}”`]);
  const visible = catalog.filter(
    (s) =>
      s.seated >= criteria.attendees &&
      s.distance <= filters.radius &&
      (!filters.maxPrice ||
        (total(s, criteria) !== null &&
          total(s, criteria)! <= Number(filters.maxPrice))) &&
      (!filters.type || s.type === filters.type) &&
      (!filters.access || s.accessible) &&
      (!filters.food || s.food === "Allowed") &&
      (!filters.instant || availability(s, criteria) === "instant") &&
      (!filters.sound || s.permittedSound.level === filters.sound) &&
      (!filters.parking ||
        (s.property.parking.type === "dedicated" &&
          s.property.parking.certainty === "confirmed" &&
          (s.property.parking.count ?? 0) >= Number(filters.parking))) &&
      (!filters.keyword ||
        JSON.stringify(s)
          .toLowerCase()
          .includes(filters.keyword.toLowerCase())),
  );
  visible.sort((a, b) =>
    sort === "price"
      ? (total(a, criteria) ?? Infinity) - (total(b, criteria) ?? Infinity)
      : sort === "distance"
        ? a.distance - b.distance
        : sort === "capacity"
          ? a.seated - b.seated
          : 0,
  );
  const openSpace = (s: Space) => {
    setPhotoIndex(0);
    go(`space/${s.id}`);
  };
  const bookingLabel = (s: Space) =>
    availability(s, criteria) === "instant"
      ? "Reserve now"
      : s.rate === null
        ? "Review quote request"
        : "Review availability request";
  const cost = (s: Space) =>
    total(s, criteria) === null
      ? "Request a quote"
      : money(total(s, criteria)!);
  const filterControls = (
    <>
      <div className="filter-grid">
        <label>
          Maximum event total (USD)
          <input
            type="number"
            min="0"
            placeholder="No limit"
            value={filters.maxPrice}
            onChange={(e) => patch({ maxPrice: e.target.value })}
          />
        </label>
        <label>
          Space type
          <select
            value={filters.type}
            onChange={(e) => patch({ type: e.target.value })}
          >
            <option value="">All space types</option>
            {[
              "Event loft",
              "Meeting room",
              "Garden & terrace",
              "Dance studio",
              "Private dining",
              "Community hall",
            ].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Minimum dedicated parking
          <select
            value={filters.parking}
            onChange={(e) => patch({ parking: e.target.value })}
          >
            <option value="">Any parking</option>
            <option value="10">10+ confirmed spots</option>
            <option value="20">20+ confirmed spots</option>
            <option value="30">30+ confirmed spots</option>
          </select>
        </label>
        <label>
          Search published details
          <input
            value={filters.keyword}
            placeholder="e.g. birthday cakes"
            onChange={(e) => patch({ keyword: e.target.value })}
          />
        </label>
      </div>
      <p className="muted small">
        Shared lots and host estimates don’t qualify for a dedicated parking
        minimum. Keywords match published text, including restrictions; read the
        policy before booking.
      </p>
      <div className="check-stack">
        {(
          [
            ["access", "Step-free access"],
            ["food", "Outside food allowed"],
            ["instant", "Instant booking"],
          ] as const
        ).map(([key, label]) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={filters[key]}
              onChange={(e) => patch({ [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
      </div>
      <div className="dialog-actions">
        <button
          className="text-button"
          onClick={() =>
            setFilters({ ...emptyFilters, radius: filters.radius })
          }
        >
          Clear filters
        </button>
        <button className="primary" onClick={() => setModal(null)}>
          Show {visible.length} spaces
        </button>
      </div>
    </>
  );
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          mainRef.current?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="site-header">
        <button
          className="brand"
          onClick={() => go("")}
          aria-label="InstaRoomBookings home"
        >
          <span className="brand-mark">
            <DoorOpen size={25} />
          </span>
          <span>
            InstaRoom<span className="brand-bookings">Bookings</span>
          </span>
        </button>
        <nav aria-label="Main navigation">
          <button className="nav-active" onClick={() => go("")}>
            Find a space
          </button>
          <button onClick={() => setModal("about")}>How it works</button>
        </nav>
        <div className="header-actions">
          <span className="demo-pill">Guest demo</span>
          <button className="sign-in-button" onClick={() => setModal("signin")}>
            Sign in
          </button>
          <button className="primary" onClick={() => setModal("register")}>
            Register
          </button>
        </div>
      </header>
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {landing ? (
          <>
            <section className="hero">
              <div className="hero-copy">
                <div className="hero-location">
                  <MapPin size={16} /> Your next gathering starts here
                </div>
                <h1>
                  A space for
                  <br />
                  your people.
                </h1>
                <p>
                  From the first idea to the last guest.
                  <br />
                  Find a room that brings it all together.
                </p>
              </div>
              <div
                className="hero-photos"
                aria-label="Illustrative event-space photography"
              >
                <div className="hero-photo-large">
                  <Img
                    src={images.loft}
                    alt="Illustrative event hall with long tables and warm lighting"
                  />
                  <span>Room to celebrate</span>
                </div>
                <div className="hero-photo-small">
                  <Img
                    src={images.meeting}
                    alt="Illustrative bright collaborative workspace"
                  />
                  <span>Room to connect</span>
                </div>
                <span className="stock-note">
                  Stock photos · illustrative spaces
                </span>
              </div>
              <div className="hero-search">
                <SearchForm criteria={criteria} onSearch={search} />
              </div>
            </section>
            <div className="landing-content">
              <div className="trust-row">
                <span>
                  <Building2 size={19} /> Rooms for real-life gatherings
                </span>
                <span>
                  <SlidersHorizontal size={19} /> Your plans, your priorities
                </span>
                <span>
                  <ShieldCheck size={19} /> Clear policies before you decide
                </span>
              </div>
              <section className="recommendations">
                <div className="section-heading">
                  <div>
                    <h2>A little inspiration for your next event</h2>
                    <p>
                      Editorial demo picks in Austin. All venues and prices are
                      sample data.
                    </p>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => search({ ...criteria, location: "Austin" })}
                  >
                    Explore Austin <ArrowRight size={18} />
                  </button>
                </div>
                <div className="inspiration-grid">
                  {[
                    {
                      id: "sunlit-loft",
                      image: images.loft,
                      title: "Gather somewhere memorable",
                      type: "Celebrations & receptions",
                      rate: "From $95 / hour",
                    },
                    {
                      id: "boardroom",
                      image: images.meeting,
                      title: "Make room for good ideas",
                      type: "Meetings & workshops",
                      rate: "From $55 / hour",
                    },
                    {
                      id: "garden-room",
                      image: images.garden,
                      title: "Take the occasion outside",
                      type: "Gardens & terraces",
                      rate: "From $120 / hour",
                    },
                  ].map((p) => (
                    <button
                      key={p.id}
                      className="inspiration-card"
                      onClick={() => {
                        setCriteria((c) => ({ ...c, location: "Austin" }));
                        go(`space/${p.id}`);
                      }}
                    >
                      <div className="inspiration-photo">
                        <Img
                          src={p.image}
                          alt={`Stock illustration for ${p.type.toLowerCase()}`}
                        />
                        <span>Stock photo</span>
                      </div>
                      <div className="inspiration-title">
                        <div>
                          <p>{p.type}</p>
                          <h3>{p.title}</h3>
                          <span>
                            {p.rate}{" "}
                            <span className="muted">+ required fees</span>
                          </span>
                        </div>
                        <ArrowUpRight size={23} />
                      </div>
                    </button>
                  ))}
                </div>
              </section>
              <div className="demo-explainer">
                <Info size={20} />
                <p>
                  <strong>Explore freely. This is a working guest demo.</strong>{" "}
                  Browse sample rooms and try a reservation or host request. No
                  real availability is checked, no message is sent, and no
                  payment is collected.
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="compact-search-wrap">
              <SearchForm compact criteria={criteria} onSearch={search} />
            </div>
            <div className="demo-strip">
              <Info size={15} />
              <span>
                Sample venues, pricing & availability · Stock photos ·{" "}
                {criteria.location.toLowerCase().includes("chicago")
                  ? "Chicago"
                  : "Austin"}{" "}
                venue times (America/Chicago)
              </span>
            </div>
            {results ? (
              <>
                <section
                  className="filters-bar"
                  aria-label="Search refinements"
                >
                  <button
                    className="filter-button"
                    onClick={() => setModal("filters")}
                  >
                    <SlidersHorizontal size={17} /> All filters{" "}
                    {entries.length > 0 && (
                      <span className="count">{entries.length}</span>
                    )}
                  </button>
                  <label className="select-filter">
                    <select
                      aria-label="Results occasion"
                      value={criteria.occasion}
                      onChange={(e) =>
                        setCriteria((c) => ({ ...c, occasion: e.target.value }))
                      }
                    >
                      <option value="">What’s the occasion?</option>
                      <OccasionOptions />
                    </select>
                    <ChevronDown size={16} />
                  </label>
                  <label className="select-filter sound-filter">
                    <span>Noise level</span>
                    <select
                      aria-label="Noise level — permitted event sound"
                      value={filters.sound}
                      onChange={(e) =>
                        patch({ sound: e.target.value as Filters["sound"] })
                      }
                    >
                      <SoundOptions />
                    </select>
                    <ChevronDown size={16} />
                  </label>
                  <button
                    className="filter-button"
                    onClick={() => setModal("filters")}
                  >
                    Price <ChevronDown size={15} />
                  </button>
                  <button
                    className={`filter-button ${filters.access ? "chosen" : ""}`}
                    aria-pressed={filters.access}
                    onClick={() => patch({ access: !filters.access })}
                  >
                    Step-free access
                  </button>
                  <label className="keyword-filter">
                    <span>Keywords</span>
                    <input
                      aria-label="Room or property keywords"
                      aria-describedby="keyword-help"
                      placeholder="projector, parking, kitchen"
                      value={filters.keyword}
                      onChange={(e) => patch({ keyword: e.target.value })}
                    />
                  </label>
                  <label className="radius-control">
                    Within{" "}
                    <select
                      aria-label="Search radius"
                      value={filters.radius}
                      onChange={(e) =>
                        patch({ radius: Number(e.target.value) })
                      }
                    >
                      {[1, 3, 5, 10, 25].map((n) => (
                        <option key={n} value={n}>
                          {n} mi
                        </option>
                      ))}
                    </select>
                  </label>
                  <p className="keyword-help" id="keyword-help">
                    Noise level describes permitted event sound; check each
                    room’s conditions. Keywords use a single literal text match
                    in this demo. Commas are not separators; backend keyword
                    matching is pending.
                  </p>
                </section>
                {(entries.length > 0 ||
                  occasionSuggestions(criteria.occasion).length > 0) && (
                  <div className="active-selections">
                    {entries.map(([key, label]) => (
                      <button
                        key={key}
                        className="chip"
                        onClick={() =>
                          patch({
                            [key]:
                              typeof emptyFilters[key] === "boolean"
                                ? false
                                : "",
                          })
                        }
                      >
                        {label}
                        <X size={14} />
                        <span className="sr-only">Remove filter</span>
                      </button>
                    ))}
                    {occasionSuggestions(criteria.occasion).length > 0 && (
                      <span className="occasion-suggestions">
                        Suggested for your occasion:{" "}
                        {occasionSuggestions(criteria.occasion).map((s) => (
                          <button
                            key={s}
                            onClick={() =>
                              s === "Outside food allowed"
                                ? patch({ food: true })
                                : s === "Step-free access"
                                  ? patch({ access: true })
                                  : patch({ keyword: s })
                            }
                          >
                            {s} <Plus size={12} />
                          </button>
                        ))}
                        <small>Suggestions only; select to apply.</small>
                      </span>
                    )}
                  </div>
                )}
                <div className="mobile-view-switch">
                  <button
                    className={!mobileMap ? "chosen" : ""}
                    onClick={() => setMobileMap(false)}
                  >
                    List
                  </button>
                  <button
                    className={mobileMap ? "chosen" : ""}
                    onClick={() => setMobileMap(true)}
                  >
                    <MapIcon size={16} /> Map
                  </button>
                </div>
                <div
                  className={`results-layout ${mobileMap ? "show-map" : ""}`}
                >
                  <section className="results-list" aria-label="Space results">
                    <div className="results-heading">
                      <div>
                        <h1>Spaces in {criteria.location}</h1>
                        <p aria-live="polite">
                          {status === "loading"
                            ? "Finding sample spaces…"
                            : `${visible.length} ${visible.length === 1 ? "space" : "spaces"} for ${criteria.attendees} attendees`}{" "}
                          <span>· {hours(criteria)} hours</span>
                        </p>
                      </div>
                      <label>
                        Sort by{" "}
                        <select
                          aria-label="Sort results"
                          value={sort}
                          onChange={(e) => setSort(e.target.value)}
                        >
                          <option value="recommended">
                            Featured demo picks
                          </option>
                          <option value="price">Price: low to high</option>
                          <option value="distance">Distance</option>
                          <option value="capacity">Smallest fit</option>
                        </select>
                      </label>
                    </div>
                    <p className="pricing-caption">
                      USD event totals include known required fees. Refundable
                      deposits are separate.
                    </p>
                    {status === "loading" ? (
                      <div role="status" className="loading">
                        <div className="spinner" />
                        Loading the demo catalog…
                      </div>
                    ) : status === "error" ? (
                      <div role="alert" className="empty-state">
                        <h2>The sample catalog couldn’t load</h2>
                        <p>
                          Try again. For a simulated error URL, remove{" "}
                          <code>?demoError=1</code> to restore the catalog.
                        </p>
                        <button
                          className="primary"
                          onClick={() => {
                            history.replaceState(
                              null,
                              "",
                              `${location.pathname}${location.hash}`,
                            );
                            setRetry((r) => r + 1);
                          }}
                        >
                          Try again
                        </button>
                      </div>
                    ) : visible.length === 0 ? (
                      <div className="empty-state">
                        <Search size={35} />
                        <h2>No spaces match this search</h2>
                        <p>
                          Try fewer attendees, a larger radius, or fewer
                          filters. Our demo catalog covers Austin and Chicago.
                        </p>
                        <button
                          className="primary"
                          onClick={() => setFilters(emptyFilters)}
                        >
                          Reset filters
                        </button>
                        <button
                          className="text-button"
                          onClick={() =>
                            search({
                              ...criteria,
                              location: "Austin",
                              attendees: 20,
                            })
                          }
                        >
                          Try Austin for 20 attendees
                        </button>
                      </div>
                    ) : (
                      visible.map((s) => (
                        <article
                          id={`card-${s.id}`}
                          key={s.id}
                          className={`space-card ${active === s.id ? "highlighted" : ""}`}
                          onMouseEnter={() => setActive(s.id)}
                          onFocus={() => setActive(s.id)}
                        >
                          <button
                            className="card-photo"
                            onClick={() => openSpace(s)}
                            aria-label={`View ${s.name}`}
                          >
                            <Img
                              src={s.photos[0]}
                              alt={`Stock illustration of ${s.type.toLowerCase()}`}
                            />
                            <span className="photo-tag">Stock photo</span>
                            <span className="type-tag">{s.type}</span>
                          </button>
                          <div className="card-content">
                            <button
                              className="title-button"
                              onClick={() => openSpace(s)}
                            >
                              <h2>{s.name}</h2>
                            </button>
                            <p className="property-line">
                              {s.property.name} · {s.property.neighborhood}
                            </p>
                            <p className="card-location">
                              <MapPin size={13} />
                              {s.distance} mi from city center
                            </p>
                            <p className="capacity">
                              <Users size={15} /> Up to {s.seated} seated{" "}
                              <span>· {s.area.toLocaleString()} sq ft</span>
                            </p>
                            <div className="amenity-line">
                              {s.amenities.slice(0, 3).join(" · ")}
                            </div>
                            <p className="parking-summary">
                              <Car size={14} />
                              {s.property.parking.description}
                            </p>
                            <span
                              className={`availability ${availability(s, criteria) !== "instant" ? "request" : ""}`}
                            >
                              <span />{" "}
                              {availability(s, criteria) === "unavailable"
                                ? "Unavailable for this sample period"
                                : availability(s, criteria) === "instant"
                                  ? "Instant booking · demo availability"
                                  : "Host confirmation required"}
                            </span>
                          </div>
                          <div className="card-price">
                            <div>
                              <PermittedSound space={s} />
                              <strong>{cost(s)}</strong>
                              <span>
                                {s.rate === null
                                  ? "Host prices your event"
                                  : `for ${hours(criteria)} hours · incl. fees`}
                              </span>
                              <small>
                                {s.rate === null
                                  ? "Minimum spend quoted by host"
                                  : `${money(s.rate)} / hour + ${money(s.fee)} fee`}
                              </small>
                              {s.securityDeposit > 0 && (
                                <small>
                                  + {money(s.securityDeposit)} refundable
                                  deposit
                                </small>
                              )}
                            </div>
                            <button
                              className="primary"
                              onClick={() => openSpace(s)}
                            >
                              View space <ArrowRight size={16} />
                            </button>
                          </div>
                          <div className="card-rating">
                            <span
                              className="rating-stars"
                              role="img"
                              aria-label="Demo rating: 5 out of 5 stars. Illustrative only, not real guest reviews."
                            >
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  size={15}
                                  fill="currentColor"
                                  aria-hidden="true"
                                />
                              ))}
                            </span>
                            <span>Demo rating</span>
                          </div>
                        </article>
                      ))
                    )}
                  </section>
                  <aside
                    className="map-panel"
                    aria-label="Illustrative space map"
                  >
                    <div className="map-top">
                      <span>
                        <MapPin size={16} /> {criteria.location}{" "}
                        <small>· illustrative map</small>
                      </span>
                      <span>{filters.radius} mi radius</span>
                    </div>
                    <div className="map-art">
                      <svg
                        viewBox="0 0 600 750"
                        preserveAspectRatio="xMidYMid slice"
                        aria-hidden="true"
                      >
                        <defs>
                          <pattern
                            id="grid"
                            width="42"
                            height="42"
                            patternTransform="rotate(-15)"
                            patternUnits="userSpaceOnUse"
                          >
                            <rect
                              width="42"
                              height="42"
                              fill="var(--map-land)"
                            />
                            <path
                              d="M 0 0 H 42 V 42 H 0 Z"
                              fill="none"
                              stroke="var(--map-street)"
                              strokeWidth="7"
                            />
                          </pattern>
                        </defs>
                        <rect width="600" height="750" fill="url(#grid)" />
                        <path
                          d="M0 30 L190 0 L220 125 L110 230 L0 200 Z M450 450 L600 390 L600 700 L470 750 L420 600 Z M0 600 L130 580 L190 750 L0 750Z"
                          fill="var(--map-park)"
                        />
                        <path
                          d="M-80 480 C100 350 190 600 300 440 S500 300 700 180"
                          fill="none"
                          stroke="var(--map-water)"
                          strokeWidth="44"
                        />
                        <path
                          d="M-60 150 L600 600 M210 -20 L370 800"
                          stroke="var(--map-road-border)"
                          strokeWidth="15"
                        />
                        <path
                          d="M-60 150 L600 600 M210 -20 L370 800"
                          stroke="var(--map-road)"
                          strokeWidth="8"
                        />
                        <circle
                          cx="300"
                          cy="370"
                          r={Math.min(270, 80 + filters.radius * 12) / zoom}
                          fill="var(--map-radius)"
                          stroke="var(--accent)"
                          strokeDasharray="6 7"
                        />
                        <g className="map-labels">
                          <text x="110" y="150">
                            DOWNTOWN
                          </text>
                          <text x="400" y="220">
                            EAST SIDE
                          </text>
                          <text x="100" y="600">
                            SOUTH SIDE
                          </text>
                          <text x="260" y="670">
                            City park
                          </text>
                        </g>
                      </svg>
                      {status === "ready" &&
                        visible.map((s) => (
                          <button
                            key={s.id}
                            className={`map-marker ${active === s.id ? "selected" : ""}`}
                            style={{
                              left: `${50 + (s.position[0] - 50) * zoom}%`,
                              top: `${50 + (s.position[1] - 50) * zoom}%`,
                            }}
                            aria-label={`${s.name}, ${cost(s)}`}
                            onClick={() => {
                              setActive(s.id);
                              document
                                .getElementById(`card-${s.id}`)
                                ?.scrollIntoView({
                                  behavior: "smooth",
                                  block: "nearest",
                                });
                            }}
                          >
                            {s.rate === null ? "Quote" : cost(s)}
                          </button>
                        ))}
                      <div className="map-center" aria-label="Search center" />
                      <div className="zoom-controls">
                        <button
                          aria-label="Zoom in"
                          disabled={zoom >= 1.5}
                          onClick={() =>
                            setZoom((z) => Math.min(1.5, z + 0.25))
                          }
                        >
                          <Plus size={19} />
                        </button>
                        <button
                          aria-label="Zoom out"
                          disabled={zoom <= 0.75}
                          onClick={() =>
                            setZoom((z) => Math.max(0.75, z - 0.25))
                          }
                        >
                          <Minus size={19} />
                        </button>
                      </div>
                      {visible.find((s) => s.id === active) && (
                        <button
                          className="map-preview"
                          onClick={() =>
                            openSpace(visible.find((s) => s.id === active)!)
                          }
                        >
                          <span>
                            <strong>
                              {visible.find((s) => s.id === active)!.name}
                            </strong>
                            <small>View room & property details</small>
                          </span>
                          <ArrowRight size={20} />
                        </button>
                      )}
                      <span className="map-disclaimer">
                        Schematic demo · positions are approximate, not for
                        navigation
                      </span>
                    </div>
                  </aside>
                </div>
              </>
            ) : status === "loading" ? (
              <div role="status" className="loading">
                Loading space…
              </div>
            ) : !selected ? (
              <div className="empty-state">
                <h1>Space not found in this search</h1>
                <p>
                  Return to results to choose a room from your current location.
                </p>
                <button className="primary" onClick={() => go("results")}>
                  Back to results
                </button>
              </div>
            ) : (
              <div className="detail-wrap">
                <button
                  className="back-button"
                  onClick={() =>
                    go(review ? `space/${selected.id}` : "results")
                  }
                >
                  <ArrowLeft size={16} />
                  {review ? "Back to space" : "Back to results"}
                </button>
                {review ? (
                  <>
                    <div className="review-heading">
                      <span className="step-label">
                        {outcome ? "Demo outcome" : "Review your event"}
                      </span>
                      <h1>
                        {outcome
                          ? availability(selected, criteria) === "instant"
                            ? "Demo reservation created"
                            : "Demo request prepared"
                          : selected.rate === null
                            ? "Review your quote request"
                            : availability(selected, criteria) === "instant"
                              ? "Make room for your event"
                              : "Ask the host about your event"}
                      </h1>
                    </div>
                    <div className="review-layout">
                      <section className="review-main">
                        {outcome ? (
                          <div className="outcome" role="status">
                            <CheckCircle2 size={50} />
                            <h2>
                              {availability(selected, criteria) === "instant"
                                ? "Reserved in this demo only"
                                : "Awaiting host approval in this demo"}
                            </h2>
                            <p>
                              {availability(selected, criteria) === "instant"
                                ? "This simulated reservation does not hold a real room."
                                : "A request is not a confirmed reservation. No host has been contacted."}{" "}
                              No payment was collected.
                            </p>
                            <p className="muted">
                              Demo reference: IRB-
                              {selected.id.slice(0, 3).toUpperCase()}-001
                            </p>
                            <button
                              className="primary"
                              onClick={() => {
                                setOutcome(false);
                                go("results");
                              }}
                            >
                              Explore more spaces
                            </button>
                          </div>
                        ) : (
                          <form
                            className="review-form"
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (!canReview(selected, criteria)) return;
                              setOutcome(true);
                              window.scrollTo(0, 0);
                            }}
                          >
                            <div className="notice">
                              <Info size={20} />
                              <p>
                                <strong>This is a simulation.</strong> Contact
                                details stay in this page only and are discarded
                                when you leave. Use example details. No booking,
                                message, contract, or payment is created.
                              </p>
                            </div>
                            <h2>Your event</h2>
                            {!canReview(selected, criteria) && (
                              <p role="alert" className="form-error">
                                This event exceeds seated capacity or is
                                unavailable for the selected period. Edit your
                                search before continuing.
                              </p>
                            )}
                            <div className="event-summary">
                              <span>
                                <CalendarDays size={19} />
                                {dateText(criteria.date)}
                              </span>
                              <span>
                                <Clock3 size={19} />
                                {criteria.start}–{criteria.end} ·
                                America/Chicago
                              </span>
                              <span>
                                <Users size={19} />
                                {criteria.attendees} attendees · seated capacity{" "}
                                {selected.seated}
                              </span>
                            </div>
                            <p>{occasionLabel(criteria.occasion)}</p>
                            <h2>Demo contact details</h2>
                            <div className="filter-grid">
                              <label>
                                Name
                                <input
                                  required
                                  name="name"
                                  autoComplete="off"
                                  placeholder="Alex Example"
                                />
                              </label>
                              <label>
                                Email
                                <input
                                  required
                                  name="email"
                                  type="email"
                                  autoComplete="off"
                                  placeholder="alex@example.com"
                                />
                              </label>
                            </div>
                            <label className="message-label">
                              Event notes (optional)
                              <textarea
                                maxLength={1000}
                                placeholder="Tell the host about your setup or any questions."
                              />
                            </label>
                            <h2>Review before continuing</h2>
                            <ul className="rule-list">
                              {selected.rules.map((r) => (
                                <li key={r}>{r}</li>
                              ))}
                            </ul>
                            <p>{selected.foodNote}</p>
                            <p>{selected.cancellation}</p>
                            <p>
                              {selected.securityDeposit
                                ? `${money(selected.securityDeposit)} refundable security deposit is separate from rental charges. Sample terms: returned within 7 days after the event if no damage or extra cleaning is required. No card hold or booking deposit is modeled.`
                                : "No security deposit, card hold, or booking deposit in this sample."}
                            </p>
                            <label className="acknowledgement">
                              <input type="checkbox" required />{" "}
                              <span>
                                I have reviewed the sample event details, rules,
                                pricing and cancellation terms. I understand
                                this action is a demo only.
                              </span>
                            </label>
                            <button
                              className="primary full-width"
                              type="submit"
                              disabled={!canReview(selected, criteria)}
                            >
                              {!canReview(selected, criteria)
                                ? "Update event details to continue"
                                : availability(selected, criteria) === "instant"
                                  ? "Create demo reservation"
                                  : selected.rate === null
                                    ? "Prepare demo quote request"
                                    : "Prepare demo availability request"}
                              <ArrowRight size={18} />
                            </button>
                          </form>
                        )}
                      </section>
                      <aside className="review-space">
                        <div className="review-image">
                          <Img
                            src={selected.photos[0]}
                            alt="Stock illustration of selected event room"
                          />
                          <span className="photo-tag">Stock photo</span>
                        </div>
                        <h2>{selected.name}</h2>
                        <p>
                          {selected.property.name} ·{" "}
                          {selected.property.neighborhood}
                        </p>
                        <PriceBreakdown space={selected} criteria={criteria} />
                      </aside>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="detail-heading">
                      <div>
                        <p>
                          {selected.type} at {selected.property.name}
                        </p>
                        <h1>{selected.name}</h1>
                        <span>
                          <MapPin size={16} />
                          {selected.property.neighborhood},{" "}
                          {selected.property.city} · {selected.distance} mi from
                          center
                        </span>
                      </div>
                      <span className="demo-pill">Illustrative listing</span>
                    </div>
                    <div className="detail-gallery">
                      <div className="gallery-main">
                        <Img
                          src={selected.photos[photoIndex]}
                          alt={`Stock illustration ${photoIndex + 1} of ${selected.type.toLowerCase()}`}
                        />
                        <span className="photo-tag">
                          Stock photography · not actual venue photos
                        </span>
                      </div>
                      <div className="gallery-thumbnails">
                        {selected.photos.map((p, i) => (
                          <button
                            key={p}
                            className={photoIndex === i ? "selected" : ""}
                            aria-label={`Show stock photo ${i + 1}`}
                            aria-pressed={photoIndex === i}
                            onClick={() => setPhotoIndex(i)}
                          >
                            <Img
                              src={p}
                              alt={`Stock event-space image ${i + 1}`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="detail-layout">
                      <div className="detail-main">
                        <div className="room-facts">
                          <span>
                            <Users /> {selected.seated} seated /{" "}
                            {selected.standing} standing
                          </span>
                          <span>
                            <Building2 /> {selected.area.toLocaleString()} sq ft
                          </span>
                          <span>
                            <Accessibility />{" "}
                            {selected.accessible
                              ? "Step-free access"
                              : "Access details unknown"}
                          </span>
                        </div>
                        <section>
                          <h2>The room</h2>
                          <p>{selected.description}</p>
                          <div className="amenities">
                            {selected.amenities.map((a) => (
                              <span key={a}>
                                <Check size={17} />
                                {a}
                              </span>
                            ))}
                          </div>
                          <p className="muted">
                            Your search uses seated capacity. Minimum rental:{" "}
                            {selected.minimumHours} hours.{" "}
                            {selected.indoor
                              ? "Indoor room."
                              : "Indoor room with outdoor terrace."}
                          </p>
                        </section>
                        <section>
                          <h2>The property</h2>
                          <h3>{selected.property.name}</h3>
                          <p>{selected.property.description}</p>
                          <p>
                            Operated by {selected.property.operator}.{" "}
                            {selected.property.address}. Exact addresses are
                            illustrative.
                          </p>
                          <p>
                            <strong>Shared property amenities:</strong>{" "}
                            {selected.property.amenities.join(", ")}. Room
                            features above apply to this room only.
                          </p>
                          <div className="policy-row">
                            <Car size={20} />
                            <div>
                              <h3>Parking & arrival</h3>
                              <p>
                                {selected.property.parking.description}.{" "}
                                {selected.property.parking.type === "shared"
                                  ? "Shared spaces are not guaranteed for your group."
                                  : ""}
                              </p>
                            </div>
                          </div>
                        </section>
                        <section>
                          <h2>Food, sound & house rules</h2>
                          <div className="policy-row">
                            <Utensils size={20} />
                            <div>
                              <h3>
                                Outside food: {selected.food.toLowerCase()}
                              </h3>
                              <p>{selected.foodNote}</p>
                              <p>
                                Outside catering:{" "}
                                {selected.catering.toLowerCase()}.
                              </p>
                            </div>
                          </div>
                          <div className="policy-row">
                            <Info size={20} />
                            <div>
                              <h3>Sound & music</h3>
                              <PermittedSound space={selected} />
                              <p>
                                <strong>Background noise:</strong>{" "}
                                {selected.noise}
                              </p>
                              <p>
                                Amplified music policy:{" "}
                                {selected.music.toLowerCase()}.
                              </p>
                            </div>
                          </div>
                          <ul className="rule-list">
                            {selected.rules.map((r) => (
                              <li key={r}>{r}</li>
                            ))}
                          </ul>
                        </section>
                        <section>
                          <h2>Cancellation & deposits</h2>
                          <p>{selected.cancellation}</p>
                          <p>
                            {selected.securityDeposit
                              ? `${money(selected.securityDeposit)} refundable security deposit, separate from the rental. Sample return within 7 days after the event, subject to documented damage or extra cleaning. No booking deposit or authorization hold modeled.`
                              : "No security deposit required in this sample; no booking deposit or authorization hold modeled."}
                          </p>
                          <p className="muted">
                            These are illustrative policies. A production
                            reservation would require the venue’s complete
                            agreement and verified payment terms.
                          </p>
                        </section>
                      </div>
                      <aside className="booking-box">
                        <span
                          className={`availability ${availability(selected, criteria) !== "instant" ? "request" : ""}`}
                        >
                          <span />
                          {availability(selected, criteria) === "unavailable"
                            ? "Unavailable for this sample period"
                            : availability(selected, criteria) === "instant"
                              ? "Instant booking · demo"
                              : "Host confirmation required"}
                        </span>
                        <h2>Your event</h2>
                        <div className="booking-context">
                          <p>
                            <CalendarDays size={16} />
                            {dateText(criteria.date)}
                          </p>
                          <p>
                            <Clock3 size={16} />
                            {criteria.start}–{criteria.end} · {hours(criteria)}{" "}
                            hours
                          </p>
                          <p>
                            <Users size={16} />
                            {criteria.attendees} attendees
                          </p>
                          <small>Venue time · America/Chicago</small>
                        </div>
                        <PriceBreakdown space={selected} criteria={criteria} />
                        {criteria.attendees > selected.seated ? (
                          <p role="alert" className="form-error">
                            This room seats {selected.seated}. Reduce attendees
                            or choose a larger room.
                          </p>
                        ) : availability(selected, criteria) ===
                          "unavailable" ? (
                          <p className="notice">
                            Try another event date or a rental of at least{" "}
                            {selected.minimumHours} hours. December 20 is
                            blocked in this sample calendar.
                          </p>
                        ) : (
                          <button
                            className={`primary full-width ${availability(selected, criteria) === "instant" ? "reserve-now" : ""}`}
                            onClick={() => {
                              setOutcome(false);
                              go(`review/${selected.id}`);
                            }}
                          >
                            <span>{bookingLabel(selected)}</span>
                            <ArrowRight size={17} />
                          </button>
                        )}
                        <p className="small muted">
                          Demo only. No room is held or payment collected.{" "}
                          {availability(selected, criteria) === "request"
                            ? "A request requires host approval."
                            : ""}
                        </p>
                      </aside>
                    </div>
                  </>
                )}
              </div>
            )}
          </>
        )}
      </main>
      <footer>
        <span className="footer-brand">InstaRoomBookings</span>
        <span>A place for every gathering.</span>
        <span>Guest prototype · No live bookings</span>
      </footer>
      {modal && (
        <Modal
          title={
            modal === "filters"
              ? "Find your kind of space"
              : modal === "signin"
                ? "Sign in (demo)"
                : modal === "register"
                  ? "Register (demo)"
                  : "A few steps to your next gathering"
          }
          onClose={() => setModal(null)}
        >
          {modal === "filters" ? (
            filterControls
          ) : modal === "signin" || modal === "register" ? (
            <div className="how-it-works">
              <p>
                Authentication isn’t connected in this guest prototype.{" "}
                {modal === "signin" ? "Signing in" : "Creating an account"} will
                be available when the account service is integrated.
              </p>
              <p>
                You can explore spaces and try the demo reservation flow as a
                guest.
              </p>
              <button className="primary" onClick={() => setModal(null)}>
                Continue as guest
              </button>
            </div>
          ) : (
            <div className="how-it-works">
              <p>
                <strong>Search your event.</strong> Choose a city, date, start
                and end time, and attendee count. Demo inventory is in Austin
                and Chicago.
              </p>
              <p>
                <strong>Compare spaces.</strong> Explore room and property
                information together. Occasion suggestions never apply filters
                until you select them.
              </p>
              <p>
                <strong>Review the details.</strong> Check parking, food and
                sound policies, required fees, and deposits before trying a demo
                reservation or request.
              </p>
              <div className="notice">
                This prototype does not connect to a host, live calendar,
                account, payment service, or real map provider.
              </div>
              <button className="primary" onClick={() => setModal(null)}>
                Start exploring
              </button>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
function PermittedSound({ space }: { space: Space }) {
  return (
    <div className="permitted-sound">
      <Volume2 size={16} aria-hidden="true" />
      <span className="sound-copy">
        <span className="sound-label">Permitted sound</span>
        <b className="sound-title">
          {permittedSoundLabels[space.permittedSound.level]}
        </b>
        <span className="sound-note">{space.permittedSound.note}</span>
      </span>
    </div>
  );
}
function PriceBreakdown({
  space: s,
  criteria: c,
}: {
  space: Space;
  criteria: SearchCriteria;
}) {
  return (
    <div className="price-breakdown">
      {s.rate === null ? (
        <>
          <h3>Request a quote</h3>
          <p>
            Rental, catering minimum spend, and required fees must be quoted by
            the host. No total is known.
          </p>
        </>
      ) : (
        <>
          <div>
            <span>
              {money(s.rate)} × {hours(c)} hours
            </span>
            <span>{money(s.rate * hours(c))}</span>
          </div>
          <div>
            <span>Required cleaning fee</span>
            <span>{money(s.fee)}</span>
          </div>
          <div className="total-row">
            <strong>Event total (USD)</strong>
            <strong>{money(total(s, c)!)}</strong>
          </div>
          <p className="small muted">
            All known required sample fees included. No additional taxes
            modeled.
          </p>
        </>
      )}
      {s.securityDeposit > 0 && (
        <div className="deposit-row">
          <span>
            Refundable security deposit
            <br />
            <small>Separate from rental total</small>
          </span>
          <strong>{money(s.securityDeposit)}</strong>
        </div>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
