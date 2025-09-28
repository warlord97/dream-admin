import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <div className="p-6">
          <h2 className="text-2xl font-bold">Welcome to Admin Dashboard</h2>
          <p className="mt-2 text-gray-600">
            Use the sidebar to manage your projects.
          </p>
        </div>
      </div>
    </div>
  );
}
