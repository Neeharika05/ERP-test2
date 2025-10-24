// models/orderModel.js
// -----------------------------
// Mongoose schema for Orders
// -----------------------------

import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
  {
    orderNo: {
      type: Number,
      required: true,
      unique: true,
    },
    clientName: {
      type: String,
      required: true,
    },
    ref: {
      type: String,
    },
    orderDate: {
      type: Date,
      required: true,
    },
    expectationDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Confirm"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
