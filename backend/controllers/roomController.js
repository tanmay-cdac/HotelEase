import { getConnectionObject } from "../config/db.js";

export async function getAllRooms(request, response) {
  try {
    const connection = getConnectionObject();
    const { hotel_id } = request.query;

    let query = "SELECT * FROM rooms";
    const params = [];

    if (hotel_id) {
      query += " WHERE hotel_id = ?";
      params.push(hotel_id);
    }

    const [rows] = await connection.query(query, params);
    response.status(200).send(rows);
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error fetching rooms", error: error.message });
  }
}

export async function getRoomById(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query("SELECT * FROM rooms WHERE id = ?", [request.params.id]);

    if (rows.length === 0) {
      return response.status(404).send({ message: "Room not found" });
    }

    response.status(200).send(rows[0]);
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error fetching room", error: error.message });
  }
}

export async function createRoom(request, response) {
  try {
    const connection = getConnectionObject();
    const { hotel_id, room_number, room_type, price_per_night, is_available } = request.body;

    const [result] = await connection.query("INSERT INTO rooms (hotel_id, room_number, room_type, price_per_night, is_available) VALUES (?, ?, ?, ?, ?)",
      [hotel_id, room_number, room_type, price_per_night, is_available]);

    response.status(201).send({ message: "Room created successfully", roomId: result.insertId });
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error creating room", error: error.message });
  }
}

export async function updateRoom(request, response) {
  try {
    const connection = getConnectionObject();
    const { id } = request.params;

    const [existing] = await connection.query("SELECT * FROM rooms WHERE id = ?", [id]);
    if (existing.length === 0) {
      return response.status(404).send({ message: "Room not found" });
    }

    const oldRoom = existing[0];
    const {
      hotel_id = oldRoom.hotel_id,
      room_number = oldRoom.room_number,
      room_type = oldRoom.room_type,
      price_per_night = oldRoom.price_per_night,
      is_available = oldRoom.is_available,
    } = request.body;

    const [result] = await connection.query(
      `UPDATE rooms 
       SET hotel_id=?, room_number=?, room_type=?, price_per_night=?, is_available=? 
       WHERE id=?`,
      [hotel_id, room_number, room_type, price_per_night, is_available, id]
    );

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Room not found" });
    }

    response.status(200).send({ message: "Room updated successfully" });
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error updating room", error: error.message });
  }
}

export async function deleteRoom(request, response) {
  try {
    const connection = getConnectionObject();
    const [result] = await connection.query("DELETE FROM rooms WHERE id = ?", [request.params.id]);

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Room not found" });
    }

    response.status(200).send({ message: "Room deleted successfully" });
  } catch (error) {
    console.error(error);
    response.status(500).send({ message: "Error deleting room", error: error.message });
  }
}
