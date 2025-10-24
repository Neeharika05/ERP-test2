import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Orders from "./pages/OrderPage";
import Confirm from "./pages/ConfirmPage";
import Pending from "./pages/PendingPage";
import { OrderProvider } from "./context/OrderContext";

export default function App() {
  return (
    <OrderProvider>
      <Router>
        <div className="flex">
          <Sidebar />
          <div className="flex-grow bg-gray-50 min-h-screen">
            <Routes>
              <Route path="/" element={<Orders />} />
              <Route path="/confirm" element={<Confirm />} />
              <Route path="/pending" element={<Pending />} />
            </Routes>
          </div>
        </div>
      </Router>
    </OrderProvider>
  );
}
