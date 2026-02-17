import { Card, Button } from "react-bootstrap";
import defaultRoomImage from "../assets/default_room.png"; 

const RoomCard = ({ room, onBook }) => {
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
        src={room.image || defaultRoomImage}
        alt={`Room ${room.room_number}`}
        style={{
          height: "200px",
          objectFit: "cover",
          borderTopLeftRadius: "15px",
          borderTopRightRadius: "15px",
        }}
        onError={(e) => (e.target.src = defaultRoomImage)}
      />

      <Card.Body>
        <Card.Title className="text-primary fw-bold mb-2">
          Room {room.room_number}
        </Card.Title>
        <Card.Text className="text-muted mb-2">
          🏨 Type: {room.room_type}
        </Card.Text>
        <Card.Text className="mb-2">
          💰 Price: <strong>₹{room.price_per_night}</strong> / night
        </Card.Text>
        <Card.Text>
          Status:{" "}
          {room.is_available ? (
            <span className="text-success fw-semibold">Available</span>
          ) : (
            <span className="text-danger fw-semibold">Unavailable</span>
          )}
        </Card.Text>

        <Button
          variant={room.is_available ? "success" : "secondary"}
          disabled={!room.is_available}
          className="w-100 fw-semibold"
          onClick={() => onBook(room.id)}
        >
          {room.is_available ? "Book Now" : "Not Available"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default RoomCard;
