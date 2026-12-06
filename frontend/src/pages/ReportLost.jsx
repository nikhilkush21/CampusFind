// pages/ReportLost.jsx - report a lost item (uses the shared form)
import ReportItemForm from "../components/ReportItemForm.jsx";

function ReportLost() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Report a Lost Item</h1>
        <p className="muted">Describe what you lost. Your report gets a unique Report ID.</p>
      </div>
      <ReportItemForm itemType="Lost" />
    </div>
  );
}

export default ReportLost;
