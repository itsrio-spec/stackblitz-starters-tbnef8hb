import { useState } from "react";

// ── Design tokens ──────────────────────────────────────────────────────────────
const C = {
  blush: "#F9F0EC",
  petal: "#F2D9CE",
  rosewood: "#D4A89A",
  clay: "#A87C6D",
  cream: "#FDFAF7",
  linen: "#EDE8E0",
  stone: "#C9C2B8",
  espresso: "#3D3530",
  sage: "#B8C9B0",
  sageDark: "#27500A",
  sageBg: "#EAF3DE",
  mist: "#C4C9D8",
  mistDark: "#0C447C",
  mistBg: "#E6F1FB",
  honey: "#E8D5B7",
  honeyDark: "#633806",
  honeyBg: "#FAEEDA",
  roseDark: "#72243E",
  roseBg: "#FBEAF0",
  pink: "#ED93B1",
  pinkBg: "#F9F0EC",
};

const styles = {
  app: {
    fontFamily: "'Jost', 'Trebuchet MS', sans-serif",
    background: C.cream,
    minHeight: "100vh",
    color: C.espresso,
  },
  topbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 32px",
    background: C.cream,
    borderBottom: `0.5px solid ${C.linen}`,
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logo: {
    fontFamily: "'Georgia', serif",
    fontStyle: "italic",
    fontSize: 22,
    color: C.espresso,
    letterSpacing: "-0.01em",
  },
  logoSub: {
    fontFamily: "'Jost', sans-serif",
    fontStyle: "normal",
    fontSize: 10,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: C.clay,
    display: "block",
    marginTop: 2,
  },
  nav: { display: "flex", gap: 4, alignItems: "center" },
  navBtn: (active) => ({
    background: active ? C.espresso : "transparent",
    color: active ? C.cream : C.clay,
    border: `0.5px solid ${active ? C.espresso : C.linen}`,
    borderRadius: 8,
    padding: "7px 14px",
    fontSize: 13,
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: active ? 500 : 400,
    transition: "all 0.15s",
  }),
  page: { padding: "28px 32px", maxWidth: 900, margin: "0 auto" },
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    background: C.blush,
    borderRadius: 12,
    padding: "16px 18px",
    border: `0.5px solid ${C.petal}`,
  },
  statLabel: { fontSize: 11, color: C.clay, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 6 },
  statVal: { fontSize: 26, fontWeight: 500, color: C.espresso },
  statSub: { fontSize: 11, color: C.rosewood, marginTop: 4 },
  sectionHead: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: 500, color: C.espresso },
  gallery: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 28 },
  photoCard: {
    border: `0.5px solid ${C.linen}`,
    borderRadius: 12,
    overflow: "hidden",
    cursor: "pointer",
    background: C.cream,
    transition: "border-color 0.2s",
  },
  photoPlaceholder: (bg) => ({
    width: "100%",
    aspectRatio: "4/5",
    background: bg,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 36,
    color: C.rosewood,
  }),
  photoInfo: { padding: "10px 12px" },
  photoName: { fontSize: 13, fontWeight: 500, color: C.espresso },
  photoMeta: { fontSize: 11, color: C.clay, marginTop: 2 },
  badge: (bg, color) => ({
    display: "inline-flex",
    alignItems: "center",
    fontSize: 10,
    padding: "2px 8px",
    borderRadius: 20,
    fontWeight: 500,
    marginTop: 6,
    background: bg,
    color: color,
  }),
  bookingRow: {
    border: `0.5px solid ${C.linen}`,
    borderRadius: 12,
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    gap: 14,
    marginBottom: 8,
    background: C.cream,
  },
  avatar: (bg, color) => ({
    width: 38,
    height: 38,
    borderRadius: "50%",
    background: bg,
    color: color,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 500,
    flexShrink: 0,
  }),
  bookingName: { fontSize: 14, fontWeight: 500, color: C.espresso },
  bookingDetail: { fontSize: 12, color: C.clay, marginTop: 2 },
  statusBadge: (bg, color) => ({
    fontSize: 11,
    padding: "3px 10px",
    borderRadius: 20,
    fontWeight: 500,
    background: bg,
    color: color,
    flexShrink: 0,
  }),
  price: { fontSize: 14, fontWeight: 500, color: C.espresso, flexShrink: 0, marginLeft: 8 },
  formCard: {
    border: `0.5px solid ${C.linen}`,
    borderRadius: 12,
    padding: 24,
    background: C.cream,
  },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 },
  formLabel: { fontSize: 12, color: C.clay, marginBottom: 5, display: "block" },
  formInput: {
    width: "100%",
    padding: "9px 12px",
    border: `0.5px solid ${C.stone}`,
    borderRadius: 8,
    fontSize: 13,
    fontFamily: "inherit",
    background: C.cream,
    color: C.espresso,
    outline: "none",
    boxSizing: "border-box",
  },
  pkgGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, marginBottom: 24 },
  pkgCard: (selected) => ({
    border: selected ? `2px solid ${C.rosewood}` : `0.5px solid ${C.linen}`,
    borderRadius: 12,
    padding: "16px",
    cursor: "pointer",
    background: selected ? C.blush : C.cream,
    transition: "all 0.15s",
  }),
  pkgName: { fontSize: 13, fontWeight: 500, color: C.espresso, marginBottom: 4 },
  pkgPrice: { fontSize: 22, fontWeight: 500, color: C.espresso },
  pkgPriceSub: { fontSize: 12, fontWeight: 400, color: C.clay },
  pkgFeature: { fontSize: 11, color: C.clay, marginTop: 7, display: "flex", alignItems: "center", gap: 5 },
  ctaBtn: {
    padding: "10px 22px",
    background: C.espresso,
    color: C.cream,
    border: "none",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "inherit",
  },
  ghostBtn: {
    padding: "10px 22px",
    background: "transparent",
    border: `0.5px solid ${C.stone}`,
    borderRadius: 8,
    fontSize: 13,
    cursor: "pointer",
    color: C.clay,
    fontFamily: "inherit",
    marginRight: 8,
  },
  filterRow: { display: "flex", gap: 6, marginBottom: 16 },
  filterPill: (active) => ({
    fontSize: 11,
    padding: "4px 12px",
    borderRadius: 20,
    border: `0.5px solid ${active ? C.espresso : C.stone}`,
    background: active ? C.espresso : "transparent",
    color: active ? C.cream : C.clay,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "all 0.15s",
  }),
  divider: { border: "none", borderTop: `0.5px solid ${C.linen}`, margin: "20px 0" },
  msRow: {
    display: "flex",
    alignItems: "center",
    gap: 14,
    border: `0.5px solid ${C.linen}`,
    borderRadius: 12,
    padding: "12px 16px",
    marginBottom: 8,
    background: C.cream,
  },
  msDot: (color) => ({ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }),
  msAge: { fontSize: 13, fontWeight: 500, color: C.espresso },
  msNote: { fontSize: 11, color: C.clay, marginTop: 2 },
  msDate: { fontSize: 12, color: C.stone, flexShrink: 0 },
  uploadZone: {
    border: `1.5px dashed ${C.stone}`,
    borderRadius: 12,
    padding: "32px 24px",
    textAlign: "center",
    background: C.blush,
    cursor: "pointer",
    marginBottom: 16,
  },
};

