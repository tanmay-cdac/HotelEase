import { useEffect, useState } from "react";
import { Table, Button, Badge } from "react-bootstrap";
import { getAllPayments, confirmPayment } from "../../api/api";
import useAuth from "../../context/useAuth";

const ManagePayments = () => {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);

  const fetchPayments = async () => {
    try {
      const res = await getAllPayments();
      setPayments(res.data);
    } catch (err) {
      console.error("Error fetching payments:", err);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") fetchPayments();
  }, [user]);

  const handleConfirmPayment = async (id) => {
    if (window.confirm("Mark this cash payment as successful?")) {
      try {
        await confirmPayment({ paymentId: id, status: "successful" });
        alert("Payment marked as successful!");
        fetchPayments();
      } catch (err) {
        console.error("Error confirming payment:", err);
      }
    }
  };

  return (
    <>
      <div className="container mt-4">
        <h3 className="text-info mb-3 text-center fw-bold">Manage Payments</h3>

        <div className="table-responsive shadow-sm rounded">
          <Table hover striped bordered className="align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Booking ID</th>
                <th>User ID</th>
                <th>Hotel ID</th>
                <th>Room ID</th>
                <th>Amount (₹)</th>
                <th>Method</th>
                <th>Status</th>
                <th>Transaction ID</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.booking_id}</td>
                  <td>{p.user_id}</td>
                  <td>{p.hotel_id}</td>
                  <td>{p.room_id}</td>
                  <td>{p.amount}</td>
                  <td>{p.method}</td>
                  <td>
                    <Badge
                      bg={
                        p.payment_status === "successful"
                          ? "success"
                          : p.payment_status === "failed"
                          ? "danger"
                          : "warning"
                      }
                      text={p.payment_status === "pending" ? "dark" : "light"}
                    >
                      {p.payment_status}
                    </Badge>
                  </td>
                  <td>{p.transaction_id || "N/A"}</td>
                  <td>
                    {p.method === "cash" && p.payment_status === "pending" && (
                      <Button variant="success" size="sm" onClick={() => handleConfirmPayment(p.id)}>
                        Mark as Paid
                      </Button>
                    )}
                    {p.method === "stripe" && p.payment_status === "pending" && (
                      <span className="text-muted">Awaiting Stripe</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </div>
    </>
  );
};

export default ManagePayments;
