import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Trips() {
  const navigate = useNavigate();

  // =========================================================
  // TRIPS
  // =========================================================

  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================================================
  // ADD TRIP MODAL
  // =========================================================

  const [showAddTrip, setShowAddTrip] = useState(false);

  // =========================================================
  // FORM DATA
  // =========================================================

  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [tripForm, setTripForm] = useState({
    bus: "",
    route: "",
    driver: "",
    departure_time: "",
    arrival_time: "",
    fare: "",
    status: "scheduled",
  });

  // =========================================================
  // FORM STATE
  // =========================================================

  const [creatingTrip, setCreatingTrip] = useState(false);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  // =========================================================
  // FETCH TRIPS
  // =========================================================

  const fetchTrips = async () => {
    try {
      setLoading(true);

      const response = await api.get("/trips/");

      console.log("TRIPS API RESPONSE:", response.data);

      const tripData = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      setTrips(tripData);
    } catch (error) {
      console.error("Error fetching trips:", error);

      setFormError(
        error.response?.data?.detail ||
          "Unable to load trips."
      );
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // INITIAL LOAD
  // =========================================================

  useEffect(() => {
    fetchTrips();
  }, []);

  // =========================================================
  // FETCH BUSES, ROUTES AND DRIVERS
  // =========================================================

  const fetchFormData = async () => {
    try {
      const [
        busesResponse,
        routesResponse,
        driversResponse,
      ] = await Promise.all([
        api.get("/buses/"),
        api.get("/routes/"),
        api.get("/drivers/"),
      ]);

      console.log(
        "BUSES:",
        busesResponse.data
      );

      console.log(
        "ROUTES:",
        routesResponse.data
      );

      console.log(
        "DRIVERS:",
        driversResponse.data
      );

      const busData = Array.isArray(
        busesResponse.data
      )
        ? busesResponse.data
        : busesResponse.data.results || [];

      const routeData = Array.isArray(
        routesResponse.data
      )
        ? routesResponse.data
        : routesResponse.data.results || [];

      const driverData = Array.isArray(
        driversResponse.data
      )
        ? driversResponse.data
        : driversResponse.data.results || [];

      setBuses(busData);
      setRoutes(routeData);
      setDrivers(driverData);
    } catch (error) {
      console.error(
        "Error loading form data:",
        error
      );

      setFormError(
        "Unable to load buses, routes or drivers."
      );
    }
  };

  // =========================================================
  // OPEN ADD TRIP MODAL
  // =========================================================

  const openAddTripModal = async () => {
    setFormError("");
    setFormSuccess("");

    setTripForm({
      bus: "",
      route: "",
      driver: "",
      departure_time: "",
      arrival_time: "",
      fare: "",
      status: "scheduled",
    });

    setShowAddTrip(true);

    await fetchFormData();
  };

  // =========================================================
  // CLOSE MODAL
  // =========================================================

  const closeAddTripModal = () => {
    if (creatingTrip) {
      return;
    }

    setShowAddTrip(false);

    setFormError("");
    setFormSuccess("");
  };

  // =========================================================
  // FORM CHANGE
  // =========================================================

  const handleTripChange = (event) => {
    const { name, value } = event.target;

    setTripForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setFormError("");
    setFormSuccess("");
  };

  // =========================================================
  // CREATE TRIP
  // =========================================================

  const handleCreateTrip = async (event) => {
    event.preventDefault();

    setFormError("");
    setFormSuccess("");

    // -------------------------------------------------------
    // VALIDATION
    // -------------------------------------------------------

    if (!tripForm.bus) {
      setFormError("Please select a bus.");
      return;
    }

    if (!tripForm.route) {
      setFormError("Please select a route.");
      return;
    }

    if (!tripForm.driver) {
      setFormError("Please select a driver.");
      return;
    }

    if (!tripForm.departure_time) {
      setFormError(
        "Please select the departure time."
      );
      return;
    }

    if (!tripForm.arrival_time) {
      setFormError(
        "Please select the arrival time."
      );
      return;
    }

    if (!tripForm.fare) {
      setFormError("Please enter the fare.");
      return;
    }

    // -------------------------------------------------------
    // CHECK TIME
    // -------------------------------------------------------

    const departure = new Date(
      tripForm.departure_time
    );

    const arrival = new Date(
      tripForm.arrival_time
    );

    if (arrival <= departure) {
      setFormError(
        "Arrival time must be after departure time."
      );
      return;
    }

    // -------------------------------------------------------
    // CHECK FARE
    // -------------------------------------------------------

    if (Number(tripForm.fare) <= 0) {
      setFormError(
        "Fare must be greater than 0."
      );
      return;
    }

    // -------------------------------------------------------
    // CREATE TRIP
    // -------------------------------------------------------

    try {
      setCreatingTrip(true);

      const tripData = {
        bus: Number(tripForm.bus),
        route: Number(tripForm.route),
        driver: Number(tripForm.driver),

        departure_time:
          tripForm.departure_time,

        arrival_time:
          tripForm.arrival_time,

        fare: Number(tripForm.fare),

        status: tripForm.status,
      };

      console.log(
        "================================="
      );

      console.log(
        "CREATING TRIP:"
      );

      console.log(tripData);

      console.log(
        "================================="
      );

      const response = await api.post(
        "/trips/",
        tripData
      );

      console.log(
        "TRIP CREATED:",
        response.data
      );

      setFormSuccess(
        "Trip created successfully!"
      );

      // -----------------------------------------------------
      // RESET FORM
      // -----------------------------------------------------

      setTripForm({
        bus: "",
        route: "",
        driver: "",
        departure_time: "",
        arrival_time: "",
        fare: "",
        status: "scheduled",
      });

      // -----------------------------------------------------
      // REFRESH TRIPS
      // -----------------------------------------------------

      await fetchTrips();

      // -----------------------------------------------------
      // CLOSE AFTER SHORT DELAY
      // -----------------------------------------------------

      setTimeout(() => {
        setShowAddTrip(false);
        setFormSuccess("");
      }, 1000);
    } catch (error) {
      console.error(
        "Error creating trip:",
        error
      );

      console.error(
        "Backend response:",
        error.response?.data
      );

      const backendError =
        error.response?.data;

      let message =
        "Failed to create trip.";

      if (
        typeof backendError ===
        "string"
      ) {
        message = backendError;
      } else if (
        backendError?.detail
      ) {
        message = backendError.detail;
      } else if (backendError) {
        message = Object.entries(
          backendError
        )
          .map(([field, value]) => {
            const text =
              Array.isArray(value)
                ? value.join(" ")
                : value;

            return `${field}: ${text}`;
          })
          .join("\n");
      }

      setFormError(message);
    } finally {
      setCreatingTrip(false);
    }
  };

  // =========================================================
  // BOOK TRIP
  // =========================================================

  const handleBookTrip = (tripId) => {
    navigate(
      `/bookings?trip=${tripId}`
    );
  };

  // =========================================================
  // FORMAT DATE
  // =========================================================

  const formatDateTime = (date) => {
    if (!date) {
      return "N/A";
    }

    try {
      return new Date(date).toLocaleString(
        "en-KE",
        {
          dateStyle: "medium",
          timeStyle: "short",
        }
      );
    } catch {
      return date;
    }
  };

  // =========================================================
  // FORMAT STATUS
  // =========================================================

  const formatStatus = (status) => {
    if (!status) {
      return "Unknown";
    }

    return (
      status.charAt(0).toUpperCase() +
      status.slice(1)
    );
  };

  // =========================================================
  // STATUS STYLE
  // =========================================================

  const getStatusClass = (status) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";

      case "ongoing":
        return "bg-green-500/20 text-green-400 border-green-500/30";

      case "completed":
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";

      case "cancelled":
        return "bg-red-500/20 text-red-400 border-red-500/30";

      default:
        return "bg-slate-500/20 text-slate-400 border-slate-500/30";
    }
  };

  // =========================================================
  // GET BUS INFORMATION
  // =========================================================

  const getBusDetails = (trip) => {
    if (
      trip?.bus_details &&
      typeof trip.bus_details ===
        "object"
    ) {
      return trip.bus_details;
    }

    if (
      trip?.bus &&
      typeof trip.bus === "object"
    ) {
      return trip.bus;
    }

    return null;
  };

  // =========================================================
  // GET ROUTE INFORMATION
  // =========================================================

  const getRouteDetails = (trip) => {
    if (
      trip?.route &&
      typeof trip.route === "object"
    ) {
      return trip.route;
    }

    if (
      trip?.route_details &&
      typeof trip.route_details ===
        "object"
    ) {
      return trip.route_details;
    }

    return null;
  };

  // =========================================================
  // GET DRIVER INFORMATION
  // =========================================================

  const getDriverDetails = (trip) => {
    if (
      trip?.driver &&
      typeof trip.driver === "object"
    ) {
      return trip.driver;
    }

    if (
      trip?.driver_details &&
      typeof trip.driver_details ===
        "object"
    ) {
      return trip.driver_details;
    }

    return null;
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen bg-slate-950 text-white">
          <Sidebar />

          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="animate-spin w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>

              <p className="text-slate-400">
                Loading trips...
              </p>
            </div>
          </main>
        </div>
      </>
    );
  }

  // =========================================================
  // MAIN UI
  // =========================================================

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <Navbar />

      <div className="flex">

        <Sidebar />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">

          {/* =================================================
              HEADER
          ================================================= */}

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                Trips
              </h1>

              <p className="text-slate-400 mt-2">
                Manage bus trips and passenger bookings.
              </p>
            </div>

            <div className="flex gap-3">

              {/* REFRESH */}

              <button
                type="button"
                onClick={fetchTrips}
                className="px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 transition font-semibold"
              >
                🔄 Refresh
              </button>

              {/* ADD TRIP */}

              <button
                type="button"
                onClick={openAddTripModal}
                className="px-5 py-3 rounded-xl bg-green-500 hover:bg-green-600 transition font-semibold shadow-lg shadow-green-500/20"
              >
                + Add Trip
              </button>

            </div>

          </div>

          {/* =================================================
              TRIP COUNT
          ================================================= */}

          <div className="mb-6">

            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800">

              <span className="text-2xl">
                🚌
              </span>

              <div>
                <p className="text-xs text-slate-400">
                  Total Trips
                </p>

                <p className="text-xl font-bold">
                  {trips.length}
                </p>
              </div>

            </div>

          </div>

          {/* =================================================
              EMPTY STATE
          ================================================= */}

          {trips.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">

              <div className="text-6xl mb-4">
                🚌
              </div>

              <h2 className="text-2xl font-bold mb-2">
                No Trips Found
              </h2>

              <p className="text-slate-400 mb-6">
                Create your first trip to start accepting bookings.
              </p>

              <button
                type="button"
                onClick={openAddTripModal}
                className="px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 font-semibold"
              >
                + Create First Trip
              </button>

            </div>
          ) : (

            /* =================================================
               TRIPS GRID
            ================================================= */

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">

              {trips.map((trip, index) => {

                const bus =
                  getBusDetails(trip);

                const route =
                  getRouteDetails(trip);

                const driver =
                  getDriverDetails(trip);

                const capacity =
                  Number(
                    bus?.capacity || 0
                  );

                const canBook =
                  trip.status !==
                    "cancelled" &&
                  trip.status !==
                    "completed" &&
                  bus &&
                  capacity > 0;

                return (
                  <motion.div
                    key={trip.id}
                    initial={{
                      opacity: 0,
                      y: 20,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        index * 0.05,
                    }}
                    className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden hover:border-slate-700 transition"
                  >

                    {/* CARD HEADER */}

                    <div className="p-5 border-b border-slate-800">

                      <div className="flex items-start justify-between gap-4">

                        <div className="flex items-center gap-3">

                          <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-2xl">
                            {capacity <=
                            23
                              ? "🚐"
                              : "🚌"}
                          </div>

                          <div>

                            <h2 className="font-bold text-lg">
                              {bus?.bus_name ||
                                "Bus"}
                            </h2>

                            <p className="text-sm text-slate-400">
                              {bus?.plate_number ||
                                "No plate number"}
                            </p>

                          </div>

                        </div>

                        <span
                          className={`px-3 py-1 rounded-full border text-xs font-semibold ${getStatusClass(
                            trip.status
                          )}`}
                        >
                          {formatStatus(
                            trip.status
                          )}
                        </span>

                      </div>

                    </div>

                    {/* CARD BODY */}

                    <div className="p-5 space-y-5">

                      {/* ROUTE */}

                      <div>

                        <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
                          Route
                        </p>

                        <div className="flex items-center gap-3">

                          <div>
                            <p className="font-semibold">
                              {route?.origin ||
                                "Origin"}
                            </p>
                          </div>

                          <span className="text-green-400">
                            →
                          </span>

                          <div>
                            <p className="font-semibold">
                              {route?.destination ||
                                "Destination"}
                            </p>
                          </div>

                        </div>

                      </div>

                      {/* BUS INFORMATION */}

                      <div className="grid grid-cols-2 gap-3">

                        <div className="rounded-xl bg-slate-800/60 p-3">

                          <p className="text-xs text-slate-500">
                            Capacity
                          </p>

                          <p className="font-semibold mt-1">
                            {capacity > 0
                              ? `${capacity} seats`
                              : "N/A"}
                          </p>

                        </div>

                        <div className="rounded-xl bg-slate-800/60 p-3">

                          <p className="text-xs text-slate-500">
                            Fare
                          </p>

                          <p className="font-semibold mt-1 text-green-400">
                            KES{" "}
                            {Number(
                              trip.fare || 0
                            ).toLocaleString()}
                          </p>

                        </div>

                      </div>

                      {/* DRIVER */}

                      <div>

                        <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">
                          Driver
                        </p>

                        <p className="font-medium">
                          {driver?.first_name ||
                            driver?.user?.first_name ||
                            ""}{" "}
                          {driver?.last_name ||
                            driver?.user?.last_name ||
                            ""}
                        </p>

                      </div>

                      {/* TIMES */}

                      <div className="space-y-3">

                        <div className="flex gap-3">

                          <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            🕐
                          </div>

                          <div>

                            <p className="text-xs text-slate-500">
                              Departure
                            </p>

                            <p className="text-sm font-medium">
                              {formatDateTime(
                                trip.departure_time
                              )}
                            </p>

                          </div>

                        </div>

                        <div className="flex gap-3">

                          <div className="w-9 h-9 rounded-lg bg-purple-500/10 flex items-center justify-center">
                            🕐
                          </div>

                          <div>

                            <p className="text-xs text-slate-500">
                              Arrival
                            </p>

                            <p className="text-sm font-medium">
                              {formatDateTime(
                                trip.arrival_time
                              )}
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>

                    {/* CARD FOOTER */}

                    <div className="p-5 pt-0">

                      <button
                        type="button"
                        disabled={!canBook}
                        onClick={() =>
                          handleBookTrip(
                            trip.id
                          )
                        }
                        className={`w-full py-3 rounded-xl font-semibold transition ${
                          canBook
                            ? "bg-green-500 hover:bg-green-600 text-white"
                            : "bg-slate-800 text-slate-500 cursor-not-allowed"
                        }`}
                      >
                        {trip.status ===
                        "cancelled"
                          ? "Trip Cancelled"
                          : trip.status ===
                            "completed"
                          ? "Trip Completed"
                          : !bus
                          ? "No Bus Assigned"
                          : capacity <= 0
                          ? "No Seat Capacity"
                          : "Book Now"}
                      </button>

                    </div>

                  </motion.div>
                );
              })}

            </div>
          )}

        </main>

      </div>

      {/* =====================================================
          ADD TRIP MODAL
      ===================================================== */}

      <AnimatePresence>

        {showAddTrip && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl"
            >

              {/* MODAL HEADER */}

              <div className="sticky top-0 bg-slate-900 border-b border-slate-800 p-6 flex items-center justify-between">

                <div>

                  <h2 className="text-2xl font-bold">
                    Create New Trip
                  </h2>

                  <p className="text-sm text-slate-400 mt-1">
                    Assign a bus, route and driver.
                  </p>

                </div>

                <button
                  type="button"
                  onClick={
                    closeAddTripModal
                  }
                  disabled={
                    creatingTrip
                  }
                  className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-2xl transition"
                >
                  ×
                </button>

              </div>

              {/* MODAL BODY */}

              <div className="p-6">

                {/* ERROR */}

                {formError && (

                  <div className="mb-5 rounded-xl border border-red-500/30 bg-red-500/10 p-4">

                    <p className="text-red-400 text-sm whitespace-pre-line">
                      {formError}
                    </p>

                  </div>

                )}

                {/* SUCCESS */}

                {formSuccess && (

                  <div className="mb-5 rounded-xl border border-green-500/30 bg-green-500/10 p-4">

                    <p className="text-green-400 text-sm">
                      {formSuccess}
                    </p>

                  </div>

                )}

                <form
                  onSubmit={
                    handleCreateTrip
                  }
                  className="space-y-5"
                >

                  {/* =================================================
                      BUS
                  ================================================= */}

                  <div>

                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Bus
                    </label>

                    <select
                      name="bus"
                      value={
                        tripForm.bus
                      }
                      onChange={
                        handleTripChange
                      }
                      className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-green-500"
                    >

                      <option value="">
                        Select a bus
                      </option>

                      {buses.map(
                        (bus) => (
                          <option
                            key={
                              bus.id
                            }
                            value={
                              bus.id
                            }
                          >
                            {
                              bus.bus_name
                            }{" "}
                            -{" "}
                            {
                              bus.plate_number
                            }{" "}
                            (
                            {
                              bus.capacity
                            }{" "}
                            seats)
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  {/* =================================================
                      ROUTE
                  ================================================= */}

                  <div>

                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Route
                    </label>

                    <select
                      name="route"
                      value={
                        tripForm.route
                      }
                      onChange={
                        handleTripChange
                      }
                      className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-green-500"
                    >

                      <option value="">
                        Select a route
                      </option>

                      {routes.map(
                        (route) => (
                          <option
                            key={
                              route.id
                            }
                            value={
                              route.id
                            }
                          >
                            {
                              route.origin
                            }{" "}
                            →{" "}
                            {
                              route.destination
                            }
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  {/* =================================================
                      DRIVER
                  ================================================= */}

                  <div>

                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Driver
                    </label>

                    <select
                      name="driver"
                      value={
                        tripForm.driver
                      }
                      onChange={
                        handleTripChange
                      }
                      className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-green-500"
                    >

                      <option value="">
                        Select a driver
                      </option>

                      {drivers.map(
                        (driver) => (
                          <option
                            key={
                              driver.id
                            }
                            value={
                              driver.id
                            }
                          >
                            {driver.first_name ||
                              driver.user
                                ?.first_name ||
                              ""}{" "}
                            {driver.last_name ||
                              driver.user
                                ?.last_name ||
                              ""}
                          </option>
                        )
                      )}

                    </select>

                  </div>

                  {/* =================================================
                      DEPARTURE & ARRIVAL
                  ================================================= */}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* DEPARTURE */}

                    <div>

                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Departure Time
                      </label>

                      <input
                        type="datetime-local"
                        name="departure_time"
                        value={
                          tripForm.departure_time
                        }
                        onChange={
                          handleTripChange
                        }
                        className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-green-500"
                      />

                    </div>

                    {/* ARRIVAL */}

                    <div>

                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Arrival Time
                      </label>

                      <input
                        type="datetime-local"
                        name="arrival_time"
                        value={
                          tripForm.arrival_time
                        }
                        onChange={
                          handleTripChange
                        }
                        className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-green-500"
                      />

                    </div>

                  </div>

                  {/* =================================================
                      FARE
                  ================================================= */}

                  <div>

                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Fare (KES)
                    </label>

                    <input
                      type="number"
                      name="fare"
                      min="1"
                      step="0.01"
                      value={
                        tripForm.fare
                      }
                      onChange={
                        handleTripChange
                      }
                      placeholder="e.g. 1500"
                      className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-green-500"
                    />

                  </div>

                  {/* =================================================
                      STATUS
                  ================================================= */}

                  <div>

                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Status
                    </label>

                    <select
                      name="status"
                      value={
                        tripForm.status
                      }
                      onChange={
                        handleTripChange
                      }
                      className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-3 text-white focus:outline-none focus:border-green-500"
                    >

                      <option value="scheduled">
                        Scheduled
                      </option>

                      <option value="ongoing">
                        Ongoing
                      </option>

                      <option value="completed">
                        Completed
                      </option>

                      <option value="cancelled">
                        Cancelled
                      </option>

                    </select>

                  </div>

                  {/* =================================================
                      BUTTONS
                  ================================================= */}

                  <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">

                    <button
                      type="button"
                      onClick={
                        closeAddTripModal
                      }
                      disabled={
                        creatingTrip
                      }
                      className="px-5 py-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition disabled:opacity-50"
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      disabled={
                        creatingTrip
                      }
                      className="px-5 py-3 rounded-xl bg-green-500 hover:bg-green-600 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {creatingTrip
                        ? "Creating Trip..."
                        : "Create Trip"}
                    </button>

                  </div>

                </form>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

      <Footer />

    </div>
  );
}

export default Trips;