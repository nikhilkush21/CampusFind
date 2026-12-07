// pages/ItemDetails.jsx - one report, plus the ownership claim form for found items
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { Calendar, MapPin, Hash } from "lucide-react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function ItemDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [showClaim, setShowClaim] = useState(false);
  const [claimForm, setClaimForm] = useState({ ownershipDescription: "", additionalInfo: "" });
  const [proofImage, setProofImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [alreadyClaimed, setAlreadyClaimed] = useState(false);

  useEffect(() => {
    api
      .get(`/items/${id}`)
      .then((res) => setItem(res.data.item))
      .catch(() => setNotFound(true));
  }, [id]);

  useEffect(() => {
    if (!user || !item || item.itemType !== "Found") return;
    api.get("/claims/submitted")
      .then((res) => {
        const found = res.data.claims.some(
          (c) => c.itemId?._id === item._id && c.status === "Pending"
        );
        setAlreadyClaimed(found);
      })
      .catch(() => {});
  }, [user, item]);

  if (notFound) {
    return (
      <div className="container page-empty">
        <h2>Item not found</h2>
        <Link to="/">Go back home</Link>
      </div>
    );
  }
  if (!item) return <div className="loading">Loading...</div>;

  // Is the logged-in user the person who reported this item?
  const isOwnReport = user && String(item.reportedBy?._id) === String(user._id);

  const handleClaimChange = (e) => setClaimForm({ ...claimForm, [e.target.name]: e.target.value });

  const submitClaim = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // FormData is needed because the claim can include an image
      const data = new FormData();
      data.append("reportId", item.reportId);
      data.append("ownershipDescription", claimForm.ownershipDescription);
      data.append("additionalInfo", claimForm.additionalInfo);
      if (proofImage) data.append("proofImage", proofImage);

      await api.post("/claims", data);
      toast.success("Claim submitted. The finder and admin will review it.");
      setShowClaim(false);
      setAlreadyClaimed(true);
      setClaimForm({ ownershipDescription: "", additionalInfo: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit claim");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="details-layout">
        <div className="card details-image">
          {item.image
            ? <img src={item.image} alt={item.itemName} onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
            : null}
          <span style={{ display: item.image ? "none" : "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>No image</span>
        </div>

        <div className="card details-info">
          <span className={`badge ${item.itemType === "Lost" ? "badge-lost" : "badge-found"}`}>{item.itemType}</span>
          <h1>{item.itemName}</h1>
          <p className="muted">{item.category}</p>

          <p>{item.description}</p>

          <ul className="detail-list">
            <li><Calendar size={16} /> {item.itemType === "Lost" ? "Date lost" : "Date found"}: {new Date(item.date).toLocaleDateString()} {item.time && `at ${item.time}`}</li>
            <li><MapPin size={16} /> Location: {item.location}{item.building ? `, ${item.building}` : ""}</li>
            {item.department && <li>Department: {item.department}</li>}
            <li>Status: <strong>{item.status}</strong></li>
            <li><Hash size={16} /> Report ID: <strong>{item.reportId}</strong></li>
            {item.reportedBy && <li>Reported by: {item.reportedBy.name}</li>}
          </ul>

          <p className="privacy-note">
            For privacy, contact details and proof details are not shown here.
          </p>

          {/* Claim section: only for found items that are still available */}
          {item.itemType === "Found" && item.status === "Available" && (
            <div className="claim-section">
              {!user && (
                <p>
                  <Link to="/login">Login</Link> to claim this item.
                </p>
              )}
              {user && isOwnReport && (
                <p className="muted">This is your own report. You cannot claim it.</p>
              )}
              {user && !isOwnReport && alreadyClaimed && (
                <p className="returned-note" style={{ color: "var(--warning)", background: "var(--warning-soft)", borderColor: "#fde68a" }}>
                  ✓ You have already submitted a claim on this item. It is under review.
                </p>
              )}
              {user && !isOwnReport && !alreadyClaimed && !showClaim && (
                <button className="btn btn-accent" onClick={() => setShowClaim(true)}>
                  Claim This Item
                </button>
              )}

              {user && !isOwnReport && !alreadyClaimed && showClaim && (
                <form className="claim-form" onSubmit={submitClaim}>
                  <h3>Ownership Claim</h3>
                  <div className="form-group">
                    <label>Report ID</label>
                    <input value={item.reportId} disabled />
                  </div>
                  <div className="form-group">
                    <label>Why do you think this item belongs to you?</label>
                    <textarea name="ownershipDescription" rows="3" value={claimForm.ownershipDescription} onChange={handleClaimChange} required />
                  </div>
                  <div className="form-group">
                    <label>Describe a unique identifying feature</label>
                    <textarea name="additionalInfo" rows="2" value={claimForm.additionalInfo} onChange={handleClaimChange} />
                  </div>
                  <div className="form-group">
                    <label>Proof image (optional, JPG/PNG/WEBP, max 5MB)</label>
                    <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setProofImage(e.target.files[0])} />
                  </div>
                  <div className="btn-row">
                    <button className="btn btn-primary" disabled={submitting}>
                      {submitting ? "Submitting..." : "Submit Claim"}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setShowClaim(false)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          )}

          {item.itemType === "Found" && item.status === "Returned" && (
            <p className="returned-note">This item has been returned to its owner.</p>
          )}

          <button className="btn btn-outline" onClick={() => navigate(-1)}>Back</button>
        </div>
      </div>
    </div>
  );
}

export default ItemDetails;
