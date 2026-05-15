import { useState, useEffect } from "react";
import { supabase } from "./supabase.js";

const COLORS = {
  cream: "#FAF7F2",
  dark: "#1C1410",
  rose: "#C9847A",
  roseDark: "#A86960",
  roseLight: "#EDD5D0",
  sand: "#E8DDD0",
  sage: "#8FA68E",
  sageDark: "#6B8A6A",
  text: "#3D2B24",
  muted: "#8C7B74",
  white: "#FFFFFF",
  cardBg: "#FFFDF9",
};

const SERVICES = [
  { id: 1, name: "Limpieza Facial Profunda", duration: 60, price: 8500, category: "Facial" },
  { id: 2, name: "Hidratación con Ácido Hialurónico", duration: 45, price: 7200, category: "Facial" },
  { id: 3, name: "Peeling Químico", duration: 50, price: 9500, category: "Facial" },
  { id: 4, name: "Mesoterapia Facial", duration: 60, price: 12000, category: "Facial" },
  { id: 5, name: "Depilación Definitiva Láser", duration: 30, price: 6500, category: "Depilación" },
  { id: 6, name: "Depilación con Cera (piernas)", duration: 40, price: 3800, category: "Depilación" },
  { id: 7, name: "Drenaje Linfático Manual", duration: 60, price: 7800, category: "Corporal" },
  { id: 8, name: "Masaje Reductor", duration: 60, price: 8200, category: "Corporal" },
  { id: 9, name: "Tratamiento Anti-Acné", duration: 45, price: 8000, category: "Facial" },
  { id: 10, name: "Consulta Cosmiatría", duration: 30, price: 4500, category: "Consulta" },
];

const formatPrice = (n) => `$${Number(n).toLocaleString("es-AR")}`;
const today = new Date().toISOString().split("T")[0];

// ── Icons ──────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 18 }) => {
  const icons = {
    home: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
    users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
    calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z",
    scissors: "M6 3l6 6-6 6M18 3l-6 6 6 6M9 12h6",
    plus: "M12 5v14M5 12h14",
    x: "M18 6L6 18M6 6l12 12",
    check: "M20 6L9 17l-5-5",
    edit: "M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7 M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
    trash: "M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6",
    phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.07 1.18 2 2 0 012.06 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
    mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
    clock: "M12 2a10 10 0 100 20A10 10 0 0012 2z M12 6v6l4 2",
    star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0",
    whatsapp: "M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.06L2 22l4.94-1.37A9.96 9.96 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z",
    sparkle: "M12 3v1M12 20v1M4.22 4.22l.707.707M19.07 19.07l.707.707M3 12h1M20 12h1M4.22 19.78l.707-.707M19.07 4.93l.707-.707 M12 8a4 4 0 100 8 4 4 0 000-8z",
    clipboard: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2 M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    loader: "M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {(icons[name] || "").split(" M").map((d, i) => (
        <path key={i} d={(i === 0 ? "" : "M") + d} />
      ))}
    </svg>
  );
};

// ── Spinner ────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: 60, color: COLORS.rose }}>
      <div style={{ animation: "spin 1s linear infinite" }}>
        <Icon name="loader" size={28} />
      </div>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── Sidebar ────────────────────────────────────────────────────────────────
const NAV = [
  { id: "dashboard", label: "Inicio", icon: "home" },
  { id: "clients", label: "Clientes", icon: "users" },
  { id: "appointments", label: "Turnos", icon: "calendar" },
  { id: "services", label: "Servicios", icon: "scissors" },
  { id: "booking", label: "Reserva Online", icon: "star" },
];

