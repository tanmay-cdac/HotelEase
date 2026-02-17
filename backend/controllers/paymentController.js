import Stripe from "stripe";
import dotenv from "dotenv";
import { getConnectionObject } from "../config/db.js";

dotenv.config();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function createPaymentIntent(request, response) {
  try {
    const connection = getConnectionObject();
    const { booking_id, method } = request.body;

    if (!booking_id || !method) {
      return response.status(400).send({ message: "Booking ID and payment method are required" });
    }

    const [bookingRows] = await connection.query("SELECT total_price FROM bookings WHERE id = ?", [booking_id]);

    if (bookingRows.length === 0) {
      return response.status(404).send({ message: "Booking not found" });
    }

    const total_price = bookingRows[0].total_price;

    if (method === "stripe") {
      const paymentIntent = await stripe.paymentIntents.create({amount: Math.round(total_price * 100), currency: "inr", payment_method_types: ["card"]});

      const [result] = await connection.query(
        "INSERT INTO payments (booking_id, amount, method, payment_status, transaction_id) VALUES (?, ?, 'stripe', 'pending', ?)",
        [booking_id, total_price, paymentIntent.id]
      );

      return response.status(201).send({
        clientSecret: paymentIntent.client_secret,
        paymentId: result.insertId,
        message: "Stripe payment intent created successfully",
      });
    }

    if (method === "cash") {
      const [result] = await connection.query("INSERT INTO payments (booking_id, amount, method, payment_status) VALUES (?, ?, 'cash', 'pending')", [booking_id, total_price]);

      return response.status(201).send({
        paymentId: result.insertId,
        message: "Cash payment created (pending admin confirmation)",
      });
    }

    return response.status(400).send({ message: "Invalid payment method" });
  } catch (error) {
    console.error("Error creating payment intent:", error);
    response.status(500).send({ message: "Error creating payment intent", error: error.message });
  }
}

export async function confirmPayment(request, response) {
  try {
    const connection = getConnectionObject();
    const { paymentId, status } = request.body;

    if (!paymentId || !status) {
      return response.status(400).send({ message: "Payment ID and status are required" });
    }

    const [result] = await connection.query("UPDATE payments SET payment_status = ? WHERE id = ?", [status, paymentId]);

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Payment record not found" });
    }

    if (status === "successful") {
      await connection.query(`UPDATE bookings SET status = 'confirmed' WHERE id = (SELECT booking_id FROM payments WHERE id = ?)`, [paymentId]);
    }
    response.status(200).send({ message: `Payment marked as ${status}` });
  } catch (error) {
    console.error("Error confirming payment:", error);
    response.status(500).send({ message: "Error confirming payment", error: error.message });
  }
}

export async function getAllPayments(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query(
      `SELECT p.*, b.user_id, b.hotel_id, b.room_id 
       FROM payments p 
       JOIN bookings b ON p.booking_id = b.id 
       ORDER BY p.id DESC`
    );

    response.status(200).send(rows);
  } catch (error) {
    console.error("Error fetching payments:", error);
    response.status(500).send({ message: "Error fetching payments", error: error.message });
  }
}

export async function getPaymentById(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query("SELECT * FROM payments WHERE id = ?", [request.params.id]);

    if (rows.length === 0) {
      return response.status(404).send({ message: "Payment not found" });
    }

    response.status(200).send(rows[0]);
  } catch (error) {
    console.error("Error fetching payment:", error);
    response.status(500).send({ message: "Error fetching payment", error: error.message });
  }
}
