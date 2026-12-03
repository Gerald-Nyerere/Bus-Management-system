import { motion } from "framer-motion";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    { label: "📊 Dashboard", path: "/dashboard" },

    { section: "ADMIN" },
    { label: "🚌 Buses", path: "/buses" },
    { label: "🛣️ Routes", path: "/routes" },
    { label: "🚍 Trips", path: "/trips" },

    { section: "OPERATIONS" },
    { label: "🎟️ Bookings", path: "/bookings" },
    { label: "🎫 Tickets", path: "/tickets" },

    { section: "USER" },
    { label: "👤 Profile", path: "/profile" },
    { label: "📜 Booking History", path: "/history" },
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <>
      {/* MOBILE OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <motion.div
        initial={{ x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className={`
          fixed md:static z-50 top-0 left-0 h-full w-64
          bg-white/10 backdrop-blur-2xl border-r border-white/10
          p-6 overflow-y-auto
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* LOGO */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-400 via-yellow-400 to-blue-500 flex items-center justify-center">
            🚌
          </div>
          <h1 className="text-white font-bold text-xl">BusFlow</h1>
        </div>

        {/* MENU */}
        <nav className="space-y-2">
          {menu.map((item, i) =>
            item.section ? (
              <p key={i} className="text-gray-400 text-xs mt-4 mb-2">
                {item.section}
              </p>
            ) : (
              <motion.div
                key={item.path}
                whileHover={{ scale: 1.05, x: 5 }}
                onClick={() => handleNavigate(item.path)}
                className={`
                  cursor-pointer px-3 py-2 rounded-lg transition
                  ${
                    location.pathname === item.path
                      ? "bg-white/20 text-white"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                {item.label}
              </motion.div>
            )
          )}
        </nav>
      </motion.div>
    </>
  );
}

export default Sidebar;