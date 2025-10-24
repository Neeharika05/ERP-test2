import OrderTable from "../components/OrderTable";

export default function Pending() {
  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Pending Orders</h1>
      <OrderTable filter="Pending" />
    </div>
  );
}
