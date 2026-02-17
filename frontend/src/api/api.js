import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: false,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);
    throw error;
  }
);


// Auth Routes
export const registerUser = (data) => api.post("/auth/register", data);
export const loginUser = (data) => api.post("/auth/login", data);

// Hotel Routes
export const getHotels = () => api.get("/hotels");
export const getHotelById = (id) => api.get(`/hotels/${id}`);
export const createHotel = (data) => api.post("/hotels", data);
export const updateHotel = (id, data) => api.put(`/hotels/${id}`, data);
export const deleteHotel = (id) => api.delete(`/hotels/${id}`);


// Room Routes
export const getRooms = () => api.get("/rooms");
export const getRoomById = (id) => api.get(`/rooms/${id}`);
export const createRoom = (data) => api.post("/rooms", data);
export const updateRoom = (id, data) => api.put(`/rooms/${id}`, data);
export const deleteRoom = (id) => api.delete(`/rooms/${id}`);

// Booking Routes
export const createBooking = (data) => api.post("/bookings", data);
export const getUserBookings = (userId) => api.get(`/bookings/user/${userId}`);
export const getAllBookings = () => api.get("/bookings");
export const cancelBooking = (id) => api.put(`/bookings/cancel/${id}`);
export const updateBookingStatus = (id, status) => api.put(`/bookings/status/${id}`, { status });


// Payment Routes
export const createPaymentIntent = (data) => api.post("/payments/create", data);
export const confirmPayment = (data) => api.put("/payments/confirm", data);
export const getAllPayments = () => api.get("/payments");
export const getPaymentById = (id) => api.get(`/payments/${id}`);

export default api;
