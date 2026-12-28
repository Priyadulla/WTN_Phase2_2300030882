
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Customer
export const registerCustomer = (data) =>
  API.post("/customers/register", data);

export const loginCustomer = (data) =>
  API.post("/customers/login", data);

// Hotel
export const getHotels = () =>
  API.get("/hotels");

export const addHotel = (data) =>
  API.post("/hotels", data);

export const updateHotel = (id, data) =>
  API.put(`/hotels/${id}`, data);

export const deleteHotel = (id) =>
  API.delete(`/hotels/${id}`);

// Room
export const getRooms = (hotelId) =>
  API.get(`/rooms/hotel/${hotelId}`);

export const addRoom = (data) =>
  API.post("/rooms", data);

// Availability
export const searchAvailability = (params) =>
  API.get("/rooms/availability", { params });

// Booking
export const createBooking = (data) =>
  API.post("/bookings", data);

export const getBookingHistory = (customerId) =>
  API.get(`/bookings/customer/${customerId}`);

// Check-in and Check-out
export const checkIn = (id) =>
  API.put(`/bookings/${id}/checkin`);

export const checkOut = (id) =>
  API.put(`/bookings/${id}/checkout`);

// Payment
export const makePayment = (data) =>
  API.post("/payments", data);

// Reviews
export const addReview = (data) =>
  API.post("/reviews", data);

export const getReviews = (hotelId) =>
  API.get(`/reviews/hotel/${hotelId}`);

export default API;
