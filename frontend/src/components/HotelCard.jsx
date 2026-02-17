import { Card, Button } from "react-bootstrap";

const HotelCard = ({ hotel, onViewRooms }) => {
  return (
    <Card
      className="shadow-sm mb-4 bg-light"
      style={{
        borderRadius: "15px",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
      }}
    >
      <Card.Img
        variant="top"
        src={hotel.image || "https://via.placeholder.com/400x200"}
        alt={hotel.name}
        style={{
          borderTopLeftRadius: "15px",
          borderTopRightRadius: "15px",
          height: "200px",
          objectFit: "cover",
        }}
      />
      <Card.Body>
        <Card.Title className="text-primary fw-bold">{hotel.name}</Card.Title>
        <Card.Text className="text-muted mb-2">
          📍 {hotel.location}
        </Card.Text>
        <Card.Text style={{ fontSize: "0.95rem" }}>
          {hotel.description.length > 80
            ? `${hotel.description.substring(0, 80)}...`
            : hotel.description}
        </Card.Text>
        <Card.Text>
          <strong>📞 Contact:</strong> {hotel.contact_number}
        </Card.Text>
        <Button variant="outline-success" className="w-100 fw-semibold" onClick={() => onViewRooms(hotel.id)}>
          View Rooms
        </Button>
      </Card.Body>
    </Card>
  );
};

export default HotelCard;
