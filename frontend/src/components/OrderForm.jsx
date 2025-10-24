// OrderForm.jsx
// -----------------------------
// Form to create new orders
// -----------------------------
import { useState, useContext } from "react";
import { OrderContext } from "../context/OrderContext";

export default function OrderForm() {
  const { createOrder } = useContext(OrderContext);

  const [formData, setFormData] = useState({
    clientName: "",
    ref: "",
    orderDate: "",
    expectationDate: "",
    status: "Pending",
  });

  // handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    createOrder(formData);
    setFormData({
      clientName: "",
      ref: "",
      orderDate: "",
      expectationDate: "",
      status: "Pending",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mb-6">
      <h3 className="font-semibold text-lg mb-3">Create Order</h3>

      <div className="grid grid-cols-3 gap-4">
        <input
          type="text"
          name="clientName"
          placeholder="Client Name"
          value={formData.clientName}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="ref"
          placeholder="Order Reference"
          value={formData.ref}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="Pending">Pending</option>
          <option value="Confirm">Confirm</option>
        </select>

        <input
          type="date"
          name="orderDate"
          value={formData.orderDate}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="date"
          name="expectationDate"
          value={formData.expectationDate}
          onChange={handleChange}
          className="border p-2 rounded"
        />
      </div>

      <div className="flex gap-3 mt-4">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Create
        </button>
        <button
          type="button"
          onClick={() =>
            setFormData({
              clientName: "",
              ref: "",
              orderDate: "",
              expectationDate: "",
              status: "Pending",
            })
          }
          className="bg-gray-400 text-white px-4 py-2 rounded"
        >
          Reset
        </button>
      </div>
    </form>
  );
}

