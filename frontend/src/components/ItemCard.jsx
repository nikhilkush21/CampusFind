// components/ItemCard.jsx - one item shown as a card in the lists
import { Link } from "react-router-dom";
import { Calendar, MapPin, User } from "lucide-react";

function ItemCard({ item, showClaim = false }) {
  return (
    <div className="card item-card">
      <div className="item-image">
        {item.image
          ? <img src={item.image} alt={item.itemName} onError={(e) => { e.target.style.display = "none"; e.target.parentElement.querySelector(".no-img").style.display = "flex"; }} />
          : null}
        <span className="no-img" style={{ display: item.image ? "none" : "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%" }}>No image</span>
      </div>

      <div className="item-body">
        <span className={`badge ${item.itemType === "Lost" ? "badge-lost" : "badge-found"}`}>
          {item.itemType}
        </span>
        {item.status !== "Available" && (
          <span className="badge badge-returned">{item.status}</span>
        )}
        <h3>{item.itemName}</h3>
        <p className="muted">{item.category}</p>
        <p className="item-desc">{item.description}</p>

        <p className="meta"><Calendar size={14} /> {new Date(item.date).toLocaleDateString()}</p>
        <p className="meta"><MapPin size={14} /> {item.location}{item.building ? `, ${item.building}` : ""}</p>
        {item.reportedBy && (
          <p className="meta"><User size={14} /> Reported by {item.reportedBy.name}</p>
        )}

        <div className="item-actions">
          <Link to={`/items/${item._id}`} className="btn btn-outline btn-small">View Details</Link>
          {showClaim && (
            <Link to={`/items/${item._id}`} className="btn btn-accent btn-small">Claim This Item</Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default ItemCard;
