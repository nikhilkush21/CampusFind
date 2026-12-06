// pages/AdminDashboard.jsx - admin area with a sidebar (overview, users, reports, claims, categories)
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const SECTIONS = [
  { key: "overview", label: "Overview" },
  { key: "users", label: "User Management" },
  { key: "reports", label: "Report Management" },
  { key: "claims", label: "Claim Management" },
  { key: "categories", label: "Categories" },
];

function AdminDashboard() {
  const [section, setSection] = useState("overview");

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <h3>Admin Panel</h3>
        {SECTIONS.map((s) => (
          <button key={s.key} className={section === s.key ? "active" : ""} onClick={() => setSection(s.key)}>
            {s.label}
          </button>
        ))}
      </aside>

      <section className="admin-content">
        {section === "overview" && <Overview />}
        {section === "users" && <Users />}
        {section === "reports" && <Reports />}
        {section === "claims" && <Claims />}
        {section === "categories" && <Categories />}
      </section>
    </div>
  );
}

// ---------- Overview: statistics and monthly numbers ----------
function Overview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data.stats)).catch(() => toast.error("Could not load stats"));
  }, []);

  if (!stats) return <div className="loading">Loading statistics...</div>;

  const cards = [
    ["Total Users", stats.totalUsers],
    ["Total Lost Reports", stats.totalLost],
    ["Total Found Reports", stats.totalFound],
    ["Total Claims", stats.totalClaims],
    ["Pending Claims", stats.pendingClaims],
    ["Returned Items", stats.returnedItems],
  ];

  return (
    <div>
      <h2>Overview</h2>
      <div className="stats-grid">
        {cards.map(([label, value]) => (
          <div key={label} className="card stat"><h2>{value}</h2><p>{label}</p></div>
        ))}
      </div>

      <h3>Reports per Month</h3>
      <div className="card">
        {stats.monthly.length === 0 ? <p className="muted">No reports yet.</p> : (
          <table className="table">
            <thead><tr><th>Month</th><th>Reports</th></tr></thead>
            <tbody>
              {stats.monthly.map((m) => (
                <tr key={m.month}><td>{MONTHS[m.month - 1]}</td><td>{m.count}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

// ---------- Users: search, view details, block or unblock ----------
function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const loadUsers = () => {
    api.get("/admin/users", { params: search ? { search } : {} })
      .then((res) => setUsers(res.data.users));
  };

  useEffect(() => { loadUsers(); }, [search]); // eslint-disable-line react-hooks/exhaustive-deps

  const viewUser = async (id) => {
    const res = await api.get(`/admin/users/${id}`);
    setSelected(res.data);
  };

  const toggleBlock = async (id) => {
    try {
      const res = await api.put(`/admin/users/${id}/block`);
      toast.success(res.data.message);
      loadUsers();
      if (selected && selected.user._id === id) viewUser(id);
    } catch (err) {
      toast.error(err.response?.data?.message || "Action failed");
    }
  };

  return (
    <div>
      <h2>User Management</h2>
      <input className="admin-search" placeholder="Search by name, email, or ID" value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>ID</th><th>Role</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.universityId}</td>
                <td>{u.role}</td>
                <td>{u.isBlocked ? <span className="status status-rejected">Blocked</span> : "Active"}</td>
                <td className="actions">
                  <button className="btn btn-outline btn-small" onClick={() => viewUser(u._id)}>Details</button>
                  {u.role !== "admin" && (
                    <button className={`btn btn-small ${u.isBlocked ? "btn-primary" : "btn-danger"}`} onClick={() => toggleBlock(u._id)}>
                      {u.isBlocked ? "Unblock" : "Block"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="card user-detail">
          <h3>User Details</h3>
          <p><strong>Name:</strong> {selected.user.name}</p>
          <p><strong>Email:</strong> {selected.user.email}</p>
          <p><strong>ID:</strong> {selected.user.universityId}</p>
          <p><strong>Department:</strong> {selected.user.department || "-"} · <strong>Course:</strong> {selected.user.course || "-"}</p>
          <p><strong>Phone:</strong> {selected.user.phone || "-"}</p>
          <p><strong>Reports made:</strong> {selected.reportCount}</p>
          <p><strong>Joined:</strong> {new Date(selected.user.createdAt).toLocaleDateString()}</p>
          <button className="btn btn-outline btn-small" onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

// ---------- Reports: all lost and found reports, status change, delete fake reports ----------
function Reports() {
  const [items, setItems] = useState([]);
  const [typeFilter, setTypeFilter] = useState("");

  const loadItems = () => {
    api.get("/admin/items", { params: typeFilter ? { itemType: typeFilter } : {} })
      .then((res) => setItems(res.data.items));
  };

  useEffect(() => { loadItems(); }, [typeFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const changeStatus = async (id, status) => {
    try {
      await api.put(`/admin/items/${id}/status`, { status });
      toast.success("Status updated");
      loadItems();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update status");
    }
  };

  const deleteReport = async (id) => {
    if (!window.confirm("Delete this report (fake or spam)? Its claims will also be removed.")) return;
    try {
      await api.delete(`/items/${id}`);
      toast.success("Report deleted");
      loadItems();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete report");
    }
  };

  return (
    <div>
      <h2>Report Management</h2>
      <select className="admin-search" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
        <option value="">All reports</option>
        <option value="Lost">Lost reports</option>
        <option value="Found">Found reports</option>
      </select>

      <div className="card table-wrap">
        <table className="table">
          <thead>
            <tr><th>Report ID</th><th>Item</th><th>Type</th><th>Reporter</th><th>Private Details</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td>{item.reportId}</td>
                <td>{item.itemName}</td>
                <td>{item.itemType}</td>
                <td>{item.reportedBy?.name} <small className="muted">({item.reportedBy?.universityId})</small></td>
                <td className="small-text">{item.privateDetails || "-"}</td>
                <td>
                  <select value={item.status} onChange={(e) => changeStatus(item._id, e.target.value)}>
                    {["Active", "Available", "Matched", "Returned", "Closed"].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td><button className="btn btn-danger btn-small" onClick={() => deleteReport(item._id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------- Claims: review and decide ----------
function Claims() {
  const [claims, setClaims] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");

  const loadClaims = () => {
    api.get("/admin/claims", { params: statusFilter ? { status: statusFilter } : {} })
      .then((res) => setClaims(res.data.claims));
  };

  useEffect(() => { loadClaims(); }, [statusFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const decide = async (id, decision) => {
    try {
      await api.put(`/claims/${id}/decision`, { decision });
      toast.success(`Claim ${decision.toLowerCase()}`);
      loadClaims();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update claim");
    }
  };

  return (
    <div>
      <h2>Claim Management</h2>
      <select className="admin-search" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
        <option value="">All claims</option>
        <option value="Pending">Pending</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>

      <div className="list">
        {claims.length === 0 && <p className="card empty">No claims found.</p>}
        {claims.map((c) => (
          <div key={c._id} className="card row-card">
            <div className="row-main">
              <h3>{c.itemId?.itemName || "Item removed"} <small className="muted">({c.itemId?.reportId})</small></h3>
              <p><strong>Claimed by:</strong> {c.claimedBy?.name} · {c.claimedBy?.email} · {c.claimedBy?.universityId}</p>
              <p><strong>Finder:</strong> {c.finderId?.name}</p>
              <p><strong>Reason:</strong> {c.ownershipDescription}</p>
              {c.additionalInfo && <p><strong>Unique feature:</strong> {c.additionalInfo}</p>}
              {c.proofImage && <a href={c.proofImage} target="_blank" rel="noreferrer">View proof image</a>}
            </div>
            <div className="btn-col">
              <span className={`status status-${c.status.toLowerCase()}`}>{c.status}</span>
              {c.status === "Pending" && (
                <>
                  <button className="btn btn-primary btn-small" onClick={() => decide(c._id, "Approved")}>Approve</button>
                  <button className="btn btn-danger btn-small" onClick={() => decide(c._id, "Rejected")}>Reject</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------- Categories: list of categories (read-only in this version) ----------
function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get("/items/categories").then((res) => setCategories(res.data.categories));
  }, []);

  return (
    <div>
      <h2>Item Categories</h2>
      <p className="muted">Categories are defined in backend/config/categories.js. Edit that file to add or rename one.</p>
      <div className="chip-list">
        {categories.map((c) => <span key={c} className="chip">{c}</span>)}
      </div>
    </div>
  );
}

export default AdminDashboard;
