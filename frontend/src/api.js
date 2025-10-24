// src/api.js
// -----------------------------
// Axios instance for connecting frontend ↔ backend
// -----------------------------
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // backend URL
});

export default api;
