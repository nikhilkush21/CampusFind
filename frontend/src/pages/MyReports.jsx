// pages/MyReports.jsx - personal dashboard: my reports, claims, received claims, notifications
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api.js";

const TABS = [
  { key: "reports", label: "My Reports" },
  { key: "submitted", label: "My Submitted Claims" },
  { key: "received", label: "Claims Received" },
  { key: "notifications", label: "Notifications" },
];

function MyReports() {
  const [tab, setTab] = useState("reports");
  const [items, setItems] = useState([]);
  const [submitted, setSubmitted] = useState([]);
  const [received, setReceived] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  // Load all four lists
  const loadAll = () => {
    api.get("/items/mine").then((res) => setItems(res.data.items));
    api.get("/claims/submitted").then((res) => setSubmitted(res.data.claims));
    api.get("/claims/received").then((res) => setReceived(res.data.claims));
    api.get("/notifications").then((res) => setNotifications(res.data.notifications));
  };

  useEffect(() => { loadAll(); }, []);

  // Save edits made to a report
  const saveEdit = async (id) => {
    try {
      await api.put(`/items/${id}`, editForm);   // JSON body (no new image)
      toast.success("Report updated");
      setEditingId(null);
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update report");
    }
  };

  const deleteReport = async (id) => {
    if (!window.confirm("Delete this report? This cannot be undone.")) return;
    try {
      await api.delete(`/items/${id}`);
      toast.success("Report deleted");
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not delete report");
    }
  };

  // Approve or reject a claim on an item I found
  const decide = async (claimId, decision) => {
    try {
      await api.put(`/claims/${claimId}/decision`, { decision });
      toast.success(`Claim ${decision.toLowerCase()}`);
      loadAll();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update claim");
    }
  };

  const markAllRead = async () => {
    await api.put("/notifications/read-all");
    loadAll();
  };

  const markOneRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    loadAll();
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="container">
      <div className="page-header">
        <h1>My Dashboard</h1>
      </div>

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`tab ${tab === t.key ? "active" : ""}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            {t.key === "notifications" && unreadCount > 0 && <span className="count">{unreadCount}</span>}
          </button>
        ))}
      </div>

      {/* MY REPORTS */}
      {tab === "reports" && (
        <div className="list">
          {items.length === 0 && <p className="card empty">You have not reported any items yet. <Link to="/report/lost">Report a lost item</Link></p>}
          {items.map((item) => (
            <div key={item._id} className="card row-card">
              <div className="row-main">
                <span className={`badge ${item.itemType === "Lost" ? "badge-lost" : "badge-found"}`}>{item.itemType}</span>
                <h3>{item.itemName}</h3>
                <p className="muted">Report ID: <strong>{item.reportId}</strong> · Status: <strong>{item.status}</strong></p>
                <p className="muted">{item.location} · {new Date(item.date).toLocaleDateString()}</p>
                {(item.privateDetails || item.contactInfo) && (
                  <p className="privacy-note">Private: {item.privateDetails} {item.contactInfo && `| Contact: ${item.contactInfo}`}</p>
                )}
              </div>

              {editingId === item._id ? (
                <div className="edit-box">
                  <textarea rows="2" placeholder="Description" value={editForm.description ?? item.description}
                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} />
                  <input placeholder="Location" value={editForm.location ?? item.location}
                    onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} />
                  <input placeholder="Building" value={editForm.building ?? item.building}
                    onChange={(e) => setEditForm({ ...editForm, building: e.target.value })} />
                  <input placeholder="Private proof details" value={editForm.privateDetails ?? item.privateDetails}
                    onChange={(e) => setEditForm({ ...editForm, privateDetails: e.target.value })} />
                  <input placeholder="Contact info" value={editForm.contactInfo ?? item.contactInfo}
                    onChange={(e) => setEditForm({ ...editForm, contactInfo: e.target.value })} />
                  <div className="btn-row">
                    <button className="btn btn-primary btn-small" onClick={() => saveEdit(item._id)}>Save</button>
                    <button className="btn btn-outline btn-small" onClick={() => setEditingId(null)}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="btn-col">
                  <Link to={`/items/${item._id}`} className="btn btn-outline btn-small">View</Link>
                  <button className="btn btn-outline btn-small" onClick={() => { setEditingId(item._id); setEditForm({}); }}>Edit</button>
                  {item.status !== "Returned" && (
                    <button className="btn btn-danger btn-small" onClick={() => deleteReport(item._id)}>Delete</button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* CLAIMS I SUBMITTED */}
      {tab === "submitted" && (
        <div className="list">
          {submitted.length === 0 && <p className="card empty">You have not submitted any claims.</p>}
          {submitted.map((c) => (
            <div key={c._id} className="card row-card">
              <div className="row-main">
                <h3>{c.itemId?.itemName || "Item removed"}</h3>
                <p className="muted">Report ID: {c.itemId?.reportId}</p>
                <p>{c.ownershipDescription}</p>
              </div>
              <span className={`status status-${c.status.toLowerCase()}`}>{c.status}</span>
            </div>
          ))}
        </div>
      )}

      {/* CLAIMS RECEIVED ON MY FOUND ITEMS */}
      {tab === "received" && (
        <div className="list">
          {received.length === 0 && <p className="card empty">No one has claimed your found items yet.</p>}
          {received.map((c) => (
            <div key={c._id} className="card row-card">
              <div className="row-main">
                <h3>{c.itemId?.itemName || "Item removed"}</h3>
                <p className="muted">Claimed by {c.claimedBy?.name} ({c.claimedBy?.department || "No department"})</p>
                <p><strong>Ownership reason:</strong> {c.ownershipDescription}</p>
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
      )}

      {/* NOTIFICATIONS */}
      {tab === "notifications" && (
        <div>
          <div className="btn-row end">
            <button className="btn btn-outline btn-small" onClick={markAllRead}>Mark all as read</button>
          </div>
          <div className="list">
            {notifications.length === 0 && <p className="card empty">No notifications yet.</p>}
            {notifications.map((n) => (
              <div key={n._id} className={`card notification ${n.isRead ? "" : "unread"}`} onClick={() => !n.isRead && markOneRead(n._id)}>
                <p>{n.message}</p>
                <small className="muted">{new Date(n.createdAt).toLocaleString()}</small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MyReports;
