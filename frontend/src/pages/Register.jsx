import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { register } = useAuth();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!passwordRegex.test(form.password)) {
      newErrors.password = "Password must be at least 8 characters, include an uppercase letter, a number, and a special symbol";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const result = await register(form);

    if (result.success) {
      alert("Registration successful! You can now login.");
      navigate("/login");
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h3 className="text-center mb-4">Register</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Name</label>
          <input type="text" className="form-control" name="name" onChange={handleChange} value={form.name} required/>
        </div>

        <div className="mb-3">
          <label>Email</label>
          <input type="email" className={`form-control ${errors.email ? "is-invalid" : ""}`} name="email" onChange={handleChange} value={form.email} required/>
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input type="password" className={`form-control ${errors.password ? "is-invalid" : ""}`} name="password" onChange={handleChange} value={form.password} required/>
          {errors.password && (
            <div className="invalid-feedback">{errors.password}</div>
          )}
        </div>

        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
};

export default Register;
