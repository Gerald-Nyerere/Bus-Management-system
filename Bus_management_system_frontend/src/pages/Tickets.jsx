import { useEffect, useState } from "react";
import api from "../api/axios";

// components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const res = await api.get("/tickets/");
        setTickets(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, []);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950">

      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}
        <Navbar title="Ticket Management" />

        {/* CONTENT */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">

          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">
              Ticket Management
            </h1>

            <p className="text-green-300 mt-2">
              View and download passenger tickets
            </p>
          </div>

          {/* LOADING */}
          {loading ? (
            <div className="text-white animate-pulse">
              Loading tickets...
            </div>
          ) : tickets.length === 0 ? (
            <div className="text-gray-300">
              No tickets found 🎫
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

              {tickets.map((ticket) => (
                <div
                  key={ticket.id}
                  className="bg-white/10 backdrop-blur-2xl
                             border border-white/10
                             rounded-3xl p-6
                             shadow-lg
                             hover:scale-105
                             transition"
                >

                  {/* ICON */}
                  <div className="text-5xl mb-4">
                    🎫
                  </div>

                  {/* TICKET NUMBER */}
                  <h2 className="text-xl font-bold text-white">
                    {ticket.ticket_number}
                  </h2>

                  <p className="text-gray-300 mt-3">
                    Booking ID:
                    <span className="text-green-300 ml-2">
                      #{ticket.booking}
                    </span>
                  </p>

                  <p className="text-gray-300 mt-2">
                    Issued:
                    <span className="text-yellow-300 ml-2">
                      {new Date(ticket.issued_at).toLocaleDateString()}
                    </span>
                  </p>

                  {/* BUTTON */}
                  <button
                    className="
                      mt-6 w-full py-3 rounded-xl font-semibold text-white
                      bg-gradient-to-r from-green-500 via-yellow-400 to-blue-500
                      hover:scale-105 transition
                    "
                  >
                    Download PDF
                  </button>

                </div>
              ))}

            </div>
          )}
        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </div>
  );
}

export default Tickets;