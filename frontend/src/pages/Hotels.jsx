import { useEffect, useState } from "react";
import useAuth from "../context/useAuth";
import HotelCard from "../components/HotelCard";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import defaultHotelImage from "../assets/default_hotel.png";

const Hotels = () => {
  const { user } = useAuth();
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await api.get("/hotels");
        setHotels(res.data);
      } catch (error) {
        console.error("Error fetching hotels:", error);
      }
    };
    fetchHotels();
  }, []);

  const handleViewRooms = (hotelId) => {
    if (user) {
      navigate(`/rooms/${hotelId}`);
    } else {
      alert("Please login to view rooms.");
    }
  };

  if (hotels.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100"
        style={{background: "linear-gradient(to right, #e0f7fa, #e8f5e9)"}}>
        <h4 className="text-muted">No hotels available yet.</h4>
      </div>
    );
  }

  return (
    <div className="py-5" style={{background: "linear-gradient(to right, #e0f7fa, #e8f5e9)", minHeight: "100vh"}}>
      <div className="container">
        <h2 className="text-center fw-bold mb-4 text-dark">
          Explore Our Hotels
        </h2>
        <div className="row">
          {hotels.map((hotel) => (
            <div className="col-md-4 mb-4" key={hotel.id}>
              <HotelCard
                hotel={{...hotel, image: defaultHotelImage}}
                onViewRooms={handleViewRooms}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hotels;
