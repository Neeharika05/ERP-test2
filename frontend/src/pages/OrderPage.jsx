import OrderForm from "../components/OrderForm";
import OrderTable from "../components/OrderTable";

export default function Orders() {
  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <OrderForm />
      <OrderTable />
    </div>
  );
}
