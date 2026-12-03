import { useEffect, useState } from "react";
import api from "../api/axios";
import { motion, AnimatePresence } from "framer-motion";

// Components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Buses() {
  // ==============================
  // BUS LIST STATE
  // ==============================

  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==============================
  // MODAL STATE
  // ==============================

  const [showModal, setShowModal] = useState(false);

  const [addingBus, setAddingBus] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  // ==============================
  // FORM STATE
  // ==============================

  const [formData, setFormData] = useState({
    bus_name: "",
    plate_number: "",
    capacity: "",
    status: "active",
  });

  // ==============================
  // FORM ERRORS
  // ==============================

  const [formErrors, setFormErrors] = useState({});

  // ==============================
  // FETCH BUSES
  // ==============================

  const fetchBuses = async () => {
    try {
      setLoading(true);

      const res = await api.get("/buses/");

      console.log("BUSES API RESPONSE:", res.data);

      // Handle normal array response
      // and DRF pagination response
      const busData = Array.isArray(res.data)
        ? res.data
        : res.data.results || [];

      setBuses(busData);
    } catch (err) {
      console.error("Error fetching buses:", err);

      console.error(
        "Backend response:",
        err.response?.data
      );

      setBuses([]);
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // LOAD BUSES WHEN PAGE OPENS
  // ==============================

  useEffect(() => {
    fetchBuses();
  }, []);

  // ==============================
  // HANDLE INPUT CHANGE
  // ==============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    // Remove error for field when user starts typing
    setFormErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setErrorMessage("");
  };

  // ==============================
  // VALIDATE FORM
  // ==============================

  const validateForm = () => {
    const errors = {};

    // Bus name
    if (!formData.bus_name.trim()) {
      errors.bus_name = "Bus name is required.";
    } else if (formData.bus_name.trim().length < 2) {
      errors.bus_name =
        "Bus name must be at least 2 characters.";
    }

    // Plate number
    if (!formData.plate_number.trim()) {
      errors.plate_number =
        "Plate number is required.";
    } else if (formData.plate_number.trim().length < 3) {
      errors.plate_number =
        "Please enter a valid plate number.";
    }

    // Capacity
    if (!formData.capacity) {
      errors.capacity = "Bus capacity is required.";
    } else if (
      Number(formData.capacity) <= 0
    ) {
      errors.capacity =
        "Capacity must be greater than 0.";
    } else if (
      Number(formData.capacity) > 100
    ) {
      errors.capacity =
        "Capacity cannot be greater than 100.";
    }

    // Status
    if (!formData.status) {
      errors.status = "Please select a status.";
    }

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  // ==============================
  // RESET FORM
  // ==============================

  const resetForm = () => {
    setFormData({
      bus_name: "",
      plate_number: "",
      capacity: "",
      status: "active",
    });

    setFormErrors({});
    setErrorMessage("");
  };

  // ==============================
  // OPEN MODAL
  // ==============================

  const openModal = () => {
    resetForm();

    setSuccessMessage("");

    setShowModal(true);
  };

  // ==============================
  // CLOSE MODAL
  // ==============================

  const closeModal = () => {
    if (addingBus) {
      return;
    }

    setShowModal(false);

    resetForm();
  };

  // ==============================
  // ADD BUS
  // ==============================

  const handleAddBus = async (e) => {
    e.preventDefault();

    // Validate form first
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    setAddingBus(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // Prepare data for Django
      const busData = {
        bus_name: formData.bus_name.trim(),

        plate_number:
          formData.plate_number
            .trim()
            .toUpperCase(),

        capacity: Number(formData.capacity),

        status: formData.status,
      };

      console.log(
        "BUS DATA BEING SENT:",
        busData
      );

      // POST request
      const response = await api.post(
        "/buses/",
        busData
      );

      console.log(
        "BUS CREATED SUCCESSFULLY:",
        response.data
      );

      // Success message
      setSuccessMessage(
        "Bus added successfully! 🚌"
      );

      // Close modal
      setShowModal(false);

      // Reset form
      resetForm();

      // Automatically refresh buses
      await fetchBuses();

      // Remove success message after a few seconds
      setTimeout(() => {
        setSuccessMessage("");
      }, 4000);

    } catch (err) {
      console.error(
        "Error adding bus:",
        err
      );

      console.error(
        "Backend response:",
        err.response?.data
      );

      const backendError =
        err.response?.data;

      let message =
        "Failed to add bus. Please try again.";

      // Django/DRF validation errors
      if (
        backendError &&
        typeof backendError === "object"
      ) {
        const backendErrors = {};

        Object.entries(
          backendError
        ).forEach(
          ([field, value]) => {
            const errorText = Array.isArray(
              value
            )
              ? value.join(" ")
              : String(value);

            backendErrors[field] =
              errorText;
          }
        );

        // Show field errors
        setFormErrors(
          backendErrors
        );

        // General message
        if (
          backendErrors.plate_number
        ) {
          message =
            backendErrors.plate_number;
        } else if (
          backendErrors.bus_name
        ) {
          message =
            backendErrors.bus_name;
        } else if (
          backendErrors.capacity
        ) {
          message =
            backendErrors.capacity;
        } else if (
          backendErrors.detail
        ) {
          message =
            backendErrors.detail;
        }
      }

      setErrorMessage(message);

    } finally {
      setAddingBus(false);
    }
  };

  // ==============================
  // ANIMATIONS
  // ==============================

  const container = {
    hidden: {
      opacity: 0,
    },

    show: {
      opacity: 1,

      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 25,
      scale: 0.95,
    },

    show: {
      opacity: 1,
      y: 0,
      scale: 1,

      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  // ==============================
  // JSX
  // ==============================

  return (
    <div
      className="
        min-h-screen
        flex
        bg-gradient-to-br
        from-slate-950
        via-green-950
        to-indigo-950
      "
    >

      {/* ==========================
          SIDEBAR
      =========================== */}

      <Sidebar />

      {/* ==========================
          MAIN AREA
      =========================== */}

      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}

        <Navbar
          title="Bus Management"
          user="Admin"
        />

        {/* ==========================
            CONTENT
        =========================== */}

        <motion.div
          className="
            flex-1
            p-4
            md:p-8
            overflow-y-auto
            pb-32
          "
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.6,
          }}
        >

          {/* ==========================
              HEADER
          =========================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.4,
            }}
            className="
              mb-8
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-4
            "
          >

            <div>
              <h1
                className="
                  text-3xl
                  font-bold
                  text-white
                "
              >
                🚌 Bus Management
              </h1>

              <p
                className="
                  text-green-300
                  text-sm
                  mt-1
                "
              >
                View, manage and monitor all
                buses in your transport system
              </p>
            </div>

            {/* ADD BUS BUTTON */}

            <motion.button
              type="button"
              onClick={openModal}
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                bg-green-500
                hover:bg-green-400
                text-white
                font-semibold
                px-5
                py-3
                rounded-xl
                shadow-lg
                shadow-green-500/20
                transition
                flex
                items-center
                justify-center
                gap-2
              "
            >
              <span className="text-xl">
                +
              </span>

              Add Bus
            </motion.button>

          </motion.div>

          {/* ==========================
              SUCCESS MESSAGE
          =========================== */}

          <AnimatePresence>
            {successMessage && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                }}
                className="
                  mb-6
                  bg-green-500/20
                  border
                  border-green-500/40
                  text-green-300
                  px-4
                  py-3
                  rounded-xl
                "
              >
                ✅ {successMessage}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ==========================
              LOADING STATE
          =========================== */}

          {loading ? (

            <div
              className="
                flex
                items-center
                gap-3
                text-white
              "
            >
              <div
                className="
                  w-5
                  h-5
                  border-2
                  border-green-400
                  border-t-transparent
                  rounded-full
                  animate-spin
                "
              ></div>

              Loading buses...
            </div>

          ) : buses.length === 0 ? (

            /* ==========================
               EMPTY STATE
            =========================== */

            <div
              className="
                bg-white/10
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-8
                text-center
              "
            >

              <div className="text-5xl mb-4">
                🚌
              </div>

              <h2
                className="
                  text-xl
                  font-semibold
                  text-white
                "
              >
                No buses found
              </h2>

              <p
                className="
                  text-gray-400
                  mt-2
                "
              >
                There are currently no buses
                registered in the system.
              </p>

              <button
                type="button"
                onClick={openModal}
                className="
                  mt-5
                  bg-green-500
                  hover:bg-green-400
                  text-white
                  font-semibold
                  px-5
                  py-2.5
                  rounded-xl
                  transition
                "
              >
                + Add Your First Bus
              </button>

            </div>

          ) : (

            /* ==========================
               BUS GRID
            =========================== */

            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-6
              "
            >

              {buses.map((bus) => {

                const busName =
                  bus.bus_name ||
                  bus.plate_number ||
                  "Unnamed Bus";

                const plateNumber =
                  bus.plate_number ||
                  "No plate number";

                const capacity =
                  bus.capacity ?? "N/A";

                const status =
                  bus.status || "unknown";

                return (

                  <motion.div
                    key={bus.id}
                    variants={item}
                    whileHover={{
                      scale: 1.05,

                      boxShadow:
                        "0px 10px 30px rgba(0,255,150,0.15)",
                    }}
                    className="
                      bg-white/10
                      backdrop-blur-2xl
                      border
                      border-white/10
                      rounded-2xl
                      p-6
                      shadow-lg
                      transition
                    "
                  >

                    {/* ICON */}

                    <div
                      className="
                        text-4xl
                        mb-3
                      "
                    >
                      🚌
                    </div>

                    {/* BUS NAME */}

                    <h2
                      className="
                        text-white
                        text-xl
                        font-semibold
                      "
                    >
                      {busName}
                    </h2>

                    {/* PLATE NUMBER */}

                    <p
                      className="
                        text-gray-300
                        mt-2
                      "
                    >
                      Plate Number:{" "}

                      <span
                        className="
                          text-white
                          font-medium
                        "
                      >
                        {plateNumber}
                      </span>
                    </p>

                    {/* CAPACITY */}

                    <p
                      className="
                        text-gray-300
                        mt-2
                      "
                    >
                      Capacity:{" "}

                      <span
                        className="
                          text-white
                          font-medium
                        "
                      >
                        {capacity}
                      </span>

                      {capacity !== "N/A" && (
                        <span
                          className="
                            text-gray-400
                            ml-1
                          "
                        >
                          seats
                        </span>
                      )}
                    </p>

                    {/* STATUS */}

                    <div className="mt-3">

                      <span
                        className={`
                          text-sm
                          font-semibold
                          px-3
                          py-1
                          rounded-full

                          ${
                            status === "active"
                              ? `
                                bg-green-500/20
                                text-green-400
                              `
                              : status ===
                                "maintenance"
                              ? `
                                bg-yellow-500/20
                                text-yellow-300
                              `
                              : status ===
                                "inactive"
                              ? `
                                bg-red-500/20
                                text-red-400
                              `
                              : `
                                bg-gray-500/20
                                text-gray-300
                              `
                          }
                        `}
                      >
                        {status
                          .charAt(0)
                          .toUpperCase() +
                          status.slice(1)}
                      </span>

                    </div>

                    {/* BUS ID */}

                    <div
                      className="
                        mt-5
                        text-xs
                        text-gray-400
                      "
                    >
                      Bus ID: #{bus.id}
                    </div>

                  </motion.div>
                );
              })}

            </motion.div>
          )}

        </motion.div>

        {/* ==========================
            FOOTER
        =========================== */}

        <Footer />

      </div>

      {/* ==============================
          ADD BUS MODAL
      =============================== */}

      <AnimatePresence>

        {showModal && (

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
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              p-4
              bg-black/70
              backdrop-blur-sm
            "
            onClick={closeModal}
          >

            {/* MODAL */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.9,
                y: 30,
              }}
              transition={{
                duration: 0.25,
              }}
              onClick={(e) =>
                e.stopPropagation()
              }
              className="
                w-full
                max-w-lg
                bg-slate-900
                border
                border-white/10
                rounded-2xl
                shadow-2xl
                overflow-hidden
              "
            >

              {/* MODAL HEADER */}

              <div
                className="
                  px-6
                  py-5
                  border-b
                  border-white/10
                  flex
                  items-center
                  justify-between
                "
              >

                <div>

                  <h2
                    className="
                      text-xl
                      font-bold
                      text-white
                    "
                  >
                    🚌 Add New Bus
                  </h2>

                  <p
                    className="
                      text-gray-400
                      text-sm
                      mt-1
                    "
                  >
                    Enter the details of the new
                    bus.
                  </p>

                </div>

                {/* CLOSE BUTTON */}

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={addingBus}
                  className="
                    text-gray-400
                    hover:text-white
                    text-2xl
                    transition
                    disabled:opacity-50
                  "
                >
                  ×
                </button>

              </div>

              {/* MODAL FORM */}

              <form
                onSubmit={handleAddBus}
                className="
                  p-6
                  space-y-5
                "
              >

                {/* ERROR MESSAGE */}

                {errorMessage && (
                  <div
                    className="
                      bg-red-500/10
                      border
                      border-red-500/30
                      text-red-300
                      px-4
                      py-3
                      rounded-xl
                      text-sm
                    "
                  >
                    ❌ {errorMessage}
                  </div>
                )}

                {/* BUS NAME */}

                <div>

                  <label
                    htmlFor="bus_name"
                    className="
                      block
                      text-sm
                      font-medium
                      text-gray-200
                      mb-2
                    "
                  >
                    Bus Name
                  </label>

                  <input
                    id="bus_name"
                    name="bus_name"
                    type="text"
                    value={formData.bus_name}
                    onChange={handleChange}
                    placeholder="e.g. Toyota Coaster"
                    disabled={addingBus}
                    className={`
                      w-full
                      bg-slate-800
                      border
                      ${
                        formErrors.bus_name
                          ? "border-red-500"
                          : "border-slate-700"
                      }
                      text-white
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:border-green-400
                      transition
                      disabled:opacity-50
                    `}
                  />

                  {formErrors.bus_name && (
                    <p
                      className="
                        text-red-400
                        text-xs
                        mt-1
                      "
                    >
                      {formErrors.bus_name}
                    </p>
                  )}

                </div>

                {/* PLATE NUMBER */}

                <div>

                  <label
                    htmlFor="plate_number"
                    className="
                      block
                      text-sm
                      font-medium
                      text-gray-200
                      mb-2
                    "
                  >
                    Plate Number
                  </label>

                  <input
                    id="plate_number"
                    name="plate_number"
                    type="text"
                    value={formData.plate_number}
                    onChange={handleChange}
                    placeholder="e.g. KDA 123A"
                    disabled={addingBus}
                    className={`
                      w-full
                      bg-slate-800
                      border
                      ${
                        formErrors.plate_number
                          ? "border-red-500"
                          : "border-slate-700"
                      }
                      text-white
                      uppercase
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:border-green-400
                      transition
                      disabled:opacity-50
                    `}
                  />

                  {formErrors.plate_number && (
                    <p
                      className="
                        text-red-400
                        text-xs
                        mt-1
                      "
                    >
                      {formErrors.plate_number}
                    </p>
                  )}

                </div>

                {/* CAPACITY */}

                <div>

                  <label
                    htmlFor="capacity"
                    className="
                      block
                      text-sm
                      font-medium
                      text-gray-200
                      mb-2
                    "
                  >
                    Passenger Capacity
                  </label>

                  <input
                    id="capacity"
                    name="capacity"
                    type="number"
                    min="1"
                    max="100"
                    value={formData.capacity}
                    onChange={handleChange}
                    placeholder="e.g. 23"
                    disabled={addingBus}
                    className={`
                      w-full
                      bg-slate-800
                      border
                      ${
                        formErrors.capacity
                          ? "border-red-500"
                          : "border-slate-700"
                      }
                      text-white
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:border-green-400
                      transition
                      disabled:opacity-50
                    `}
                  />

                  <p
                    className="
                      text-gray-500
                      text-xs
                      mt-1
                    "
                  >
                    Enter the number of passenger
                    seats.
                  </p>

                  {formErrors.capacity && (
                    <p
                      className="
                        text-red-400
                        text-xs
                        mt-1
                      "
                    >
                      {formErrors.capacity}
                    </p>
                  )}

                </div>

                {/* STATUS */}

                <div>

                  <label
                    htmlFor="status"
                    className="
                      block
                      text-sm
                      font-medium
                      text-gray-200
                      mb-2
                    "
                  >
                    Status
                  </label>

                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    disabled={addingBus}
                    className={`
                      w-full
                      bg-slate-800
                      border
                      ${
                        formErrors.status
                          ? "border-red-500"
                          : "border-slate-700"
                      }
                      text-white
                      rounded-xl
                      px-4
                      py-3
                      outline-none
                      focus:border-green-400
                      transition
                      disabled:opacity-50
                    `}
                  >

                    <option value="active">
                      Active
                    </option>

                    <option value="inactive">
                      Inactive
                    </option>

                    <option value="maintenance">
                      Maintenance
                    </option>

                  </select>

                  {formErrors.status && (
                    <p
                      className="
                        text-red-400
                        text-xs
                        mt-1
                      "
                    >
                      {formErrors.status}
                    </p>
                  )}

                </div>

                {/* BUTTONS */}

                <div
                  className="
                    flex
                    flex-col-reverse
                    sm:flex-row
                    gap-3
                    pt-2
                  "
                >

                  {/* CANCEL */}

                  <button
                    type="button"
                    onClick={closeModal}
                    disabled={addingBus}
                    className="
                      flex-1
                      bg-slate-800
                      hover:bg-slate-700
                      border
                      border-slate-700
                      text-gray-200
                      font-semibold
                      py-3
                      rounded-xl
                      transition
                      disabled:opacity-50
                    "
                  >
                    Cancel
                  </button>

                  {/* ADD BUS */}

                  <button
                    type="submit"
                    disabled={addingBus}
                    className="
                      flex-1
                      bg-green-500
                      hover:bg-green-400
                      text-white
                      font-semibold
                      py-3
                      rounded-xl
                      transition
                      flex
                      items-center
                      justify-center
                      gap-2
                      disabled:opacity-50
                      disabled:cursor-not-allowed
                    "
                  >

                    {addingBus ? (
                      <>
                        <div
                          className="
                            w-5
                            h-5
                            border-2
                            border-white
                            border-t-transparent
                            rounded-full
                            animate-spin
                          "
                        ></div>

                        Adding...
                      </>
                    ) : (
                      <>
                        🚌 Add Bus
                      </>
                    )}

                  </button>

                </div>

              </form>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </div>
  );
}

export default Buses;