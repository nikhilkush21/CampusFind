// pages/Profile.jsx - show and update the logged-in user's details
import { useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({
    name: user.name || "",
    department: user.department || "",
    course: user.course || "",
    semester: user.semester || "",
    phone: user.phone || "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put("/auth/profile", form);
      setUser(res.data.user);     // update the navbar name and profile
      toast.success("Profile updated");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not update profile");
    }
  };

  return (
    <div className="container">
      <div className="page-header"><h1>My Profile</h1></div>

      <div className="profile-layout">
        <div className="card">
          <h3>Account</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>ID:</strong> {user.universityId}</p>
          <p><strong>Role:</strong> <span className="badge badge-found">{user.role}</span></p>
          <p className="muted">Email and ID cannot be changed.</p>
        </div>

        <form className="card" onSubmit={handleSave}>
          <h3>Edit Details</h3>
          <div className="form-group"><label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} required /></div>
          <div className="form-group"><label>Department</label>
            <input name="department" value={form.department} onChange={handleChange} /></div>
          <div className="form-group"><label>Course</label>
            <input name="course" value={form.course} onChange={handleChange} /></div>
          <div className="form-group"><label>Year / Semester</label>
            <input name="semester" value={form.semester} onChange={handleChange} /></div>
          <div className="form-group"><label>Phone Number</label>
            <input name="phone" value={form.phone} onChange={handleChange} /></div>
          <button className="btn btn-primary">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default Profile;
