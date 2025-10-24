// controllers/orderController.js
// -----------------------------
// Handles business logic for CRUD operations
// -----------------------------

import Order from "../models/orderModel.js";

// Generate next order number
const generateOrderNo = async () => {
  const lastOrder = await Order.findOne().sort({ orderNo: -1 });
  return lastOrder ? lastOrder.orderNo + 1 : 9101; // start from 9101
};

// @desc    Create a new order
// @route   POST /api/orders
export const createOrder = async (req, res) => {
  try {
    const { clientName, ref, orderDate, expectationDate, status } = req.body;

    // Auto-generate order number
    const orderNo = await generateOrderNo();

    const newOrder = await Order.create({
      orderNo,
      clientName,
      ref,
      orderDate,
      expectationDate,
      status,
    });

    res.status(201).json({ success: true, data: newOrder });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get all orders
// @route   GET /api/orders
export const getAllOrders = async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json({ success: true, data: orders });
};

// @desc    Get orders by status
// @route   GET /api/orders/:status
export const getOrdersByStatus = async (req, res) => {
  const { status } = req.params;
  const orders = await Order.find({ status });
  res.json({ success: true, data: orders });
};

// @desc    Update order
// @route   PUT /api/orders/:id
export const updateOrder = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json({ success: true, data: updatedOrder });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete order
// @route   DELETE /api/orders/:id
export const deleteOrder = async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: "Order deleted successfully" });
};
