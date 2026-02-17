import { getConnectionObject } from "../config/db.js";

export async function getAllHotels(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query("SELECT * FROM hotels");
    response.status(200).send(rows);
  } catch (error) {
    console.error("Error fetching hotels:", error);
    response.status(500).send({ message: "Error fetching hotels", error: error.message });
  }
}

export async function getHotelById(request, response) {
  try {
    const connection = getConnectionObject();
    const [rows] = await connection.query("SELECT * FROM hotels WHERE id = ?", [request.params.id]);

    if (rows.length === 0) {
      return response.status(404).send({ message: "Hotel not found" });
    }

    response.status(200).send(rows[0]);
  } catch (error) {
    console.error("Error fetching hotel:", error);
    response.status(500).send({ message: "Error fetching hotel", error: error.message });
  }
}

export async function createHotel(request, response) {
  try {
    const connection = getConnectionObject();
    const { name, location, description, contact_number } = request.body;

    if (!name || !location || !description || !contact_number) {
      return response.status(400).send({ message: "All fields are required" });
    }

    await connection.query("INSERT INTO hotels (name, location, description, contact_number) VALUES (?, ?, ?, ?)", [name, location, description, contact_number]);
    response.status(201).send({ message: "Hotel added successfully" });
  } catch (error) {
    console.error("Error creating hotel:", error);
    response.status(500).send({ message: "Error creating hotel", error: error.message });
  }
}

export async function updateHotel(request, response) {
  try {
    const connection = getConnectionObject();
    const { id } = request.params;
    const { name, location, description, contact_number } = request.body;

    const [existingHotel] = await connection.query("SELECT * FROM hotels WHERE id = ?", [id]);

    if (existingHotel.length === 0) {
      return response.status(404).send({ message: "Hotel not found" });
    }

    const old = existingHotel[0];
    const updatedHotel = {
      name: name || old.name,
      location: location || old.location,
      description: description || old.description,
      contact_number: contact_number || old.contact_number,
    };

    const [result] = await connection.query("UPDATE hotels SET name = ?, location = ?, description = ?, contact_number = ? WHERE id = ?",
      [updatedHotel.name, updatedHotel.location, updatedHotel.description, updatedHotel.contact_number, id]);

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Hotel not found" });
    }

    response.status(200).send({message: "Hotel updated successfully", updatedHotel});
  } catch (error) {
    console.error("Error updating hotel:", error);
    response.status(500).send({ message: "Error updating hotel", error: error.message });
  }
}

export async function deleteHotel(request, response) {
  try {
    const connection = getConnectionObject();
    const [result] = await connection.query("DELETE FROM hotels WHERE id = ?", [request.params.id]);

    if (result.affectedRows === 0) {
      return response.status(404).send({ message: "Hotel not found" });
    }

    response.status(200).send({ message: "Hotel deleted successfully" });
  } catch (error) {
    console.error("Error deleting hotel:", error);
    response.status(500).send({ message: "Error deleting hotel", error: error.message });
  }
}
