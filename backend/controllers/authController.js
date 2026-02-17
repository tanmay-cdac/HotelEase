import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { getConnectionObject } from "../config/db.js";

dotenv.config();

export async function seedAdmin() {
  try {
    const connection = getConnectionObject();
    const [adminExists] = await connection.query("SELECT * FROM users WHERE email = ?", ["admin@hotelease.com"]);

    if (adminExists.length === 0) {
      const hashedPassword = await bcrypt.hash("Admin@123", 10);
      await connection.query("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", ["Admin", "admin@hotelease.com", hashedPassword, "admin"]);
      console.log("Admin seeded successfully");
    } else {
      console.log("Admin already exists");
    }
  } catch (error) {
    console.error("Admin seeding failed:", error.message);
  }
}

export async function register(request, response) {
  try {
    const connection = getConnectionObject();
    const { name, email, password } = request.body;

    if (!name || !email || !password) {
      return response.status(400).send({ message: "All fields are required" });
    }

    const [existingUser] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);

    if (existingUser.length > 0) {
      return response.status(400).send({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await connection.query("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)", [name, email, hashedPassword, "user"]);
    response.status(201).send({ message: "User registered successfully" });
  } catch (error) {
    console.error("Register error:", error);
    response.status(500).send({ message: "Server error", error: error.message });
  }
}

export async function login(request, response) {
  try {
    const connection = getConnectionObject();
    const { email, password } = request.body;

    if (!email || !password) {
      return response.status(400).send({ message: "Email and password are required" });
    }

    const [userRows] = await connection.query("SELECT * FROM users WHERE email = ?", [email]);

    if (userRows.length === 0) {
      return response.status(404).send({ message: "User not found" });
    }

    const user = userRows[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return response.status(401).send({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    response.status(200).send({
      message:
        user.role === "admin"
          ? "Admin login successful"
          : "User login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    response.status(500).send({ message: "Server error", error: error.message });
  }
}