// ── Data ──────────────────────────────────────────────────────────────────────
const PHOTOS = [
  { id: 1, name: "Baby Sophia", date: "May 8, 2026", count: 48, bg: C.blush, cat: "newborn", badgeBg: C.roseBg, badgeColor: C.roseDark, tag: "Newborn · 7 days" },
  { id: 2, name: "Baby Liam", date: "May 5, 2026", count: 62, bg: C.linen, cat: "milestone", badgeBg: C.sageBg, badgeColor: C.sageDark, tag: "Milestone · 1 month" },
  { id: 3, name: "Baby Mia", date: "May 2, 2026", count: 55, bg: C.sageBg, cat: "milestone", badgeBg: C.honeyBg, badgeColor: C.honeyDark, tag: "Milestone · 3 months" },
  { id: 4, name: "Santos Family", date: "Apr 28, 2026", count: 74, bg: C.mistBg, cat: "family", badgeBg: C.mistBg, badgeColor: C.mistDark, tag: "Family session" },
  { id: 5, name: "Baby Isabella", date: "Apr 24, 2026", count: 50, bg: C.roseBg, cat: "newborn", badgeBg: C.roseBg, badgeColor: C.roseDark, tag: "Newborn · 5 days" },
  { id: 6, name: "Baby Noah", date: "Apr 20, 2026", count: 58, bg: C.petal, cat: "milestone", badgeBg: C.honeyBg, badgeColor: C.honeyDark, tag: "Milestone · 6 months" },
];

