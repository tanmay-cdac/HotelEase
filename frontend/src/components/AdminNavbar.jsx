import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useEffect } from "react";
import useAuth from "../context/useAuth";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => logout();

  useEffect(() => {
    window.onpopstate = function () {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login", { replace: true });
      }
    };
  }, [navigate]);

  return (
    <nav
      className="navbar navbar-expand-lg navbar-dark px-4"
      style={{
        backgroundColor: "#111827",
        borderBottom: "2px solid #00FFFF",
        boxShadow: "0 2px 8px rgba(0, 255, 255, 0.2)",
      }}
    >
      <Link to="/admin/dashboard" className="navbar-brand d-flex align-items-center">
        <img
          src={logo}
          alt="HotelEase Admin"
          style={{
            width: "45px",
            height: "45px",
            borderRadius: "50%",
            objectFit: "cover",
            border: "2px solid #00FFFF",
            marginRight: "10px",
          }}
        />
        <h5 className="fw-bold mb-0" style={{ color: "#00FFFF" }}>
          HotelEase Admin
        </h5>
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#adminNavbar"
        aria-controls="adminNavbar"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="adminNavbar">
        <ul className="navbar-nav mx-auto">
          <li className="nav-item"><Link to="/admin/dashboard" className="nav-link text-white">Dashboard</Link></li>
          <li className="nav-item"><Link to="/admin/hotels" className="nav-link text-white">Hotels</Link></li>
          <li className="nav-item"><Link to="/admin/rooms" className="nav-link text-white">Rooms</Link></li>
          <li className="nav-item"><Link to="/admin/bookings" className="nav-link text-white">Bookings</Link></li>
          <li className="nav-item"><Link to="/admin/payments" className="nav-link text-white">Payments</Link></li>
        </ul>

        <button
          className="btn fw-bold"
          style={{ backgroundColor: "#FF3B3B", color: "white", border: "none" }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
