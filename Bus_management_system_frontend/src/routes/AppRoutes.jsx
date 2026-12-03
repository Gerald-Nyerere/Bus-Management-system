import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "../components/ProtectedRoute";
import BookingHistory from "../pages/BookingHistory";
import BookingForm from "../pages/BookingForm";
import Dashboard from "../pages/Dashboard";
import RoutesPage from "../pages/Routes";
import Register from "../pages/Register";
import Tickets from "../pages/Tickets";
import Profile from "../pages/Profile";
import Login from "../pages/Login";
import Buses from "../pages/Buses";
import Trips from "../pages/Trips";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/bookings" element={<ProtectedRoute> <BookingForm /> </ProtectedRoute> }/>
        <Route path="/tickets" element={<ProtectedRoute> <Tickets /> </ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><BookingHistory /></ProtectedRoute>} />

      </Routes>
    </BrowserRouter>
  );
}