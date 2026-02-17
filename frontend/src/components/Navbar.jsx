import { Link, useNavigate, useLocation } from "react-router-dom";
import useAuth from "../context/useAuth";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import logo from "../assets/logo.png";

const UserNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  window.onpopstate = () => {
    const token = localStorage.getItem("token");
    if (!token && location.pathname !== "/login") {
      navigate("/login", { replace: true });
    }
  };

  return (
    <Navbar expand="lg" className="shadow-sm navbar-custom">
      <Container>
        <Navbar.Brand as={Link} to="/home" className="fw-bold d-flex align-items-center">
          <img
            src={logo}
            alt="HotelEase Logo"
            style={{
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              objectFit: "cover",
              marginRight: "10px",
              border: "2px solid white",
            }}
          />
          <span>HotelEase</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/home">Home</Nav.Link>
            <Nav.Link as={Link} to="/hotels">Hotels</Nav.Link>

            {user ? (
              <>
                <Nav.Link as={Link} to="/bookings">My Bookings</Nav.Link>
                <Button
                  variant="danger"
                  size="sm"
                  className="ms-2"
                  style={{ height: "30px", marginTop: "8px" }}
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
                <Nav.Link as={Link} to="/register">Register</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default UserNavbar;
