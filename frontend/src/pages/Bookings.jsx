import { useEffect, useState, useCallback } from "react";
import { Table, Badge, Button } from "react-bootstrap";
import useAuth from "../context/useAuth";
import { getUserBookings, cancelBooking } from "../api/api";

const Bookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  const fetchBookings = useCallback(async () => {
    try {
      const res = await getUserBookings(user.id);
      setBookings(res.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  }, [user?.id]);

  useEffect(() => {
    if (user) fetchBookings();
  }, [user, fetchBookings]);

  const handleCancel = async (id) => {
    if (window.confirm("Cancel this booking?")) {
      await cancelBooking(id);
      fetchBookings();
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4 text-center fw-bold text-primary">My Bookings</h3>

      {bookings.length > 0 ? (
        <div className="table-responsive shadow-sm rounded">
          <Table hover striped bordered className="align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>Room</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td>{b.room_id}</td>
                  <td>{new Date(b.check_in).toLocaleDateString()}</td>
                  <td>{new Date(b.check_out).toLocaleDateString()}</td>
                  <td>₹{b.total_price}</td>
                  <td>
                    <Badge bg={b.status === "confirmed" ? "success" : b.status === "pending" ? "warning" : "danger"}
                      text={b.status === "pending" ? "dark" : "light"}>
                      {b.status}
                    </Badge>
                  </td>
                  <td>
                    {b.status === "pending" && (
                      <Button variant="danger" size="sm" onClick={() => handleCancel(b.id)}>
                        Cancel
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <p className="text-center text-muted mt-5">
          No bookings yet. Start exploring our hotels!
        </p>
      )}
    </div>
  );
};

export default Bookings;
