import { useEffect, useState } from "react";
import { getAllBookings, updateBookingStatus } from "../../api/api";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await getAllBookings();
      setBookings(res.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id, status) => {
    await updateBookingStatus(id, status);
    fetchBookings();
  };

  return (
    <div className="container mt-5">
      <h3 className="text-center mb-4 text-primary fw-bold">
        Manage Bookings
      </h3>

      <div className="card shadow border-0">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered align-middle text-center">
              <thead className="table-light">
                <tr>
                  <th>ID</th>
                  <th>User ID</th>
                  <th>Room ID</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Total (₹)</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.id}</td>
                    <td>{b.user_id}</td>
                    <td>{b.room_id}</td>
                    <td>{new Date(b.check_in).toLocaleDateString()}</td>
                    <td>{new Date(b.check_out).toLocaleDateString()}</td>

                    <td>₹{b.total_price}</td>
                    <td>
                      <span
                        className={`badge ${
                          b.status === "confirmed"
                            ? "bg-success"
                            : b.status === "cancelled"
                            ? "bg-danger"
                            : "bg-warning text-dark"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td>
                      <select value={b.status} onChange={(e) => handleStatusChange(b.id, e.target.value)}
                        className="form-select form-select-sm border-primary"
                        style={{ width: "130px", margin: "0 auto" }}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {bookings.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-muted py-3">
                      No bookings found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageBookings;