const BOOKINGS = [
  { initials: "AR", name: "Ana Reyes", detail: "May 14 · 9:00 AM · Newborn session · Premium", status: "Confirmed", statusBg: C.sageBg, statusColor: C.sageDark, price: "₱5,500" },
  { initials: "JC", name: "Jose Cruz", detail: "May 17 · 2:00 PM · 1-month milestone · Basic", status: "Pending", statusBg: C.honeyBg, statusColor: C.honeyDark, price: "₱3,800" },
  { initials: "ML", name: "Maria Lim", detail: "May 20 · 10:00 AM · Family session · Standard", status: "New", statusBg: C.blush, statusColor: C.roseDark, price: "₱7,200" },
  { initials: "DG", name: "Diego Garcia", detail: "May 23 · 3:00 PM · Newborn session · Premium", status: "Confirmed", statusBg: C.sageBg, statusColor: C.sageDark, price: "₱5,500" },
  { initials: "RS", name: "Rosa Santos", detail: "May 28 · 9:00 AM · 3-month milestone · Basic", status: "Pending", statusBg: C.honeyBg, statusColor: C.honeyDark, price: "₱3,800" },
];

const MILESTONES = [
  { age: "Newborn · 5–14 days old", note: "Best time — baby sleepy, very flexible for poses", color: C.rosewood, tag: "Peak window", tagBg: C.roseBg, tagColor: C.roseDark },
  { age: "1 month", note: "Awake and alert — great for expressions and smiles", color: C.sage, date: "~30 days" },
  { age: "3 months", note: "Can hold head up — tummy time poses, more interaction", color: C.sage, date: "~90 days" },
  { age: "6 months", note: "Sitting with support — personality starting to show", color: C.mist, date: "~180 days" },
  { age: "9 months", note: "Crawling stage — very active, candid shots are beautiful", color: C.mist, date: "~270 days" },
  { age: "1 year — Cake smash", note: "The classic first birthday session — full of joy", color: C.honey, date: "~365 days" },
];

const PACKAGES = [
  { id: "basic", name: "Basic", price: "₱3,800", per: "/session", features: ["30 edited photos", "2-hour session", "Online gallery"] },
  { id: "premium", name: "Premium", price: "₱5,500", per: "/session", features: ["60 edited photos", "3-hour session", "Online gallery + USB"] },
  { id: "full", name: "Full milestone", price: "₱18,000", per: "/year", features: ["All 6 milestone sessions", "Unlimited photos", "Printed album included"] },
];

// ── Components ─────────────────────────────────────────────────────────────────
function PhotoCard({ photo }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ ...styles.photoCard, borderColor: hovered ? C.rosewood : C.linen }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div style={{ position: "relative" }}>
        <div style={styles.photoPlaceholder(photo.bg)}>📷</div>
        {hovered && (
          <div style={{ position: "absolute", inset: 0, background: "rgba(61,53,48,0.45)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 22 }}>
            👁
          </div>
        )}
      </div>
      <div style={styles.photoInfo}>
        <div style={styles.photoName}>{photo.name}</div>
        <div style={styles.photoMeta}>{photo.date} · {photo.count} photos</div>
        <span style={styles.badge(photo.badgeBg, photo.badgeColor)}>{photo.tag}</span>
      </div>
    </div>
  );
}

function BookingRow({ b }) {
  return (
    <div style={styles.bookingRow}>
      <div style={styles.avatar(C.blush, C.roseDark)}>{b.initials}</div>
      <div style={{ flex: 1 }}>
        <div style={styles.bookingName}>{b.name}</div>
        <div style={styles.bookingDetail}>{b.detail}</div>
      </div>
      <span style={styles.statusBadge(b.statusBg, b.statusColor)}>{b.status}</span>
      <span style={styles.price}>{b.price}</span>
    </div>
  );
}

