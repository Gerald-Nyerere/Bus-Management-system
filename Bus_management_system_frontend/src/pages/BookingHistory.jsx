import { useEffect, useState } from "react";
import api from "../api/axios";

// components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings/");
        setBookings(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchBookings();
  }, []);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950">

      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}
        <Navbar title="Booking History" />

        {/* CONTENT */}
        <div className="flex-1 p-8 overflow-y-auto">

          <h1 className="text-3xl text-white font-bold mb-8">
            My Bookings
          </h1>

          <div className="grid gap-6">

            {bookings.length === 0 ? (
              <p className="text-gray-300">No bookings found 🚍</p>
            ) : (
              bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white/10 backdrop-blur-2xl border border-white/10
                             rounded-2xl p-6 shadow-lg"
                >
                  <p className="text-white">
                    Booking #{booking.id}
                  </p>

                  <p className="text-green-300">
                    Seat: {booking.seat_number}
                  </p>
                </div>
              ))
            )}

          </div>
        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </div>
  );
}

export default BookingHistory;