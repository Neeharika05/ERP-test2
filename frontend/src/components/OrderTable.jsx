// OrderTable.jsx
// -----------------------------
// Displays all orders in table format
// -----------------------------
import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";

export default function OrderTable({ filter }) {
  const { orders, updateOrder, deleteOrder } = useContext(OrderContext);

  // Filter data based on status (if given)
  const filteredOrders = filter
    ? orders.filter((o) => o.status === filter)
    : orders;

  return (
    <table className="w-full border-collapse">
      <thead className="bg-gray-100">
        <tr>
          <th>Order No</th>
          <th>Client Name</th>
          <th>Ref</th>
          <th>Order Date</th>
          <th>Expectation Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {filteredOrders.map((order) => (
          <tr key={order._id} className="border-t text-center">
            <td>{order.orderNo}</td>
            <td>{order.clientName}</td>
            <td>{order.ref}</td>
            <td>{new Date(order.orderDate).toLocaleDateString()}</td>
            <td>{new Date(order.expectationDate).toLocaleDateString()}</td>
            <td>{order.status}</td>
            <td className="flex justify-center gap-2">
              <button
                onClick={() =>
                  updateOrder(order._id, {
                    status:
                      order.status === "Pending" ? "Confirm" : "Pending",
                  })
                }
                className="bg-green-500 text-white px-3 py-1 rounded"
              >
                Toggle
              </button>
              <button
                onClick={() => deleteOrder(order._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
