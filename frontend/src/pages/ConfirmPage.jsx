import OrderTable from "../components/OrderTable";

export default function Confirm() {
  return (
    <div className="p-6 w-full">
      <h1 className="text-2xl font-bold mb-4">Confirm Orders</h1>
      <OrderTable filter="Confirm" />
    </div>
  );
}
