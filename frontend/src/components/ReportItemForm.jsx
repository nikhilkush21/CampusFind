// components/ReportItemForm.jsx - one form used for BOTH lost and found reports
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api.js";

const emptyForm = {
  itemName: "", category: "", description: "", date: "", time: "",
  location: "", building: "", department: "", privateDetails: "", contactInfo: "",
};

function ReportItemForm({ itemType }) {       // "Lost" or "Found"
  const navigate = useNavigate();
  const isLost = itemType === "Lost";

  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    api.get("/items/categories").then((res) => setCategories(res.data.categories));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB");
      e.target.value = "";
      return;
    }
    if (preview) URL.revokeObjectURL(preview);
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const removeImage = () => {
    if (preview) URL.revokeObjectURL(preview);
    setImage(null);
    setPreview("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // FormData is needed because the report includes an image file
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, value));
      data.append("itemType", itemType);
      if (image) data.append("image", image);

      const res = await api.post("/items", data);
      toast.success(`Report saved! Your Report ID is ${res.data.item.reportId}`, { duration: 6000 });
      navigate("/my-reports");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not submit the report");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="card report-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group"><label>Item Name</label>
          <input name="itemName" value={form.itemName} onChange={handleChange} required /></div>

        <div className="form-group"><label>Item Category</label>
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select a category</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select></div>

        <div className="form-group full"><label>Item Description</label>
          <textarea name="description" rows="3" value={form.description} onChange={handleChange} required /></div>

        <div className="form-group"><label>{isLost ? "Date Lost" : "Date Found"}</label>
          <input name="date" type="date" value={form.date} onChange={handleChange} required /></div>

        <div className="form-group"><label>Approximate Time</label>
          <input name="time" placeholder="e.g. around 11 AM" value={form.time} onChange={handleChange} /></div>

        <div className="form-group"><label>{isLost ? "Location Where Lost" : "Location Found"}</label>
          <input name="location" value={form.location} onChange={handleChange} required /></div>

        <div className="form-group"><label>Building Name</label>
          <input name="building" value={form.building} onChange={handleChange} /></div>

        <div className="form-group"><label>Department</label>
          <input name="department" value={form.department} onChange={handleChange} /></div>

        <div className="form-group full"><label>{isLost ? "Additional Details" : "Additional Information"}</label>
          <textarea name="privateDetails" rows="2" placeholder="Private proof details (ID number, unique marks). Only you and admin can see these." value={form.privateDetails} onChange={handleChange} /></div>

        <div className="form-group full"><label>Contact Information</label>
          <input name="contactInfo" placeholder="Phone or email (private, shared only with admin)" value={form.contactInfo} onChange={handleChange} /></div>

        <div className="form-group full"><label>Item Image (optional)</label>
          <input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleImage} />
          {preview && (
            <div className="image-preview-wrap">
              <img className="image-preview" src={preview} alt="Preview" />
              <button type="button" className="btn btn-danger btn-small" onClick={removeImage}>Remove Image</button>
            </div>
          )}
        </div>
      </div>

      <button className="btn btn-primary full" disabled={submitting}>
        {submitting ? "Saving report..." : `Submit ${isLost ? "Lost" : "Found"} Item Report`}
      </button>
    </form>
  );
}

export default ReportItemForm;
