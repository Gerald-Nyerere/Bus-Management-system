import { useEffect, useState } from "react";
import api from "../api/axios";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function BookingForm() {
  const [open, setOpen] = useState(false);

  // Trips
  const [trips, setTrips] = useState([]);
  const [selectedTripId, setSelectedTripId] = useState("");

  // Seats
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [bookedSeats, setBookedSeats] = useState([]);

  // Loading
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [loadingBookings, setLoadingBookings] = useState(false);
  const [loading, setLoading] = useState(false);

  // Error
  const [error, setError] = useState("");

  /*
  |--------------------------------------------------------------------------
  | FETCH TRIPS
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoadingTrips(true);
        setError("");

        const res = await api.get("/trips/");

        console.log("TRIPS API RESPONSE:", res.data);

        const tripData = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        setTrips(tripData);

        // Automatically select first trip
        if (tripData.length > 0) {
          setSelectedTripId(String(tripData[0].id));
        }
      } catch (err) {
        console.error("Error fetching trips:", err);

        setError(
          err.response?.data?.detail ||
            "Unable to load trips."
        );
      } finally {
        setLoadingTrips(false);
      }
    };

    fetchTrips();
  }, []);

  /*
  |--------------------------------------------------------------------------
  | SELECTED TRIP
  |--------------------------------------------------------------------------
  */

  const selectedTrip = trips.find(
    (trip) =>
      String(trip.id) === String(selectedTripId)
  );

  /*
  |--------------------------------------------------------------------------
  | BUS INFORMATION
  |--------------------------------------------------------------------------
  |
  | New backend serializer:
  |
  | trip.bus_details = {
  |   id,
  |   bus_name,
  |   plate_number,
  |   capacity,
  |   status
  | }
  |
  | The fallback to trip.bus is kept for compatibility.
  |--------------------------------------------------------------------------
  */

  const currentBus =
    selectedTrip?.bus_details &&
    typeof selectedTrip.bus_details === "object"
      ? selectedTrip.bus_details
      : selectedTrip?.bus &&
        typeof selectedTrip.bus === "object"
      ? selectedTrip.bus
      : null;

  /*
  |--------------------------------------------------------------------------
  | BUS CAPACITY
  |--------------------------------------------------------------------------
  */

  const capacity = Number(
    currentBus?.capacity || 0
  );

  /*
  |--------------------------------------------------------------------------
  | VEHICLE NAME
  |--------------------------------------------------------------------------
  */

  const vehicleName =
    currentBus?.bus_name ||
    currentBus?.name ||
    "Bus";

  /*
  |--------------------------------------------------------------------------
  | VEHICLE PLATE
  |--------------------------------------------------------------------------
  */

  const vehiclePlate =
    currentBus?.plate_number ||
    "No plate number";

  /*
  |--------------------------------------------------------------------------
  | VEHICLE ICON
  |--------------------------------------------------------------------------
  */

  const vehicleIcon =
    capacity <= 23 ? "🚐" : "🚌";

  /*
  |--------------------------------------------------------------------------
  | SEAT LAYOUT
  |--------------------------------------------------------------------------
  */

  const seatLayout =
    capacity <= 23 ? "2+1" : "2+2";

  /*
  |--------------------------------------------------------------------------
  | FETCH BOOKED SEATS
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    const fetchBookedSeats = async () => {
      if (!selectedTripId) {
        setBookedSeats([]);
        return;
      }

      try {
        setLoadingBookings(true);

        const res = await api.get(
          `/bookings/?trip=${selectedTripId}`
        );

        console.log(
          "BOOKINGS API RESPONSE:",
          res.data
        );

        const bookingData = Array.isArray(res.data)
          ? res.data
          : res.data.results || [];

        const seats = bookingData
          .filter(
            (booking) =>
              booking.status === "confirmed"
          )
          .map((booking) =>
            Number(booking.seat_number)
          );

        setBookedSeats(seats);
      } catch (err) {
        console.error(
          "Error fetching booked seats:",
          err
        );

        /*
         * We don't block the booking page if
         * fetching booked seats fails.
         *
         * The backend will still protect
         * against duplicate bookings.
         */

        setBookedSeats([]);
      } finally {
        setLoadingBookings(false);
      }
    };

    fetchBookedSeats();
  }, [selectedTripId]);

  /*
  |--------------------------------------------------------------------------
  | CHANGE TRIP
  |--------------------------------------------------------------------------
  */

  const changeTrip = (tripId) => {
    setSelectedTripId(String(tripId));

    // Clear selected seat
    setSelectedSeat(null);

    // Clear previous error
    setError("");
  };

  /*
  |--------------------------------------------------------------------------
  | CHECK IF SEAT IS BOOKED
  |--------------------------------------------------------------------------
  */

  const isSeatBooked = (seatNumber) => {
    return bookedSeats.includes(seatNumber);
  };

  /*
  |--------------------------------------------------------------------------
  | BOOK SEAT
  |--------------------------------------------------------------------------
  */

  const handleBooking = async () => {
    if (!selectedTripId) {
      alert("Please select a trip.");
      return;
    }

    if (!selectedSeat) {
      alert("Please select a seat.");
      return;
    }

    if (!currentBus) {
      alert("This trip has no bus assigned.");
      return;
    }

    if (capacity <= 0) {
      alert(
        "This bus does not have a valid seat capacity."
      );
      return;
    }

    if (selectedSeat > capacity) {
      alert("Invalid seat number.");
      return;
    }

    if (isSeatBooked(selectedSeat)) {
      alert("This seat is already booked.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      /*
      IMPORTANT:

      The Booking backend expects:

      {
        trip: selectedTripId,
        seat_number: selectedSeat
      }

      Passenger is automatically added
      by Django using request.user.
      */

      const response = await api.post(
        "/bookings/",
        {
          trip: selectedTripId,
          seat_number: selectedSeat,
        }
      );

      console.log(
        "BOOKING SUCCESS:",
        response.data
      );

      alert(
        `Seat ${selectedSeat} booked successfully 🎉`
      );

      /*
       * Add the seat to booked seats immediately
       * so the UI updates without refreshing.
       */

      setBookedSeats((previous) => [
        ...previous,
        selectedSeat,
      ]);

      setSelectedSeat(null);
    } catch (err) {
      console.error("Booking error:", err);

      console.error(
        "Backend response:",
        err.response?.data
      );

      const backendError = err.response?.data;

      if (backendError?.seat_number) {
        const message = Array.isArray(
          backendError.seat_number
        )
          ? backendError.seat_number.join(" ")
          : backendError.seat_number;

        setError(message);
        alert(message);
      } else if (backendError?.trip) {
        const message = Array.isArray(
          backendError.trip
        )
          ? backendError.trip.join(" ")
          : backendError.trip;

        setError(message);
        alert(message);
      } else if (backendError?.detail) {
        setError(backendError.detail);
        alert(backendError.detail);
      } else {
        setError(
          "Booking failed. Please try again."
        );

        alert(
          "Booking failed. Please try again."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  /*
  |--------------------------------------------------------------------------
  | SEAT COMPONENT
  |--------------------------------------------------------------------------
  */

  const Seat = ({ number }) => {
    const isBooked = isSeatBooked(number);
    const isSelected =
      selectedSeat === number;

    return (
      <button
        type="button"
        disabled={isBooked}
        onClick={() => {
          if (!isBooked) {
            setSelectedSeat(number);
            setError("");
          }
        }}
        title={
          isBooked
            ? `Seat ${number} is already booked`
            : `Select seat ${number}`
        }
        className={`
          relative
          w-14
          h-16
          sm:w-16
          sm:h-[72px]
          rounded-xl
          border-2
          flex
          flex-col
          items-center
          justify-center
          font-bold
          transition-all
          duration-200

          ${
            isBooked
              ? `
                bg-red-500/20
                border-red-500
                text-red-400
                cursor-not-allowed
              `
              : isSelected
              ? `
                bg-green-500
                border-green-300
                text-white
                scale-105
                shadow-lg
                shadow-green-500/40
              `
              : `
                bg-slate-800
                border-slate-600
                text-slate-200
                hover:bg-slate-700
                hover:border-green-400
                hover:-translate-y-1
              `
          }
        `}
      >
        {/* SEAT TOP */}

        <div
          className={`
            absolute
            top-1
            w-8
            h-2
            rounded-full

            ${
              isBooked
                ? "bg-red-500/70"
                : isSelected
                ? "bg-green-200"
                : "bg-slate-500"
            }
          `}
        />

        {/* SEAT NUMBER */}

        <div
          className={`
            w-8
            h-8
            mt-2
            rounded-lg
            border
            flex
            items-center
            justify-center

            ${
              isBooked
                ? "bg-red-500/30 border-red-400"
                : isSelected
                ? "bg-green-400 border-green-200"
                : "bg-slate-700 border-slate-500"
            }
          `}
        >
          {isBooked ? (
            <span className="text-sm">
              🔒
            </span>
          ) : (
            <span className="text-xs sm:text-sm">
              {number}
            </span>
          )}
        </div>

        {/* BOOKED LABEL */}

        {isBooked && (
          <span className="absolute -bottom-5 text-[8px] sm:text-[9px] text-red-400 font-bold">
            TAKEN
          </span>
        )}
      </button>
    );
  };

  /*
  |--------------------------------------------------------------------------
  | RENDER SEATS
  |--------------------------------------------------------------------------
  */

  const renderSeats = () => {
    const seats = [];

    for (
      let i = 1;
      i <= capacity;
      i++
    ) {
      seats.push(
        <Seat
          key={i}
          number={i}
        />
      );
    }

    return seats;
  };

  /*
  |--------------------------------------------------------------------------
  | LOADING
  |--------------------------------------------------------------------------
  */

  if (loadingTrips) {
    return (
      <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950">
        <Sidebar
          open={open}
          setOpen={setOpen}
        />

        <div className="flex-1 flex flex-col">
          <Navbar title="Seat Booking" />

          <main className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-4">
                🚍
              </div>

              <p className="text-white text-lg">
                Loading trips...
              </p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  /*
  |--------------------------------------------------------------------------
  | MAIN UI
  |--------------------------------------------------------------------------
  */

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950">
      {/* SIDEBAR */}

      <Sidebar
        open={open}
        setOpen={setOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* NAVBAR */}

        <Navbar title="Seat Booking" />

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {/* HEADER */}

          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Book Your Seat
            </h1>

            <p className="text-green-300 mt-2">
              Select a trip and choose your
              preferred seat.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {/* ERROR */}

            {error && (
              <div className="mb-6 rounded-2xl bg-red-500/10 border border-red-500/30 p-4">
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    ⚠️
                  </span>

                  <p className="text-red-400">
                    {error}
                  </p>
                </div>
              </div>
            )}

            {/* SELECT TRIP */}

            <div className="mb-8">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-white">
                  Select Trip
                </h2>

                <p className="text-sm text-slate-400 mt-1">
                  Choose the trip you want to
                  book.
                </p>
              </div>

              {trips.length === 0 ? (
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-3">
                    🚍
                  </div>

                  <p className="text-white font-semibold">
                    No trips available
                  </p>

                  <p className="text-slate-400 text-sm mt-2">
                    Please check back later.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {trips.map((trip) => {
                    const active =
                      String(trip.id) ===
                      String(selectedTripId);

                    /*
                     * Get bus information from
                     * bus_details.
                     */

                    const tripBus =
                      trip.bus_details &&
                      typeof trip.bus_details ===
                        "object"
                        ? trip.bus_details
                        : trip.bus &&
                          typeof trip.bus ===
                            "object"
                        ? trip.bus
                        : null;

                    return (
                      <button
                        key={trip.id}
                        type="button"
                        onClick={() =>
                          changeTrip(trip.id)
                        }
                        className={`
                          text-left
                          p-5
                          rounded-2xl
                          border
                          transition-all
                          duration-200

                          ${
                            active
                              ? `
                                bg-green-500/20
                                border-green-400
                                shadow-lg
                                shadow-green-500/10
                                scale-[1.02]
                              `
                              : `
                                bg-white/5
                                border-white/10
                                hover:bg-white/10
                                hover:border-green-500/40
                              `
                          }
                        `}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-3xl">
                            🚍
                          </span>

                          {active && (
                            <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                              Selected
                            </span>
                          )}
                        </div>

                        {/* ROUTE */}

                        <h3 className="text-white font-bold mt-4">
                          {trip.route?.origin ||
                            "Origin"}

                          {" → "}

                          {trip.route?.destination ||
                            "Destination"}
                        </h3>

                        {/* BUS */}

                        <p className="text-slate-400 text-sm mt-2">
                          Bus:{" "}
                          <span className="text-white">
                            {tripBus?.bus_name ||
                              tripBus?.name ||
                              tripBus?.plate_number ||
                              "Bus"}
                          </span>
                        </p>

                        {/* PLATE */}

                        {tripBus?.plate_number && (
                          <p className="text-slate-400 text-sm mt-1">
                            Plate:{" "}
                            <span className="text-white">
                              {
                                tripBus.plate_number
                              }
                            </span>
                          </p>
                        )}

                        {/* CAPACITY */}

                        <p className="text-green-400 text-sm font-semibold mt-2">
                          {tripBus?.capacity ||
                            0}{" "}
                          Seats
                        </p>

                        {/* DEPARTURE */}

                        <p className="text-slate-400 text-sm mt-2">
                          Departure:{" "}
                          <span className="text-white">
                            {trip.departure_time ||
                              "N/A"}
                          </span>
                        </p>

                        {/* STATUS */}

                        <div className="mt-3">
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-500/20 text-blue-300">
                            {trip.status ||
                              "Scheduled"}
                          </span>
                        </div>

                        {/* TRIP ID */}

                        <p className="text-xs text-slate-500 mt-4">
                          Trip ID: #{trip.id}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* BOOKING CARD */}

            {selectedTrip && currentBus ? (
              <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 md:p-8 shadow-2xl">
                {/* VEHICLE HEADER */}

                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-green-500/20 border border-green-400/30 flex items-center justify-center text-3xl">
                      {vehicleIcon}
                    </div>

                    <div>
                      <h2 className="text-xl font-bold text-white">
                        {vehicleName}
                      </h2>

                      <p className="text-slate-400 text-sm">
                        {vehiclePlate}
                      </p>
                    </div>
                  </div>

                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-slate-500">
                      CAPACITY
                    </p>

                    <p className="text-2xl font-bold text-green-400">
                      {capacity}
                    </p>
                  </div>
                </div>

                {/* ROUTE */}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-black/20 border border-white/10 rounded-2xl p-4">
                    <p className="text-xs text-slate-500 uppercase">
                      From
                    </p>

                    <p className="text-white font-semibold mt-1">
                      {selectedTrip.route
                        ?.origin ||
                        "Origin"}
                    </p>
                  </div>

                  <div className="bg-black/20 border border-white/10 rounded-2xl p-4">
                    <p className="text-xs text-slate-500 uppercase">
                      To
                    </p>

                    <p className="text-white font-semibold mt-1">
                      {selectedTrip.route
                        ?.destination ||
                        "Destination"}
                    </p>
                  </div>
                </div>

                {/* SEAT MAP */}

                <div className="max-w-xl mx-auto">
                  <div className="rounded-[2rem] border border-white/10 bg-slate-950/90 p-5 sm:p-7 shadow-inner">
                    {/* FRONT */}

                    <div className="text-center mb-8">
                      <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500">
                        Front of Vehicle
                      </span>
                    </div>

                    {/* DRIVER */}

                    <div className="mb-8 flex justify-center">
                      <div className="px-5 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold">
                        🚘 DRIVER
                      </div>
                    </div>

                    {/* LOADING BOOKINGS */}

                    {loadingBookings ? (
                      <div className="text-center py-10">
                        <p className="text-slate-400">
                          Loading seat
                          availability...
                        </p>
                      </div>
                    ) : capacity > 0 ? (
                      <div
                        className={`
                          grid
                          gap-4
                          max-w-md
                          mx-auto

                          ${
                            seatLayout ===
                            "2+1"
                              ? "grid-cols-3"
                              : "grid-cols-4"
                          }
                        `}
                      >
                        {renderSeats()}
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <p className="text-red-400">
                          Bus capacity is not
                          available.
                        </p>
                      </div>
                    )}

                    {/* BACK */}

                    <div className="mt-10 pt-5 border-t border-dashed border-slate-700 text-center">
                      <span className="text-xs uppercase tracking-widest text-slate-500">
                        Back of Vehicle
                      </span>
                    </div>
                  </div>
                </div>

                {/* LEGEND */}

                <div className="flex flex-wrap justify-center gap-5 mt-8 text-sm">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="w-4 h-4 rounded-md bg-slate-700 border border-slate-500" />
                    Available
                  </div>

                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="w-4 h-4 rounded-md bg-green-500 border border-green-300" />
                    Selected
                  </div>

                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="w-4 h-4 rounded-md bg-red-500/30 border border-red-500 flex items-center justify-center text-[8px]">
                      🔒
                    </span>
                    Booked
                  </div>
                </div>

                {/* CONFIRMATION */}

                <div className="mt-8 rounded-2xl bg-black/20 border border-white/10 p-5">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-5">
                    <div>
                      <p className="text-sm text-slate-400">
                        Selected Seat
                      </p>

                      <p className="text-2xl font-bold text-white mt-1">
                        {selectedSeat
                          ? `Seat ${selectedSeat}`
                          : "None"}
                      </p>

                      <p className="text-xs text-slate-500 mt-1">
                        {vehicleName} •{" "}
                        {capacity} Seats
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={
                        handleBooking
                      }
                      disabled={
                        !selectedSeat ||
                        loading ||
                        !selectedTripId ||
                        capacity <= 0
                      }
                      className={`
                        w-full
                        sm:w-auto
                        px-8
                        py-3
                        rounded-xl
                        font-semibold
                        transition-all

                        ${
                          !selectedSeat ||
                          loading ||
                          !selectedTripId ||
                          capacity <= 0
                            ? `
                              bg-slate-700
                              text-slate-500
                              cursor-not-allowed
                            `
                            : `
                              bg-gradient-to-r
                              from-green-500
                              via-emerald-500
                              to-blue-500
                              text-white
                              hover:scale-105
                              shadow-lg
                              shadow-green-500/20
                            `
                        }
                      `}
                    >
                      {loading
                        ? "Booking..."
                        : "Confirm Booking"}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white/10 border border-white/10 rounded-3xl p-10 text-center">
                <div className="text-5xl mb-4">
                  🚍
                </div>

                <h2 className="text-xl font-bold text-white">
                  Select a Trip
                </h2>

                <p className="text-slate-400 mt-2">
                  Select a trip above to view
                  available seats.
                </p>
              </div>
            )}
          </div>

          <Footer />
        </main>
      </div>
    </div>
  );
}

export default BookingForm;