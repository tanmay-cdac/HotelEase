import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useAuth from "../context/useAuth";
import api, { createBooking, createPaymentIntent, confirmPayment } from "../api/api";
import RoomCard from "../components/RoomCard";
import { Modal, Button, Form } from "react-bootstrap";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const StripePaymentForm = ({ clientSecret, onSuccess }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card: elements.getElement(CardElement),
      },
    });

    if (error) {
      alert(error.message);
    } else if (paymentIntent.status === "succeeded") {
      onSuccess();
    }

    setLoading(false);
  };

  return (
    <Form onSubmit={handlePayment}>
      <CardElement className="border p-3 rounded" />
      <Button type="submit" className="mt-3 w-100" disabled={loading}>
        {loading ? "Processing..." : "Pay Now"}
      </Button>
    </Form>
  );
};

const Rooms = () => {
  const { hotelId } = useParams();
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    check_in: "",
    check_out: "",
    total_price: 0,
  });
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [clientSecret, setClientSecret] = useState("");
  const [paymentId, setPaymentId] = useState(null);


  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get(`/rooms?hotel_id=${hotelId}`);
        setRooms(res.data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };
    fetchRooms();
  }, [hotelId]);

  const handleBookClick = (room) => {
    if (!user) {
      alert("Please log in to book a room!");
      return;
    }
    setSelectedRoom(room);
    setShowModal(true);
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...bookingDetails, [name]: value };

    if (updated.check_in && updated.check_out && selectedRoom) {
      const checkInDate = new Date(updated.check_in);
      const checkOutDate = new Date(updated.check_out);
      const days = Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24))  || 1;
      updated.total_price = (days+1) * selectedRoom.price_per_night;
    }

    setBookingDetails(updated);
  };

  const handleConfirmBooking = async () => {
  const checkIn = new Date(bookingDetails.check_in);
  const checkOut = new Date(bookingDetails.check_out);

  if (checkIn >= checkOut) {
    alert("Check-out date must be after check-in date");
    return;
  }

  const today = new Date();
  if (checkIn < today.setHours(0, 0, 0, 0)) {
    alert("Check-in date cannot be in the past");
    return;
  }

  try {
    const payload = {
      user_id: user.id,
      hotel_id: hotelId,
      room_id: selectedRoom.id,
      check_in: bookingDetails.check_in,
      check_out: bookingDetails.check_out,
    };

    const res = await createBooking(payload);
    const booking_id = res.data.booking_id || res.data.id;

    setShowModal(false);

    if (paymentMethod === "cash") {
      await createPaymentIntent({ booking_id, method: "cash" });
      alert("Booking confirmed! Pay cash at the hotel.");
    } else {
      const paymentRes = await createPaymentIntent({ booking_id, method: "stripe" });
      setClientSecret(paymentRes.data.clientSecret);
      setPaymentId(paymentRes.data.paymentId);
      setShowPayment(true);
    }
  } catch (err) {
    console.error("Error creating booking:", err);
    alert("Error creating booking");
  }
};

const handleStripeSuccess = async () => {
  if (!paymentId) return alert("Missing payment ID!");
  await confirmPayment({ paymentId, status: "successful" });
  alert("Payment successful! Booking confirmed.");
  setShowPayment(false);
};

  return (
    <div className="py-5" style={{background: "linear-gradient(to right, #e0f7fa, #e8f5e9)", minHeight: "100vh"}}>
      <div className="container">
        <h2 className="text-center fw-bold mb-4 text-dark">Available Rooms</h2>
        <div className="row">
          {rooms.map((room) => (
            <div className="col-md-4" key={room.id}>
              <RoomCard room={room} onBook={() => handleBookClick(room)} />
            </div>
          ))}
        </div>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Book Room {selectedRoom?.room_number}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Check-in Date</Form.Label>
              <Form.Control type="date" name="check_in" value={bookingDetails.check_in} onChange={handleDateChange}/>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Check-out Date</Form.Label>
              <Form.Control type="date" name="check_out" value={bookingDetails.check_out} onChange={handleDateChange}/>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Payment Method</Form.Label>
              <Form.Select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="cash">Cash at Hotel</option>
                <option value="stripe">Stripe (Online)</option>
              </Form.Select>
            </Form.Group>
            <Form.Group>
              <Form.Label>Total Price</Form.Label>
              <Form.Control
                type="text"
                value={bookingDetails.total_price ? `₹${bookingDetails.total_price}` : "Select dates to calculate"}
                readOnly
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleConfirmBooking} disabled={!bookingDetails.check_in || !bookingDetails.check_out}>
            Confirm Booking
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showPayment} onHide={() => setShowPayment(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Complete Payment</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Elements stripe={stripePromise}>
            <StripePaymentForm clientSecret={clientSecret} onSuccess={handleStripeSuccess} />
          </Elements>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Rooms;
