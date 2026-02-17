import { getConnectionObject } from "../config/db.js";

export async function createBooking(request, response) {
  try {
    const connection = getConnectionObject();
    const { user_id, hotel_id, room_id, check_in, check_out } = request.body;

    if (!user_id || !hotel_id || !room_id || !check_in || !check_out) {
      return response.status(400).send({ message: "All fields are required" });
    }

    const [roomData] = await connection.query(
      "SELECT price_per_night, is_available FROM rooms WHERE id = ?",
      [room_id]
    );

    if (roomData.length === 0) {
      return response.status(404).send({ message: "Room not found" });
    }

    if (!roomData[0].is_available) {
      return response.status(400).send({ message: "Room is not available" });
    }

    const pricePerNight = roomData[0].price_per_night;
    const checkInDate = new Date(check_in);
    const checkOutDate = new Date(check_out);
    const days =
      Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)) || 1;
    const totalPrice = pricePerNight * (days+1);

    const [result] = await connection.query(
      "INSERT INTO bookings (user_id, hotel_id, room_id, check_in, check_out, total_price) VALUES (?, ?, ?, ?, ?, ?)",
      [user_id, hotel_id, room_id, check_in, check_out, totalPrice]
    );

    await connection.query("UPDATE rooms SET is_available = FALSE WHERE id = ?", [room_id]);

    response.status(201).send({
      message: "Booking created successfully",
      booking_id: result.insertId,
      total_price: totalPrice,
    });
  } catch (err) {
    console.error("Error creating booking:", err);
    response.status(500).send({ message: "Error creating booking", error: err.message });
  }
}

export async function getUserBookings(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query("SELECT * FROM bookings WHERE user_id = ? ORDER BY check_in DESC", [request.params.userId]);
    response.status(200).send(rows);
  } catch (err) {
    console.error("Error fetching user bookings:", err);
    response.status(500).send({ message: "Error fetching bookings", error: err.message });
  }
}

export async function getAllBookings(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query("SELECT * FROM bookings ORDER BY id DESC");
    response.status(200).send(rows);
  } catch (err) {
    console.error("Error fetching all bookings:", err);
    response.status(500).send({ message: "Error fetching bookings", error: err.message });
  }
}

export async function cancelBooking(request, response) {
  try {
    const connection = getConnectionObject();

    const [booking] = await connection.query("SELECT room_id, id FROM bookings WHERE id = ?", [request.params.id]);

    if (booking.length === 0) {
      return response.status(404).send({ message: "Booking not found" });
    }

    const room_id = booking[0].room_id;
    const booking_id = booking[0].id;

    const [result] = await connection.query("UPDATE bookings SET status = 'cancelled' WHERE id = ?", [booking_id]);

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Booking not found" });
    }

    await connection.query("UPDATE payments SET payment_status = 'failed' WHERE booking_id = ? AND payment_status = 'pending'", [booking_id]);

    await connection.query("UPDATE rooms SET is_available = TRUE WHERE id = ?", [room_id]);

    response.status(200).send({message: "Booking cancelled successfully, payment marked as failed"});
  } catch (err) {
    console.error("Error cancelling booking:", err);
    response.status(500).send({
      message: "Error cancelling booking",
      error: err.message,
    });
  }
}



export async function updateBookingStatus(request, response) {
  try {
    const connection = getConnectionObject();
    const { status } = request.body;
    const { id } = request.params;

    const validStatuses = ["pending", "confirmed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return response.status(400).send({ message: "Invalid status value" });
    }

    const [result] = await connection.query("UPDATE bookings SET status = ? WHERE id = ?", [status, id]);

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Booking not found" });
    }

    response.status(200).send({ message: `Booking status updated to '${status}' successfully` });
  } catch (err) {
    console.error("Error updating booking status:", err);
    response.status(500).send({ message: "Error updating booking status", error: err.message });
  }
}

