import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Navbar({ title = "Dashboard", user = "Admin" }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="
        w-full flex items-center justify-between
        px-6 py-4

        /* 🌊 MODERN GRADIENT BACKGROUND */
        bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950

        border-b border-white/10
        shadow-lg shadow-blue-900/20
        backdrop-blur-xl
      "
    >
      {/* LEFT: TITLE */}
      <div>
        <h1 className="text-white text-lg font-semibold tracking-wide">
          {title}
        </h1>
        <p className="text-blue-300 text-xs">
          Bus Management System
        </p>
      </div>

      {/* RIGHT: USER SECTION */}
      <div className="flex items-center gap-4">

        {/* NOTIFICATION ICON */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="relative text-white text-xl"
        >
          🔔
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </motion.button>

        {/* USER BADGE */}
        <div className="text-sm text-white bg-white/10 px-3 py-1 rounded-full border border-white/10">
          👤 {user}
        </div>

        {/* SETTINGS */}
        <button
          onClick={() => navigate("/profile")}
          className="text-sm px-3 py-1 rounded-lg
                     bg-blue-500/20 text-blue-300
                     hover:bg-blue-500/30 transition"
        >
          Settings
        </button>

        {/* LOGOUT */}
        <button
          onClick={() => navigate("/")}
          className="text-sm px-3 py-1 rounded-lg
                     bg-red-500/20 text-red-300
                     hover:bg-red-500/30 transition"
        >
          Logout
        </button>
      </div>
    </motion.div>
  );
}

export default Navbar;