// routes/orderRoutes.js
// -----------------------------
// Defines API endpoints for orders
// -----------------------------

import express from "express";
import {
  createOrder,
  getAllOrders,
  getOrdersByStatus,
  updateOrder,
  deleteOrder,
} from "../controllers/orderController.js";

const router = express.Router();

router.route("/").get(getAllOrders).post(createOrder);
router.route("/:status").get(getOrdersByStatus);
router.route("/:id").put(updateOrder).delete(deleteOrder);

export default router;