function Sidebar({ active, setActive }) {
  return (
    <aside style={{
      width: 220, minHeight: "100vh", background: COLORS.dark,
      display: "flex", flexDirection: "column",
      position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 100,
    }}>
      <div style={{ padding: "28px 24px 20px", borderBottom: `1px solid #2e2018` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="sparkle" size={16} />
          </div>
          <div>
            <div style={{ color: COLORS.cream, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 15, lineHeight: 1.1 }}>Studio</div>
            <div style={{ color: COLORS.rose, fontSize: 11, fontFamily: "Georgia, serif", fontStyle: "italic" }}>Cosmiatría</div>
          </div>
        </div>
      </div>
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        {NAV.map(n => (
          <button key={n.id} onClick={() => setActive(n.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12,
            padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer",
            marginBottom: 4,
            background: active === n.id ? `linear-gradient(135deg, ${COLORS.rose}22, ${COLORS.rose}11)` : "transparent",
            color: active === n.id ? COLORS.rose : COLORS.muted,
            fontSize: 13, fontWeight: active === n.id ? 600 : 400,
            transition: "all .2s", textAlign: "left",
            borderLeft: active === n.id ? `3px solid ${COLORS.rose}` : "3px solid transparent",
          }}>
            <Icon name={n.icon} size={16} />
            {n.label}
          </button>
        ))}
      </nav>
      <div style={{ padding: "16px 24px", borderTop: "1px solid #2e2018", color: COLORS.muted, fontSize: 11 }}>
        v1.0 · 2025
      </div>
    </aside>
  );
}

// ── Dashboard ──────────────────────────────────────────────────────────────
function Dashboard({ clients, appointments, sessions, setActive }) {
  const todayAppts = appointments.filter(a => a.date === today);
  const totalRevenue = sessions.filter(s => s.paid).reduce((a, s) => a + Number(s.amount), 0);
  const upcoming = appointments.filter(a => a.date >= today).sort((a, b) => a.date > b.date ? 1 : -1).slice(0, 4);

  const StatCard = ({ label, value, sub, icon, color }) => (
    <div style={{ background: COLORS.cardBg, borderRadius: 16, padding: "22px 24px", boxShadow: "0 2px 12px #1c141008", border: `1px solid ${COLORS.sand}`, flex: 1, minWidth: 150 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ color: COLORS.muted, fontSize: 12, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
          <div style={{ fontSize: 30, fontWeight: 700, color: COLORS.dark, fontFamily: "'Playfair Display', Georgia, serif", lineHeight: 1 }}>{value}</div>
          {sub && <div style={{ color: COLORS.sage, fontSize: 12, marginTop: 4 }}>{sub}</div>}
        </div>
        <div style={{ width: 42, height: 42, borderRadius: 12, background: color + "22", display: "flex", alignItems: "center", justifyContent: "center", color }}>
          <Icon name={icon} size={20} />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 700, color: COLORS.dark }}>Buen día ✨</div>
        <div style={{ color: COLORS.muted, fontSize: 14, marginTop: 4 }}>{new Date().toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })}</div>
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
        <StatCard label="Clientes" value={clients.length} sub="registradas" icon="users" color={COLORS.rose} />
        <StatCard label="Turnos hoy" value={todayAppts.length} sub={todayAppts.length === 0 ? "Sin turnos hoy" : "programados"} icon="calendar" color={COLORS.sage} />
        <StatCard label="Próximos turnos" value={upcoming.length} sub="próximos días" icon="clock" color={COLORS.roseDark} />
        <StatCard label="Facturado" value={formatPrice(totalRevenue)} sub="historial" icon="star" color={COLORS.sageDark} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: COLORS.cardBg, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sand}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
            <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 16, color: COLORS.dark }}>Próximos turnos</div>
            <button onClick={() => setActive("appointments")} style={{ color: COLORS.rose, background: "none", border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Ver todos</button>
          </div>
          {upcoming.length === 0 ? <div style={{ color: COLORS.muted, fontSize: 13 }}>Sin turnos próximos</div> : upcoming.map(a => (
            <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${COLORS.sand}` }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: COLORS.roseLight, display: "flex", alignItems: "center", justifyContent: "center", color: COLORS.roseDark, fontSize: 13, fontWeight: 700 }}>
                {(a.client_name || "?").split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark }}>{a.client_name}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{a.service_name}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: COLORS.text }}>{a.time}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>{new Date(a.date + "T12:00").toLocaleDateString("es-AR", { day: "numeric", month: "short" })}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ background: COLORS.cardBg, borderRadius: 16, padding: 24, border: `1px solid ${COLORS.sand}` }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: 16, color: COLORS.dark, marginBottom: 18 }}>Últimas clientas</div>
          {clients.slice(0, 4).map(c => (
            <div key={c.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: `1px solid ${COLORS.sand}` }}>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13, fontWeight: 700 }}>
                {c.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.dark }}>{c.name}</div>
                <div style={{ fontSize: 11, color: COLORS.muted }}>Piel {c.skin_type}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Client Modal ───────────────────────────────────────────────────────────
function ClientModal({ client, onClose, onSave }) {
  const [form, setForm] = useState(client || { name: "", phone: "", email: "", birthdate: "", skin_type: "Normal", allergies: "", notes: "" });
  const [sessions, setSessions] = useState([]);
  const [tab, setTab] = useState("info");
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [newSession, setNewSession] = useState({ date: today, service: "", notes: "", paid: false, amount: "" });
  const [addingSession, setAddingSession] = useState(false);

  useEffect(() => {
    if (client?.id && tab === "historial") {
      setLoadingSessions(true);
      supabase.from("sessions").select("*").eq("client_id", client.id).order("date", { ascending: false })
        .then(({ data }) => { setSessions(data || []); setLoadingSessions(false); });
    }
  }, [client, tab]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const addSession = async () => {
    const { data } = await supabase.from("sessions").insert([{ ...newSession, client_id: client.id, amount: Number(newSession.amount) }]).select();
    if (data) setSessions(s => [data[0], ...s]);
    setAddingSession(false);
    setNewSession({ date: today, service: "", notes: "", paid: false, amount: "" });
  };

  const skinTypes = ["Normal", "Seca", "Grasa", "Mixta", "Sensible"];

  return (
    <div style={{ position: "fixed", inset: 0, background: "#0007", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: COLORS.white, borderRadius: 20, width: 600, maxHeight: "90vh", overflow: "auto", boxShadow: "0 24px 80px #0003" }}>
        <div style={{ padding: "24px 28px", borderBottom: `1px solid ${COLORS.sand}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.white})` }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, color: COLORS.dark }}>{client ? "Ficha de clienta" : "Nueva clienta"}</div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.muted }}><Icon name="x" size={20} /></button>
        </div>

        {client && (
          <div style={{ display: "flex", borderBottom: `1px solid ${COLORS.sand}` }}>
            {["info", "historial"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                flex: 1, padding: "12px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13,
                background: tab === t ? COLORS.white : COLORS.cream, color: tab === t ? COLORS.rose : COLORS.muted,
                borderBottom: tab === t ? `2px solid ${COLORS.rose}` : "2px solid transparent"
              }}>{t === "info" ? "Información" : "Historial de Sesiones"}</button>
            ))}
          </div>
        )}

        <div style={{ padding: 28 }}>
          {tab === "info" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["Nombre completo", "name", "text", true], ["Teléfono", "phone", "tel", false], ["Email", "email", "email", false], ["Fecha de nacimiento", "birthdate", "date", false], ["Alergias", "allergies", "text", false]].map(([label, key, type, full]) => (
                <div key={key} style={full ? { gridColumn: "1 / -1" } : {}}>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: .5 }}>{label}</label>
                  <input type={type} value={form[key] || ""} onChange={e => set(key, e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream, color: COLORS.dark, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: .5 }}>Tipo de piel</label>
                <select value={form.skin_type || "Normal"} onChange={e => set("skin_type", e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream, color: COLORS.dark }}>
                  {skinTypes.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: .5 }}>Notas</label>
                <textarea value={form.notes || ""} onChange={e => set("notes", e.target.value)} rows={3} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream, color: COLORS.dark, resize: "vertical", boxSizing: "border-box" }} />
              </div>
            </div>
          )}

          {tab === "historial" && (
            <div>
              {loadingSessions ? <Spinner /> : (
                <>
                  {sessions.map((s, i) => (
                    <div key={i} style={{ background: COLORS.cream, borderRadius: 12, padding: 16, marginBottom: 12, border: `1px solid ${COLORS.sand}` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark }}>{s.service}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 13, fontWeight: 700, color: COLORS.sage }}>{formatPrice(s.amount)}</span>
                          <span style={{ fontSize: 11, padding: "2px 8px", borderRadius: 20, background: s.paid ? COLORS.sage + "22" : COLORS.rose + "22", color: s.paid ? COLORS.sageDark : COLORS.roseDark }}>{s.paid ? "Pagado" : "Pendiente"}</span>
                        </div>
                      </div>
                      <div style={{ fontSize: 12, color: COLORS.muted }}>{new Date(s.date + "T12:00").toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" })}</div>
                      {s.notes && <div style={{ fontSize: 13, color: COLORS.text, marginTop: 6, fontStyle: "italic" }}>"{s.notes}"</div>}
                    </div>
                  ))}
                  {sessions.length === 0 && !addingSession && <div style={{ color: COLORS.muted, fontSize: 13, textAlign: "center", padding: 20 }}>Sin sesiones registradas aún</div>}
                </>
              )}

              {addingSession && (
                <div style={{ background: COLORS.roseLight + "44", borderRadius: 12, padding: 16, marginBottom: 16, border: `1px solid ${COLORS.roseLight}` }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12, color: COLORS.dark }}>Nueva sesión</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    <div>
                      <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>Fecha</label>
                      <input type="date" value={newSession.date} onChange={e => setNewSession(s => ({ ...s, date: e.target.value }))} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.sand}`, fontSize: 13, background: COLORS.white, boxSizing: "border-box" }} />
                    </div>
                    <div>
                      <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>Monto</label>
                      <input type="number" placeholder="0" value={newSession.amount} onChange={e => setNewSession(s => ({ ...s, amount: e.target.value }))} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.sand}`, fontSize: 13, background: COLORS.white, boxSizing: "border-box" }} />
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>Servicio</label>
                      <select value={newSession.service} onChange={e => setNewSession(s => ({ ...s, service: e.target.value }))} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.sand}`, fontSize: 13, background: COLORS.white }}>
                        <option value="">Seleccionar...</option>
                        {SERVICES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                      </select>
                    </div>
                    <div style={{ gridColumn: "1 / -1" }}>
                      <label style={{ fontSize: 11, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>Notas clínicas</label>
                      <textarea rows={2} value={newSession.notes} onChange={e => setNewSession(s => ({ ...s, notes: e.target.value }))} style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1.5px solid ${COLORS.sand}`, fontSize: 13, background: COLORS.white, resize: "vertical", boxSizing: "border-box" }} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <input type="checkbox" id="paid" checked={newSession.paid} onChange={e => setNewSession(s => ({ ...s, paid: e.target.checked }))} />
                      <label htmlFor="paid" style={{ fontSize: 13, color: COLORS.text }}>Pagado</label>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button onClick={addSession} style={{ flex: 1, padding: "8px", borderRadius: 8, background: COLORS.sage, color: "#fff", border: "none", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Guardar sesión</button>
                    <button onClick={() => setAddingSession(false)} style={{ flex: 1, padding: "8px", borderRadius: 8, background: COLORS.sand, color: COLORS.text, border: "none", cursor: "pointer", fontSize: 13 }}>Cancelar</button>
                  </div>
                </div>
              )}

              {!addingSession && !loadingSessions && (
                <button onClick={() => setAddingSession(true)} style={{ width: "100%", padding: "10px", borderRadius: 10, background: "none", border: `2px dashed ${COLORS.roseLight}`, color: COLORS.rose, cursor: "pointer", fontWeight: 600, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <Icon name="plus" size={14} /> Agregar sesión
                </button>
              )}
            </div>
          )}
        </div>

        <div style={{ padding: "16px 28px", borderTop: `1px solid ${COLORS.sand}`, display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, background: "none", color: COLORS.text, cursor: "pointer", fontSize: 13 }}>Cancelar</button>
          <button onClick={() => onSave(form)} style={{ padding: "10px 24px", borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>
            Guardar ficha
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Clients ────────────────────────────────────────────────────────────────
function Clients({ clients, setClients }) {
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);

  const filtered = clients.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone?.includes(search));

  const saveClient = async (form) => {
    if (form.id) {
      const { data } = await supabase.from("clients").update(form).eq("id", form.id).select();
      if (data) setClients(cs => cs.map(c => c.id === form.id ? data[0] : c));
    } else {
      const { data } = await supabase.from("clients").insert([form]).select();
      if (data) setClients(cs => [...cs, data[0]]);
    }
    setModal(null);
  };

  const whatsapp = (phone, name) => window.open(`https://wa.me/54${phone}?text=Hola ${name}! Te escribo desde el studio ✨`);

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: COLORS.dark }}>Clientas</div>
          <div style={{ color: COLORS.muted, fontSize: 13 }}>{clients.length} registradas</div>
        </div>
        <button onClick={() => setModal({})} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 13, boxShadow: `0 4px 14px ${COLORS.rose}44` }}>
          <Icon name="plus" size={15} /> Nueva clienta
        </button>
      </div>

      <div style={{ position: "relative", marginBottom: 20 }}>
        <div style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: COLORS.muted }}><Icon name="search" size={16} /></div>
        <input placeholder="Buscar por nombre o teléfono..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", padding: "11px 14px 11px 42px", borderRadius: 12, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.white, color: COLORS.dark, boxSizing: "border-box" }} />
      </div>

      <div style={{ display: "grid", gap: 14 }}>
        {filtered.map(c => (
          <div key={c.id} style={{ background: COLORS.cardBg, borderRadius: 16, padding: "18px 22px", border: `1px solid ${COLORS.sand}`, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontWeight: 700, flexShrink: 0 }}>
              {c.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: COLORS.dark, marginBottom: 2 }}>{c.name}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, display: "flex", gap: 14 }}>
                <span>Piel {c.skin_type}</span>
                {c.allergies && c.allergies !== "Ninguna" && <span style={{ color: COLORS.rose }}>⚠ {c.allergies}</span>}
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => whatsapp(c.phone, c.name.split(" ")[0])} style={{ width: 36, height: 36, borderRadius: 10, background: "#25D366" + "22", border: "none", cursor: "pointer", color: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="whatsapp" size={16} />
              </button>
              <button onClick={() => setModal(c)} style={{ width: 36, height: 36, borderRadius: 10, background: COLORS.roseLight, border: "none", cursor: "pointer", color: COLORS.roseDark, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="clipboard" size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modal !== null && <ClientModal client={modal.id ? modal : null} onClose={() => setModal(null)} onSave={saveClient} />}
    </div>
  );
}

// ── Appointments ───────────────────────────────────────────────────────────
function AppointmentModal({ appt, clients, onClose, onSave }) {
  const [form, setForm] = useState(appt || { client_id: "", client_name: "", service_id: "", service_name: "", date: today, time: "10:00", status: "pendiente", notes: "" });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div style={{ position: "fixed", inset: 0, background: "#0007", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: COLORS.white, borderRadius: 20, width: 480, boxShadow: "0 24px 80px #0003" }}>
        <div style={{ padding: "24px 28px", borderBottom: `1px solid ${COLORS.sand}`, display: "flex", justifyContent: "space-between" }}>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, fontWeight: 700, color: COLORS.dark }}>{appt ? "Editar turno" : "Nuevo turno"}</div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.muted }}><Icon name="x" size={20} /></button>
        </div>
        <div style={{ padding: 28, display: "grid", gap: 16 }}>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Clienta</label>
            <select value={form.client_id} onChange={e => { const c = clients.find(c => c.id === e.target.value); set("client_id", e.target.value); set("client_name", c?.name || ""); }} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream }}>
              <option value="">Seleccionar clienta...</option>
              {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Servicio</label>
            <select value={form.service_id} onChange={e => { const s = SERVICES.find(s => s.id === Number(e.target.value)); set("service_id", Number(e.target.value)); set("service_name", s?.name || ""); }} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream }}>
              <option value="">Seleccionar servicio...</option>
              {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Fecha</label>
              <input type="date" value={form.date} onChange={e => set("date", e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream, boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Hora</label>
              <input type="time" value={form.time} onChange={e => set("time", e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream, boxSizing: "border-box" }} />
            </div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Estado</label>
            <select value={form.status} onChange={e => set("status", e.target.value)} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream }}>
              {["pendiente", "confirmado", "cancelado", "completado"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Notas</label>
            <textarea value={form.notes} onChange={e => set("notes", e.target.value)} rows={2} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.cream, resize: "vertical", boxSizing: "border-box" }} />
          </div>
        </div>
        <div style={{ padding: "16px 28px", borderTop: `1px solid ${COLORS.sand}`, display: "flex", gap: 12, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", borderRadius: 10, border: `1.5px solid ${COLORS.sand}`, background: "none", color: COLORS.text, cursor: "pointer", fontSize: 13 }}>Cancelar</button>
          <button onClick={() => onSave(form)} style={{ padding: "10px 24px", borderRadius: 10, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 13 }}>Guardar turno</button>
        </div>
      </div>
    </div>
  );
}

function Appointments({ appointments, setAppointments, clients }) {
  const [modal, setModal] = useState(null);
  const [filter, setFilter] = useState("todos");

  const statusColor = { pendiente: COLORS.rose, confirmado: COLORS.sage, cancelado: COLORS.muted, completado: COLORS.sageDark };
  const filtered = appointments.filter(a => filter === "todos" || a.status === filter).sort((a, b) => a.date > b.date ? 1 : a.date < b.date ? -1 : a.time > b.time ? 1 : -1);

  const saveAppt = async (form) => {
    if (form.id) {
      const { data } = await supabase.from("appointments").update(form).eq("id", form.id).select();
      if (data) setAppointments(as => as.map(a => a.id === form.id ? data[0] : a));
    } else {
      const { data } = await supabase.from("appointments").insert([form]).select();
      if (data) setAppointments(as => [...as, data[0]]);
    }
    setModal(null);
  };

  const deleteAppt = async (id) => {
    await supabase.from("appointments").delete().eq("id", id);
    setAppointments(as => as.filter(a => a.id !== id));
  };

  const sendWhatsapp = (a) => {
    const c = clients.find(c => c.id === a.client_id);
    if (!c) return;
    const msg = `Hola ${c.name.split(" ")[0]}! 🌸 Te recuerdo tu turno para *${a.service_name}* el *${new Date(a.date + "T12:00").toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })}* a las *${a.time}*. ¡Te esperamos! ✨`;
    window.open(`https://wa.me/54${c.phone}?text=${encodeURIComponent(msg)}`);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: COLORS.dark }}>Turnos</div>
          <div style={{ color: COLORS.muted, fontSize: 13 }}>{appointments.length} total</div>
        </div>
        <button onClick={() => setModal({})} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 20px", borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 13, boxShadow: `0 4px 14px ${COLORS.rose}44` }}>
          <Icon name="plus" size={15} /> Nuevo turno
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["todos", "pendiente", "confirmado", "completado", "cancelado"].map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{ padding: "6px 16px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: filter === f ? COLORS.rose : COLORS.sand, color: filter === f ? "#fff" : COLORS.text, textTransform: "capitalize" }}>{f}</button>
        ))}
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {filtered.map(a => (
          <div key={a.id} style={{ background: COLORS.cardBg, borderRadius: 14, padding: "16px 20px", border: `1px solid ${COLORS.sand}`, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ textAlign: "center", minWidth: 52, background: COLORS.cream, borderRadius: 10, padding: "8px 0" }}>
              <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.dark, lineHeight: 1 }}>{new Date(a.date + "T12:00").getDate()}</div>
              <div style={{ fontSize: 10, color: COLORS.muted, textTransform: "uppercase" }}>{new Date(a.date + "T12:00").toLocaleDateString("es-AR", { month: "short" })}</div>
            </div>
            <div style={{ width: 2, height: 40, background: statusColor[a.status], borderRadius: 4 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: COLORS.dark }}>{a.client_name}</div>
              <div style={{ fontSize: 12, color: COLORS.muted, display: "flex", gap: 10, marginTop: 2 }}>
                <span>{a.service_name}</span><span>·</span>
                <span style={{ display: "flex", alignItems: "center", gap: 3 }}><Icon name="clock" size={11} /> {a.time}</span>
              </div>
            </div>
            <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: statusColor[a.status] + "22", color: statusColor[a.status], fontWeight: 600, textTransform: "capitalize" }}>{a.status}</span>
            <div style={{ display: "flex", gap: 6 }}>
              <button onClick={() => sendWhatsapp(a)} style={{ width: 32, height: 32, borderRadius: 8, background: "#25D36622", border: "none", cursor: "pointer", color: "#25D366", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="whatsapp" size={14} />
              </button>
              <button onClick={() => setModal(a)} style={{ width: 32, height: 32, borderRadius: 8, background: COLORS.roseLight, border: "none", cursor: "pointer", color: COLORS.roseDark, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="edit" size={13} />
              </button>
              <button onClick={() => deleteAppt(a.id)} style={{ width: 32, height: 32, borderRadius: 8, background: "#ff000011", border: "none", cursor: "pointer", color: "#cc4444", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="trash" size={13} />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <div style={{ textAlign: "center", padding: 40, color: COLORS.muted, fontSize: 14 }}>Sin turnos en esta categoría</div>}
      </div>

      {modal !== null && <AppointmentModal appt={modal.id ? modal : null} clients={clients} onClose={() => setModal(null)} onSave={saveAppt} />}
    </div>
  );
}

// ── Services ───────────────────────────────────────────────────────────────
function Services() {
  const categories = [...new Set(SERVICES.map(s => s.category))];
  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 24, fontWeight: 700, color: COLORS.dark, marginBottom: 8 }}>Servicios</div>
      <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 24 }}>Menú de tratamientos y precios</div>
      {categories.map(cat => (
        <div key={cat} style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: COLORS.rose, textTransform: "uppercase", letterSpacing: 2, marginBottom: 12 }}>{cat}</div>
          <div style={{ display: "grid", gap: 10 }}>
            {SERVICES.filter(s => s.category === cat).map(s => (
              <div key={s.id} style={{ background: COLORS.cardBg, borderRadius: 14, padding: "16px 20px", border: `1px solid ${COLORS.sand}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.dark }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2, display: "flex", alignItems: "center", gap: 4 }}><Icon name="clock" size={11} /> {s.duration} min</div>
                </div>
                <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 18, fontWeight: 700, color: COLORS.sage }}>{formatPrice(s.price)}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Public Booking ─────────────────────────────────────────────────────────
function PublicBooking({ appointments, setAppointments, clients, setClients }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", phone: "", email: "", skin_type: "Normal" });
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);

  const times = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00"];
  const takenTimes = appointments.filter(a => a.date === selectedDate).map(a => a.time);

  const confirm = async () => {
    setSaving(true);
    let client = clients.find(c => c.phone === form.phone);
    if (!client) {
      const { data } = await supabase.from("clients").insert([{ name: form.name, phone: form.phone, email: form.email, skin_type: form.skin_type, notes: "Registrada desde reserva online" }]).select();
      client = data?.[0];
      if (client) setClients(cs => [...cs, client]);
    }
    if (client) {
      const { data } = await supabase.from("appointments").insert([{ client_id: client.id, client_name: form.name, service_id: selectedService.id, service_name: selectedService.name, date: selectedDate, time: selectedTime, status: "pendiente", notes: "Reservado online" }]).select();
      if (data) setAppointments(as => [...as, data[0]]);
    }
    setSaving(false);
    setDone(true);
  };

  if (done) return (
    <div style={{ maxWidth: 480, margin: "0 auto", textAlign: "center", padding: 40 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>✨</div>
      <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 700, color: COLORS.dark, marginBottom: 12 }}>¡Turno reservado!</div>
      <div style={{ color: COLORS.muted, fontSize: 15, marginBottom: 8 }}>Tu turno para <strong>{selectedService?.name}</strong></div>
      <div style={{ color: COLORS.rose, fontSize: 16, fontWeight: 700, marginBottom: 24 }}>{new Date(selectedDate + "T12:00").toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })} a las {selectedTime}</div>
      <div style={{ color: COLORS.muted, fontSize: 13, background: COLORS.cream, borderRadius: 12, padding: 16 }}>Te vamos a contactar para confirmar. ¡Gracias!</div>
      <button onClick={() => { setDone(false); setStep(1); setForm({ name: "", phone: "", email: "", skin_type: "Normal" }); setSelectedService(null); setSelectedDate(""); setSelectedTime(""); }} style={{ marginTop: 24, padding: "10px 28px", borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700 }}>Nueva reserva</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 28, fontWeight: 700, color: COLORS.dark, marginBottom: 8 }}>Reservá tu turno</div>
        <div style={{ color: COLORS.muted, fontSize: 14 }}>Elegí tu servicio, día y horario</div>
      </div>

      <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 32 }}>
        {["Servicio", "Fecha y hora", "Tus datos"].map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: step > i + 1 ? COLORS.sage : step === i + 1 ? COLORS.rose : COLORS.sand, color: step >= i + 1 ? "#fff" : COLORS.muted, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>
                {step > i + 1 ? <Icon name="check" size={14} /> : i + 1}
              </div>
              <div style={{ fontSize: 11, color: step === i + 1 ? COLORS.rose : COLORS.muted, fontWeight: step === i + 1 ? 600 : 400 }}>{s}</div>
            </div>
            {i < 2 && <div style={{ width: 60, height: 2, background: step > i + 1 ? COLORS.sage : COLORS.sand, marginBottom: 18 }} />}
          </div>
        ))}
      </div>

      {step === 1 && (
        <div>
          {[...new Set(SERVICES.map(s => s.category))].map(cat => (
            <div key={cat} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: COLORS.rose, textTransform: "uppercase", letterSpacing: 2, marginBottom: 8 }}>{cat}</div>
              {SERVICES.filter(s => s.category === cat).map(s => (
                <div key={s.id} onClick={() => { setSelectedService(s); setStep(2); }} style={{ background: COLORS.cardBg, borderRadius: 12, padding: "14px 18px", marginBottom: 8, border: `1.5px solid ${selectedService?.id === s.id ? COLORS.rose : COLORS.sand}`, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: COLORS.dark }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{s.duration} min</div>
                  </div>
                  <div style={{ fontWeight: 700, color: COLORS.sage, fontSize: 16 }}>{formatPrice(s.price)}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}

      {step === 2 && (
        <div>
          <button onClick={() => setStep(1)} style={{ background: "none", border: "none", color: COLORS.rose, cursor: "pointer", fontSize: 13, fontWeight: 600, marginBottom: 16 }}>← Volver</button>
          <div style={{ background: COLORS.roseLight + "44", borderRadius: 12, padding: "12px 16px", marginBottom: 24, fontSize: 14, color: COLORS.dark }}>
            <strong>{selectedService?.name}</strong> · {selectedService?.duration} min · {formatPrice(selectedService?.price)}
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 8, textTransform: "uppercase" }}>Elegí un día</label>
            <input type="date" min={today} value={selectedDate} onChange={e => { setSelectedDate(e.target.value); setSelectedTime(""); }} style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.white, boxSizing: "border-box" }} />
          </div>
          {selectedDate && (
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 8, textTransform: "uppercase" }}>Horario disponible</label>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
                {times.map(t => (
                  <button key={t} disabled={takenTimes.includes(t)} onClick={() => setSelectedTime(t)} style={{ padding: "10px 0", borderRadius: 10, border: `1.5px solid ${selectedTime === t ? COLORS.rose : COLORS.sand}`, background: takenTimes.includes(t) ? COLORS.sand : selectedTime === t ? COLORS.rose : COLORS.white, color: takenTimes.includes(t) ? COLORS.muted : selectedTime === t ? "#fff" : COLORS.text, cursor: takenTimes.includes(t) ? "not-allowed" : "pointer", fontSize: 13, fontWeight: 600, opacity: takenTimes.includes(t) ? .5 : 1 }}>{t}</button>
                ))}
              </div>
            </div>
          )}
          {selectedTime && <button onClick={() => setStep(3)} style={{ width: "100%", marginTop: 24, padding: "13px", borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 14 }}>Continuar →</button>}
        </div>
      )}

      {step === 3 && (
        <div>
          <button onClick={() => setStep(2)} style={{ background: "none", border: "none", color: COLORS.rose, cursor: "pointer", fontSize: 13, fontWeight: 600, marginBottom: 16 }}>← Volver</button>
          <div style={{ display: "grid", gap: 16 }}>
            {[["Nombre completo", "name", "text"], ["Teléfono (WhatsApp)", "phone", "tel"], ["Email", "email", "email"]].map(([label, key, type]) => (
              <div key={key}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>{label}</label>
                <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.white, color: COLORS.dark, boxSizing: "border-box" }} />
              </div>
            ))}
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: COLORS.muted, marginBottom: 6, textTransform: "uppercase" }}>Tipo de piel</label>
              <select value={form.skin_type} onChange={e => setForm(f => ({ ...f, skin_type: e.target.value }))} style={{ width: "100%", padding: "12px 14px", borderRadius: 12, border: `1.5px solid ${COLORS.sand}`, fontSize: 14, background: COLORS.white }}>
                {["Normal", "Seca", "Grasa", "Mixta", "Sensible"].map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div style={{ background: COLORS.cream, borderRadius: 12, padding: 16, marginTop: 20, fontSize: 13 }}>
            <div style={{ fontWeight: 700, color: COLORS.dark, marginBottom: 8 }}>Resumen de tu reserva</div>
            <div style={{ color: COLORS.text }}>{selectedService?.name}</div>
            <div style={{ color: COLORS.muted }}>{new Date(selectedDate + "T12:00").toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" })} a las {selectedTime}</div>
            <div style={{ color: COLORS.sage, fontWeight: 700, marginTop: 4 }}>{formatPrice(selectedService?.price)}</div>
          </div>
          <button onClick={confirm} disabled={!form.name || !form.phone || saving} style={{ width: "100%", marginTop: 20, padding: "14px", borderRadius: 12, background: `linear-gradient(135deg, ${COLORS.rose}, ${COLORS.roseDark})`, border: "none", color: "#fff", cursor: "pointer", fontWeight: 700, fontSize: 15, opacity: (!form.name || !form.phone || saving) ? .6 : 1 }}>
            {saving ? "Guardando..." : "Confirmar reserva ✨"}
          </button>
        </div>
      )}
    </div>
  );
}

// ── App ────────────────────────────────────────────────────────────────────
export default function App() {
  const [active, setActive] = useState("dashboard");
  const [clients, setClients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dbError, setDbError] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [{ data: c, error: ce }, { data: a }, { data: s }] = await Promise.all([
          supabase.from("clients").select("*").order("created_at", { ascending: false }),
          supabase.from("appointments").select("*").order("date", { ascending: true }),
          supabase.from("sessions").select("*"),
        ]);
        if (ce) throw ce;
        setClients(c || []);
        setAppointments(a || []);
        setSessions(s || []);
      } catch (e) {
        console.error(e);
        setDbError(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: COLORS.cream }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 22, color: COLORS.dark, marginBottom: 16 }}>Cargando Studio ✨</div>
        <Spinner />
      </div>
    </div>
  );

  if (dbError) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", background: COLORS.cream }}>
      <div style={{ textAlign: "center", maxWidth: 400, padding: 32 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>⚠️</div>
        <div style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 20, color: COLORS.dark, marginBottom: 12 }}>No se pudo conectar a la base de datos</div>
        <div style={{ color: COLORS.muted, fontSize: 14 }}>Verificá que las variables de entorno de Supabase estén configuradas correctamente en Vercel.</div>
      </div>
    </div>
  );

  const pages = {
    dashboard: <Dashboard clients={clients} appointments={appointments} sessions={sessions} setActive={setActive} />,
    clients: <Clients clients={clients} setClients={setClients} />,
    appointments: <Appointments appointments={appointments} setAppointments={setAppointments} clients={clients} />,
    services: <Services />,
    booking: <PublicBooking appointments={appointments} setAppointments={setAppointments} clients={clients} setClients={setClients} />,
  };

  return (
    <div style={{ fontFamily: "Georgia, 'Times New Roman', serif", background: COLORS.cream, minHeight: "100vh" }}>
      <Sidebar active={active} setActive={setActive} />
      <main style={{ marginLeft: 220, padding: "36px 40px", minHeight: "100vh" }}>
        {pages[active]}
      </main>
    </div>
  );
}
