// Sidebar.jsx
// -----------------------------
// Navigation sidebar for switching between pages
// -----------------------------
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    // <div class="flex min-h-screen">
    <div className="w-60 min-h-screen bg-gray-900 text-white p-4">
      <h2 className="text-2xl font-bold mb-6">Aruwa CRM</h2>
      <nav className="flex flex-col gap-3">
        <Link to="/" className="hover:bg-gray-700 p-2 rounded">
          Orders
        </Link>
        <Link to="/confirm" className="hover:bg-gray-700 p-2 rounded">
          Confirm
        </Link>
        <Link to="/pending" className="hover:bg-gray-700 p-2 rounded">
          Pending
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          Hold
        </Link>
        {/* <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          Complete
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          Cancel
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          In-Production
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          PI
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          PP
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          Packing
        </Link>
        <Link to="/hold" className="hover:bg-gray-700 p-2 rounded">
          Dispatch
        </Link> */}
      </nav>
    </div>
    // </div>/
  );
}
