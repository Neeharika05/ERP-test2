// src/context/OrderContext.jsx
// -----------------------------
// Global context for managing order state across pages
// -----------------------------
import { createContext, useState, useEffect } from "react";
import api from "../api";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  // Fetch all orders from backend
  const fetchOrders = async () => {
    const res = await api.get("/orders");
    setOrders(res.data.data);
  };

  // Create new order
  const createOrder = async (orderData) => {
    await api.post("/orders", orderData);
    fetchOrders(); // refresh list
  };

  // Update order (status change, etc.)
  const updateOrder = async (id, updatedData) => {
    await api.put(`/orders/${id}`, updatedData);
    fetchOrders();
  };

  // Delete order
  const deleteOrder = async (id) => {
    await api.delete(`/orders/${id}`);
    fetchOrders();
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <OrderContext.Provider
      value={{ orders, createOrder, updateOrder, deleteOrder }}
    >
      {children}
    </OrderContext.Provider>
  );
};
