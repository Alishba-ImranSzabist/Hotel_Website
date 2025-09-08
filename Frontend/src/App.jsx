import React, { useContext } from "react";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Home from "./pages/Home";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import AboutUs from "./pages/AboutUs";
import AppLayout from "./AppLayout";
import { UserContext } from "./context/UserContext";
import Dashboard from "./pages/Dashboard";
import UsersList from "./pages/DashboardPages/UsersList";
import { Settings } from "lucide-react";
import CreateRoom from "./pages/DashboardPages/CreateRoom";
import Profile from "./pages/DashboardPages/profile";
import Setting from "./pages/DashboardPages/setting";
import CreateUser from "./pages/DashboardPages/createuser";
import RoomList from "./pages/DashboardPages/RoomList";
import UpdateUser from "./pages/DashboardPages/UpdateUser";
import UpdateRoom from "./pages/DashboardPages/UpdateRoom";
import BookPage from "./pages/BookPage";
import BookingList from "./pages/DashboardPages/BookingList";
import DeleteUser from "./pages/DashboardPages/DeleteUser";
import DeleteRoom from "./pages/DashboardPages/DeleteRoom";
import RoomCard from "./componenets/RoomCard";
import ConfirmedBooking from "./pages/ConfirmedBooking";

export default function App() {
  const { user } = useContext(UserContext);
  // const { role } = user;

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route path="/" element={<Home />} />

            <Route path="aboutus" element={<AboutUs />} />
            <Route path="contact" element={<Contact />} />
            <Route path="feedback" element={<Feedback />} />
            <Route path="RoomCard" element={<RoomCard />} />
            <Route path="/roombooking/:id" element={<BookPage />} />
            <Route path="/ConfirmedBooking" element={<ConfirmedBooking />} />
          </Route>
          <Route
            path="/dashboard"
            element={
              user?.role == "admin" ? <Dashboard /> : <Navigate to={"/"} />
            }
          >
            <Route path="createuser" element={<CreateUser />} />
            <Route path="createroom" element={<CreateRoom />} />
            <Route path="userslist" element={<UsersList />} />
            <Route path="deleteuser/:id" element={<DeleteUser />} />
            <Route path="deleteroom/:id" element={<DeleteRoom />} />

            <Route path="profile" element={<Profile />} />
            <Route path="setting" element={<Setting />} />
            <Route path="roomlist" element={<RoomList />} />
            <Route path="updateuser/:id" element={<UpdateUser />} />
            <Route path="updateroom/:id" element={<UpdateRoom />} />

            <Route path="allbookings" element={<BookingList />} />
          </Route>
          <Route path="/Signup" element={<Signup />} />
          <Route path="/Signin" element={<Signin />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
