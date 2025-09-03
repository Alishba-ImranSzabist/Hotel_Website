import React from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";
import {
  LogOut,
  Home,
  PlusSquare,
  DoorOpen,
  Users,
  User,
  Settings,
  ClipboardList,
} from "lucide-react";
import axios from "axios"; // Required for API call

const Dashboard = () => {
  const navigate = useNavigate(); // For redirect

  const handleLogout = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/user/logout");
      alert(res.data.message);

      if (res.data.status) {
        localStorage.removeItem("user");
        navigate("/");
      }
    } catch (error) {
      alert("Logout request failed");
      alert(error);
    }
  };

  return (
    <div className="flex h-screen bg-[#F0E8D9]">
      {/* Sidebar */}
      <aside className="w-64 bg-[#FAF3E0] shadow-md p-4 hidden md:block">
        <h2 className="text-2xl font-bold text-[#5C4033] mb-6">MyDashboard</h2>
        <nav className="space-y-4">
          <Link
            to="createuser"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <PlusSquare className="w-5 h-5 mr-2" /> Create User
          </Link>
          <Link
            to="createroom"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <DoorOpen className="w-5 h-5 mr-2" /> Create Room
          </Link>
          <Link
            to="roomlist"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <Home className="w-5 h-5 mr-2" /> Room List
          </Link>
          <Link
            to="userslist"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <Users className="w-5 h-5 mr-2" /> Users List
          </Link>
          <Link
            to="profile"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <User className="w-5 h-5 mr-2" /> Profile
          </Link>
          <Link
            to="setting"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <Settings className="w-5 h-5 mr-2" /> Setting
          </Link>
          <Link
            to="bookinglist"
            className="flex items-center text-[#8B735B] hover:text-amber-800"
          >
            <ClipboardList className="w-5 h-5 mr-2" /> Booking list
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="bg-[#5C4033] shadow-md flex justify-between items-center px-6 py-3">
          <div className="text-xl font-semibold text-[#D2B48C]">Dashboard</div>
          <button
            className="flex items-center text-[#D2B48C] hover:text-amber-800"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-1" /> Logout
          </button>
        </header>

        {/* Page Content */}
        <main className="p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
