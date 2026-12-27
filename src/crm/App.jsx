
import React, { useEffect, useState, useCallback } from "react";
import {
  LayoutDashboard,
  Users,
  UserRound,
  Smartphone,
  CalendarDays,
  CheckSquare,
  Wallet,
  LogOut,
  Search,
  Plus,
  RefreshCw,
  UserCheck,
  X,
  ArrowRight,
  AlertTriangle
} from "lucide-react";

import "./style.css";

const API = (
  import.meta.env.VITE_API_URL || "https://mobilebuzz-crm.onrender.com"
).replace(/\/$/, "");

const pages = [
  ["Dashboard", LayoutDashboard],
  ["Leads", Users],
  ["Customers", UserRound],
  ["Repair Orders", Smartphone],
  ["Appointments", CalendarDays],
  ["Tasks", CheckSquare],
  ["Payments", Wallet],
  ["Complaints", AlertTriangle]
];

export default function App() {
  const [token, setToken] = useState(
    localStorage.getItem("mbcrm") || ""
  );

  const [user, setUser] = useState(null);
  const [page, setPage] = useState("Dashboard");
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({});
  const [err, setErr] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [converting, setConverting] = useState(null);

  const api = useCallback(async (path, opts = {}) => {
    const response = await fetch(`${API}${path}`, {
      ...opts,
      headers: {
        "Content-Type": "application/json",
        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),
        ...(opts.headers || {})
      }
    });

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      if (response.status === 401 && path !== "/api/auth/login") {
        localStorage.removeItem("mbcrm");
        setToken("");
        setUser(null);
      }

      throw new Error(
        typeof result.detail === "string"
          ? result.detail
          : "API request failed"
      );
    }

    return result;
  }, [token]);

  const load = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    setErr("");

    try {
      if (page === "Dashboard") {
        const result = await api("/api/dashboard");
        setStats(result);
      } else {
        const endpoints = {
          Leads: "leads",
          Customers: "customers",
          "Repair Orders": "repairs",
          Appointments: "appointments",
          Tasks: "tasks",
          Payments: "payments",
          Complaints: "complaints"
        };

        const result = await api(`/api/${endpoints[page]}`);
        setData(Array.isArray(result) ? result : []);
      }
    } catch (error) {
      setErr(error.message);
    } finally {
      setLoading(false);
    }
  }, [api, page, token]);

  useEffect(() => {
    if (!token) return;

    api("/api/auth/me")
      .then(setUser)
      .catch(() => {
        localStorage.removeItem("mbcrm");
        setToken("");
        setUser(null);
      });
  }, [token, api]);

  useEffect(() => {
    if (token) load();
  }, [token, page, load]);

  async function login(e) {
    e.preventDefault();
    setErr("");

    const form = new FormData(e.currentTarget);

    try {
      const result = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password")
        })
      });

      localStorage.setItem("mbcrm", result.access_token);
      setUser(result.user);
      setToken(result.access_token);
    } catch (error) {
      setErr(error.message);
    }
  }

  async function saveLead(e) {
    e.preventDefault();
    setSaving(true);
    setErr("");

    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    if (!payload.email) payload.email = null;

    try {
      await api("/api/leads/public", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      setModal(false);
      setNotice("Lead created successfully.");
      await load();
    } catch (error) {
      setErr(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function updateLead(id, status) {
    setErr("");

    try {
      await api(`/api/leads/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status })
      });

      setNotice("Lead status updated.");
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  async function updateComplaint(id, patch) {
    setErr("");
    try {
      await api(`/api/complaints/${id}`, {
        method: "PATCH",
        body: JSON.stringify(patch)
      });
      setNotice("Complaint updated.");
      await load();
    } catch (error) {
      setErr(error.message);
    }
  }

  // Convert lead into customer
  async function convertLead(id) {
    const confirmed = window.confirm(
      "Are you sure you want to convert this lead into a customer?"
    );

    if (!confirmed) return;

    setConverting(id);
    setErr("");
    setNotice("");

    try {
      const result = await api(`/api/leads/${id}/convert`, {
        method: "POST"
      });

      setNotice(
        `${result.message}. Customer ID: ${result.customer.id}`
      );

      // Refresh lead list and dashboard counts.
      await load();

    } catch (error) {
      setErr(error.message);
    } finally {
      setConverting(null);
    }
  }

  function logout() {
    localStorage.removeItem("mbcrm");
    setToken("");
    setUser(null);
    setData([]);
    setStats({});
    setPage("Dashboard");
  }

  if (!token) {
    return (
      <div className="login">
        <form onSubmit={login}>
          <h1>◈ MobileBuzz</h1>
          <p>CRM WORKSPACE</p>

          <h2>Welcome back</h2>

          <input
            name="email"
            type="email"
            defaultValue=""
            placeholder="Email"
            required
          />

          <input
            name="password"
            type="password"
            defaultValue=""
            placeholder="Password"
            required
          />

          <button type="submit">Sign in</button>

          {err && <small className="error">{err}</small>}

          <small>
            Development login. Change the seeded password
            before production.
          </small>
        </form>
      </div>
    );
  }

  const filtered = data.filter(item =>
    JSON.stringify(item)
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* Sidebar */}
      <aside>
        <h2>◈ MobileBuzz</h2>
        <p>CRM WORKSPACE</p>

        {pages.map(([name, Icon]) => (
          <button
            key={name}
            className={page === name ? "active" : ""}
            onClick={() => {
              setPage(name);
              setSearch("");
              setErr("");
              setNotice("");
            }}
          >
            <Icon size={18} />
            {name}
          </button>
        ))}

        <footer>
          <span>{user?.name}</span>

          <button onClick={logout} title="Logout">
            <LogOut size={16} />
          </button>
        </footer>
      </aside>

      {/* Main content */}
      <main>

        <header>
          <div>
            <small>MOBILEBUZZ / OPERATIONS</small>
            <h1>{page}</h1>
          </div>

          <button
            className="ghost"
            onClick={load}
            disabled={loading}
            title="Refresh"
          >
            <RefreshCw size={17} />
          </button>
        </header>

        {err && <p className="error">{err}</p>}
        {notice && <p className="success">{notice}</p>}

        {/* Dashboard */}
        {page === "Dashboard" ? (
          <>
            <section className="hero">
              <small>BUSINESS OVERVIEW</small>
              <h2>Welcome back, {user?.name || "Admin"}.</h2>
              <p>Your repair business at a glance.</p>
            </section>

            <div className="stats">
              {[
                ["Total leads", stats.leads],
                ["New enquiries", stats.new_leads],
                ["Customers", stats.customers],
                ["Active repairs", stats.active_repairs],
                [
                  "Revenue",
                  "₹" + Number(stats.revenue || 0).toLocaleString("en-IN")
                ]
              ].map(([label, value]) => (
                <article key={label}>
                  <small>{label}</small>
                  <strong>{value ?? "—"}</strong>
                </article>
              ))}
            </div>

            <section className="box">
              <h3>Lead sources</h3>

              {(stats.lead_sources || []).map(source => (
                <p className="source" key={source.source}>
                  <span>{source.source}</span>
                  <b>{source.count}</b>
                </p>
              ))}

              {!stats.lead_sources?.length && (
                <p className="muted">
                  Your Google, social, WhatsApp and website
                  leads will be reported here.
                </p>
              )}
            </section>
          </>
        ) : (

          /* Other modules */
          <section className="box">

            <div className="bar">
              <div>
                <h3>{page}</h3>
                <small>Manage your {page.toLowerCase()}.</small>
              </div>

              <div className="tools">
                <label>
                  <Search size={16} />

                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search records"
                  />
                </label>

                {page === "Leads" && (
                  <button onClick={() => setModal(true)}>
                    <Plus size={16} />
                    Add lead
                  </button>
                )}
              </div>
            </div>

            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {(page === "Leads"
                      ? ["Name", "Phone", "Device", "Issue", "Source", "Status", "Action"]
                      : page === "Customers"
                      ? ["Name", "Phone", "Email", "Address"]
                      : page === "Repair Orders"
                      ? ["Order", "Customer", "Device", "Service", "Status", "Estimate"]
                      : page === "Tasks"
                      ? ["Task", "Details", "Priority", "Status"]
                      : page === "Payments"
                      ? ["Repair", "Amount", "Method", "Status"]
                      : page === "Complaints"
                      ? ["Reference", "Customer", "Phone", "Category", "Priority", "Status", "Created"]
                      : ["Customer", "Phone", "Service", "Status"]
                    ).map(column => (
                      <th key={column}>{column}</th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filtered.map(item => (
                    <tr key={item.id}>

                      {page === "Leads" && (
                        <>
                          <td>{item.name}</td>
                          <td>{item.phone}</td>
                          <td>{item.brand} {item.model}</td>
                          <td>{item.issue}</td>
                          <td>{item.source}</td>

                          <td>
                            <select
                              value={item.status}
                              disabled={item.status === "converted"}
                              onChange={e =>
                                updateLead(item.id, e.target.value)
                              }
                            >
                              {[
                                "new",
                                "contacted",
                                "qualified",
                                "quoted",
                                "booked",
                                "won",
                                "lost",
                                "converted"
                              ].map(status => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>

                          <td>
                            {item.status === "converted" ? (
                              <span className="success">
                                <UserCheck size={15} />
                                Converted
                              </span>
                            ) : (
                              <button
                                type="button"
                                disabled={converting === item.id}
                                onClick={() => convertLead(item.id)}
                              >
                                <UserCheck size={15} />
                                {converting === item.id
                                  ? "Converting..."
                                  : "Convert"}
                              </button>
                            )}
                          </td>
                        </>
                      )}

                      {page === "Customers" && (
                        <>
                          <td>{item.name}</td>
                          <td>{item.phone}</td>
                          <td>{item.email || "—"}</td>
                          <td>{item.address || "—"}</td>
                        </>
                      )}

                      {page === "Repair Orders" && (
                        <>
                          <td>{item.order_no}</td>
                          <td>{item.customer_id}</td>
                          <td>{item.brand} {item.model}</td>
                          <td>{item.service}</td>
                          <td>{item.status}</td>
                          <td>₹{item.estimate}</td>
                        </>
                      )}

                      {page === "Tasks" && (
                        <>
                          <td>{item.title}</td>
                          <td>{item.description}</td>
                          <td>{item.priority}</td>
                          <td>{item.status}</td>
                        </>
                      )}

                      {page === "Complaints" && (
                        <>
                          <td>{item.complaint_no}</td>
                          <td>{item.customer_name}</td>
                          <td>{item.phone}</td>
                          <td>{item.category}</td>
                          <td>
                            <select
                              value={item.priority || "medium"}
                              onChange={e => updateComplaint(item.id, { priority: e.target.value })}
                            >
                              {["low", "medium", "high", "critical"].map(v => <option key={v} value={v}>{v}</option>)}
                            </select>
                          </td>
                          <td>
                            <select
                              value={item.status || "open"}
                              onChange={e => updateComplaint(item.id, { status: e.target.value })}
                            >
                              {["open", "under_review", "in_progress", "resolved", "rejected"].map(v => <option key={v} value={v}>{v.replaceAll("_", " ")}</option>)}
                            </select>
                          </td>
                          <td>{item.created_at ? new Date(item.created_at).toLocaleDateString() : "—"}</td>
                        </>
                      )}

                      {page === "Payments" && (
                        <>
                          <td>{item.repair_id}</td>
                          <td>₹{item.amount}</td>
                          <td>{item.method}</td>
                          <td>{item.status}</td>
                        </>
                      )}

                      {page === "Appointments" && (
                        <>
                          <td>{item.customer_name}</td>
                          <td>{item.phone}</td>
                          <td>{item.service}</td>
                          <td>{item.status}</td>
                        </>
                      )}

                    </tr>
                  ))}
                </tbody>
              </table>

              {!filtered.length && (
                <p className="muted center">
                  {loading ? "Loading records..." : "No records yet."}
                </p>
              )}
            </div>
          </section>
        )}

        {/* Add lead modal */}
        {modal && (
          <div className="overlay">
            <form className="modal" onSubmit={saveLead}>

              <h2>
                Capture a lead

                <button
                  type="button"
                  className="close"
                  onClick={() => setModal(false)}
                >
                  <X size={18} />
                </button>
              </h2>

              {[
                "name",
                "phone",
                "email",
                "brand",
                "model",
                "issue",
                "campaign"
              ].map(field => (
                <label key={field}>
                  {field}

                  <input
                    name={field}
                    type={field === "email" ? "email" : "text"}
                    required={field === "name" || field === "phone"}
                  />
                </label>
              ))}

              <label>
                Source

                <select name="source">
                  {[
                    "website",
                    "google",
                    "instagram",
                    "facebook",
                    "whatsapp",
                    "referral",
                    "other"
                  ].map(source => (
                    <option key={source} value={source}>
                      {source}
                    </option>
                  ))}
                </select>
              </label>

              <button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save lead"}
              </button>

            </form>
          </div>
        )}

      </main>
    </div>
  );
}