// ── Pages ──────────────────────────────────────────────────────────────────────
function Dashboard({ setPage }) {
  return (
    <div style={styles.page}>
      <div style={styles.statsRow}>
        {[
          { label: "Sessions this month", val: "12", sub: "+3 vs last month" },
          { label: "Revenue", val: "₱58,500", sub: "May 2026" },
          { label: "Upcoming sessions", val: "5", sub: "Next 14 days" },
          { label: "Photos delivered", val: "347", sub: "This month" },
        ].map((s) => (
          <div key={s.label} style={styles.statCard}>
            <div style={styles.statLabel}>{s.label}</div>
            <div style={styles.statVal}>{s.val}</div>
            <div style={styles.statSub}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>Recent sessions</div>
        <button style={styles.filterPill(false)} onClick={() => setPage("gallery")}>View all →</button>
      </div>
      <div style={styles.gallery}>
        {PHOTOS.slice(0, 3).map((p) => <PhotoCard key={p.id} photo={p} />)}
      </div>

      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>Upcoming bookings</div>
        <button style={styles.filterPill(false)} onClick={() => setPage("bookings")}>View all →</button>
      </div>
      {BOOKINGS.slice(0, 2).map((b) => <BookingRow key={b.name} b={b} />)}
    </div>
  );
}

function Gallery() {
  const [filter, setFilter] = useState("all");
  const cats = ["all", "newborn", "milestone", "family"];
  const filtered = filter === "all" ? PHOTOS : PHOTOS.filter((p) => p.cat === filter);
  return (
    <div style={styles.page}>
      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>Photo gallery</div>
        <div style={styles.filterRow}>
          {cats.map((c) => (
            <button key={c} style={styles.filterPill(filter === c)} onClick={() => setFilter(c)}>
              {c.charAt(0).toUpperCase() + c.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div style={styles.gallery}>
        {filtered.map((p) => <PhotoCard key={p.id} photo={p} />)}
      </div>

      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>Upload photos</div>
      </div>
      <div style={styles.uploadZone}>
        <div style={{ fontSize: 28, marginBottom: 8 }}>📂</div>
        <div style={{ fontSize: 13, fontWeight: 500, color: C.espresso, marginBottom: 4 }}>Drag & drop photos here</div>
        <div style={{ fontSize: 12, color: C.clay }}>Supports JPG, PNG, RAW · Max 50 MB per file</div>
        <button style={{ ...styles.ctaBtn, marginTop: 14 }}>Choose files</button>
      </div>
    </div>
  );
}

function Bookings({ setPage }) {
  return (
    <div style={styles.page}>
      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>All bookings</div>
        <button style={styles.ctaBtn} onClick={() => setPage("new-booking")}>+ New booking</button>
      </div>
      {BOOKINGS.map((b) => <BookingRow key={b.name} b={b} />)}
    </div>
  );
}

function Milestones() {
  return (
    <div style={styles.page}>
      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>Milestone guide</div>
      </div>
      {MILESTONES.map((m) => (
        <div key={m.age} style={styles.msRow}>
          <div style={styles.msDot(m.color)} />
          <div style={{ flex: 1 }}>
            <div style={styles.msAge}>{m.age}</div>
            <div style={styles.msNote}>{m.note}</div>
          </div>
          {m.tag
            ? <span style={styles.badge(m.tagBg, m.tagColor)}>{m.tag}</span>
            : <div style={styles.msDate}>{m.date}</div>}
        </div>
      ))}

      <hr style={styles.divider} />
      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>Active milestone clients</div>
      </div>
      {[
        { initials: "S", name: "Baby Sophia", detail: "Born May 1 · 9 days old · Newborn done", tag: "1-month upcoming", tagBg: C.sageBg, tagColor: C.sageDark },
        { initials: "L", name: "Baby Liam", detail: "Born Apr 5 · 35 days old · 1-month done", tag: "3-month upcoming", tagBg: C.honeyBg, tagColor: C.honeyDark },
        { initials: "N", name: "Baby Noah", detail: "Born Nov 10 · 6 months old · Early milestones done", tag: "9-month upcoming", tagBg: C.mistBg, tagColor: C.mistDark },
      ].map((c) => (
        <div key={c.name} style={styles.bookingRow}>
          <div style={styles.avatar(C.blush, C.roseDark)}>{c.initials}</div>
          <div style={{ flex: 1 }}>
            <div style={styles.bookingName}>{c.name}</div>
            <div style={styles.bookingDetail}>{c.detail}</div>
          </div>
          <span style={styles.badge(c.tagBg, c.tagColor)}>{c.tag}</span>
        </div>
      ))}
    </div>
  );
}

function NewBooking({ setPage }) {
  const [pkg, setPkg] = useState("premium");
  const [form, setForm] = useState({ parent: "", contact: "", baby: "", dob: "", sessionDate: "", time: "9:00 AM", type: "Newborn (5–14 days)", notes: "" });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    setSaved(true);
    setTimeout(() => { setSaved(false); setPage("bookings"); }, 1800);
  }

  return (
    <div style={styles.page}>
      <div style={styles.sectionHead}>
        <div style={styles.sectionTitle}>New booking</div>
      </div>

      <div style={{ fontSize: 12, color: C.clay, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.07em" }}>Select package</div>
      <div style={styles.pkgGrid}>
        {PACKAGES.map((p) => (
          <div key={p.id} style={styles.pkgCard(pkg === p.id)} onClick={() => setPkg(p.id)}>
            <div style={styles.pkgName}>{p.name}</div>
            <div style={styles.pkgPrice}>{p.price}<span style={styles.pkgPriceSub}> {p.per}</span></div>
            {p.features.map((f) => (
              <div key={f} style={styles.pkgFeature}>✓ {f}</div>
            ))}
          </div>
        ))}
      </div>

      <div style={styles.formCard}>
        <div style={styles.formGrid}>
          {[
            ["Parent / guardian name", "parent", "text", "e.g. Ana Reyes"],
            ["Contact number", "contact", "text", "+63 9xx xxx xxxx"],
            ["Baby's name", "baby", "text", "e.g. Baby Sophia"],
            ["Date of birth", "dob", "date", ""],
            ["Session date", "sessionDate", "date", ""],
          ].map(([label, key, type, placeholder]) => (
            <div key={key}>
              <label style={styles.formLabel}>{label}</label>
              <input
                style={styles.formInput}
                type={type}
                placeholder={placeholder}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
            </div>
          ))}
          <div>
            <label style={styles.formLabel}>Preferred time</label>
            <select style={styles.formInput} value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })}>
              {["9:00 AM", "10:00 AM", "12:00 PM", "2:00 PM", "4:00 PM"].map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={styles.formLabel}>Session type</label>
          <select style={styles.formInput} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
            {["Newborn (5–14 days)", "1-month milestone", "3-month milestone", "6-month milestone", "9-month milestone", "1-year / Cake smash", "Family session"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: 14 }}>
          <label style={styles.formLabel}>Special requests / notes</label>
          <textarea
            style={{ ...styles.formInput, height: 80, resize: "vertical" }}
            placeholder="Props, themes, allergies, or other notes..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          <button style={styles.ghostBtn} onClick={() => setPage("bookings")}>Cancel</button>
          <button style={{ ...styles.ctaBtn, background: saved ? C.sage : C.espresso }} onClick={handleSave}>
            {saved ? "✓ Saved!" : "Save booking"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── App shell ─────────────────────────────────────────────────────────────────
export default function LuminaStudio() {
  const [page, setPage] = useState("dashboard");

  const navItems = [
    { key: "dashboard", label: "Dashboard" },
    { key: "gallery", label: "Gallery" },
    { key: "bookings", label: "Bookings" },
    { key: "milestones", label: "Milestones" },
    { key: "new-booking", label: "+ Book" },
  ];

  return (
    <div style={styles.app}>
      <div style={styles.topbar}>
        <div style={styles.logo}>
          Lumina Studio
          <span style={styles.logoSub}>newborn photography</span>
        </div>
        <div style={styles.nav}>
          {navItems.map((n) => (
            <button key={n.key} style={styles.navBtn(page === n.key)} onClick={() => setPage(n.key)}>
              {n.label}
            </button>
          ))}
        </div>
      </div>

      {page === "dashboard" && <Dashboard setPage={setPage} />}
      {page === "gallery" && <Gallery />}
      {page === "bookings" && <Bookings setPage={setPage} />}
      {page === "milestones" && <Milestones />}
      {page === "new-booking" && <NewBooking setPage={setPage} />}
    </div>
  );
}
