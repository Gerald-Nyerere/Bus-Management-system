import { useEffect, useState } from "react";
import api from "../api/axios";

// components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Routes() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const res = await api.get("/routes/");
        setRoutes(res.data);
      } catch (err) {
        console.log("Error fetching routes:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchRoutes();
  }, []);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}
        <Navbar title="Route Management" user="Admin" />

        {/* CONTENT */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto pb-32">

          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">
              🛣️ Route Management
            </h1>

            <p className="text-green-300 text-sm mt-1">
              Manage all travel routes in your transport system
            </p>
          </div>

          {/* LOADING */}
          {loading ? (
            <p className="text-white animate-pulse">Loading routes...</p>
          ) : routes.length === 0 ? (
            <p className="text-gray-300">No routes available 🛣️</p>
          ) : (
            /* GRID */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {routes.map((route) => (
                <div
                  key={route.id}
                  className="bg-white/10 backdrop-blur-2xl border border-white/10
                             rounded-2xl p-6 shadow-lg
                             hover:scale-105 transition duration-300"
                >

                  {/* ICON */}
                  <div className="text-4xl mb-3">🛣️</div>

                  {/* ROUTE */}
                  <h2 className="text-white text-xl font-semibold">
                    {route.origin} → {route.destination}
                  </h2>

                  {/* DETAILS */}
                  <p className="text-gray-300 mt-2">
                    Distance:{" "}
                    <span className="text-white font-medium">
                      {route.distance || "N/A"} km
                    </span>
                  </p>

                  <p className="text-gray-300 mt-1">
                    Fare:{" "}
                    <span className="text-white font-medium">
                      KES {route.fare || "N/A"}
                    </span>
                  </p>

                  {/* STATUS */}
                  <div className="mt-3">
                    <span
                      className={`text-sm font-semibold px-3 py-1 rounded-full
                        ${
                          route.status === "Active"
                            ? "bg-green-500/20 text-green-400"
                            : route.status === "Delayed"
                            ? "bg-yellow-500/20 text-yellow-300"
                            : "bg-red-500/20 text-red-400"
                        }
                      `}
                    >
                      {route.status || "Unknown"}
                    </span>
                  </div>

                  {/* ID */}
                  <div className="mt-5 text-xs text-gray-400">
                    Route ID: #{route.id}
                  </div>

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

export default Routes;