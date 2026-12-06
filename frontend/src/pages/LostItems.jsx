// pages/LostItems.jsx - all active lost-item reports
import ItemBrowser from "../components/ItemBrowser.jsx";

function LostItems() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Lost Items</h1>
        <p className="muted">Items that people have reported as lost on campus.</p>
      </div>
      <ItemBrowser type="Lost" />
    </div>
  );
}

export default LostItems;
