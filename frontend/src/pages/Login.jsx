import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const result = await login(form);

  if (result.success) {
  alert("Login successful!");

  const storedUser = localStorage.getItem("user");
  let userObj = null;
  try {
    userObj = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;
  } catch (err) {
    console.error("Invalid user JSON:", err);
  }

  if (userObj?.role === "admin") {
    navigate("/admin/dashboard", { replace: true });
  } else {
    navigate("/home", { replace: true });
  }
}
 else {
    alert(`${result.message}`);
  }
};

return (
    <div className="container mt-5 col-md-4">
      <h3 className="text-center mb-4">Login</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" name="email" onChange={handleChange} required/>
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" name="password" onChange={handleChange} required/>
        </div>
        <button className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;
