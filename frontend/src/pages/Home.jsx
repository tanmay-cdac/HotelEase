import { Link } from "react-router-dom";
import useAuth from "../context/useAuth";
import "bootstrap/dist/css/bootstrap.min.css";
import hotel1 from "../assets/hotel_1.png";
import hotel2 from "../assets/hotel_2.png";
import hotel3 from "../assets/hotel_3.png";
import heroImg from "../assets/hero_img.png";

const Home = () => {
  const { user } = useAuth();

  return (
    <div>
      <section
        className="bg-dark text-light text-center py-5"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "90vh",
          position: "relative",
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{ backgroundColor: "rgba(0,0,0,0.3)" }}></div>
        <div className="position-relative container py-5">
          <h1 className="display-4 fw-bold">Welcome to HotelEase</h1>
          <p className="lead mb-4">
            Discover comfort, luxury, and unforgettable stays — all in one place.
          </p>
          <Link to="/hotels" className="btn btn-primary btn-lg px-4 me-3">
            Explore Hotels
          </Link>
          {!user && (
            <Link
              to="/register"
              className="btn btn-outline-light btn-lg px-4 mt-3 mt-md-0"
            >
              Join Now
            </Link>
          )}

        </div>
      </section>

      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-5">Why Choose HotelEase?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <img src={hotel1} alt="Luxury Rooms" className="img-fluid rounded-4 shadow"/>
              <h5 className="mt-3 fw-semibold">Luxury Rooms</h5>
              <p>Experience comfort and elegance with our world-class rooms.</p>
            </div>
            <div className="col-md-4">
              <img src={hotel2} alt="Best Deals" className="img-fluid rounded-4 shadow"/>
              <h5 className="mt-3 fw-semibold">Best Deals</h5>
              <p>Enjoy exclusive offers and affordable prices year-round.</p>
            </div>
            <div className="col-md-4">
              <img src={hotel3} alt="Seamless Booking" className="img-fluid rounded-4 shadow"/>
              <h5 className="mt-3 fw-semibold">Seamless Booking</h5>
              <p>Book your perfect stay in just a few clicks with our easy interface.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-aqua text-light text-center py-5" >
        <div className="container">
          <h2 className="fw-bold mb-3">Ready to plan your next trip?</h2>
          <p className="lead mb-4 fw-semibold">
            Browse top-rated hotels and start your booking journey today.
          </p>
          <Link to="/hotels" className="bg-primary btn btn-light btn-lg px-4 fw-semibold">
            Browse Hotels
          </Link>
        </div>
      </section>

      <footer className="text-dark text-center py-3">
        <p className="mb-0">
          &copy; 2025 HotelEase. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;
