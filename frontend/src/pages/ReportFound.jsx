// pages/ReportFound.jsx - report a found item (uses the shared form)
import ReportItemForm from "../components/ReportItemForm.jsx";

function ReportFound() {
  return (
    <div className="container">
      <div className="page-header">
        <h1>Report a Found Item</h1>
        <p className="muted">Thank you for helping! Private proof details stay hidden from the public.</p>
      </div>
      <ReportItemForm itemType="Found" />
    </div>
  );
}

export default ReportFound;
