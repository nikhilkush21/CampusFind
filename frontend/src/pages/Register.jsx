// pages/Register.jsx - registration form with all required university fields
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const emptyForm = {
  name: "", email: "", universityId: "", department: "", course: "",
  semester: "", phone: "", password: "", confirmPassword: "", role: "student",
};

function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post("/auth/register", form);
      login(res.data.token, res.data.user);
      toast.success("Registration successful!");
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page">
      <form className="card auth-card wide" onSubmit={handleSubmit}>
        <h2>Create an Account</h2>
        <p className="muted">Only university email addresses can register.</p>

        <div className="form-grid">
          <div className="form-group"><label>Full Name</label>
            <input name="name" value={form.name} onChange={handleChange} required /></div>
          <div className="form-group"><label>University Email</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} required /></div>
          <div className="form-group"><label>Student ID / Faculty ID</label>
            <input name="universityId" value={form.universityId} onChange={handleChange} required /></div>
          <div className="form-group"><label>Department</label>
            <input name="department" value={form.department} onChange={handleChange} /></div>
          <div className="form-group"><label>Course</label>
            <input name="course" value={form.course} onChange={handleChange} /></div>
          <div className="form-group"><label>Year / Semester</label>
            <input name="semester" value={form.semester} onChange={handleChange} /></div>
          <div className="form-group"><label>Phone Number</label>
            <input name="phone" value={form.phone} onChange={handleChange} /></div>
          <div className="form-group"><label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select></div>
          <div className="form-group"><label>Password</label>
            <input name="password" type="password" value={form.password} onChange={handleChange} required /></div>
          <div className="form-group"><label>Confirm Password</label>
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required /></div>
        </div>

        <button className="btn btn-primary full" disabled={submitting}>
          {submitting ? "Creating account..." : "Register"}
        </button>
        <p className="center">Already registered? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}

export default Register;
