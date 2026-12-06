// pages/FoundItems.jsx - all found-item reports (with Claim buttons)
import ItemBrowser from "../components/ItemBrowser.jsx";

function FoundItems() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Found Items</h1>
        <p className="muted">If one of these belongs to you, click "Claim This Item".</p>
      </div>
      <ItemBrowser type="Found" />
    </div>
  );
}

export default FoundItems;
