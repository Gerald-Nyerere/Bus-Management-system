import { useEffect, useState } from "react";
import api from "../api/axios";

// components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { motion, AnimatePresence } from "framer-motion";

// 🎨 Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.03,
    y: -6,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

const glowPulse = {
  animate: {
    boxShadow: [
      "0 0 0px rgba(34,197,94,0.0)",
      "0 0 25px rgba(34,197,94,0.35)",
      "0 0 0px rgba(34,197,94,0.0)",
    ],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
  },
};

function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    buses: 0,
    routes: 0,
    trips: 0,
    bookings: 0,
    tickets: 0,
  });

  // 🚍 FETCH DATA FROM BACKEND
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [buses, routes, trips, bookings, tickets] = await Promise.all([
          api.get("/buses/"),
          api.get("/routes/"),
          api.get("/trips/"),
          api.get("/bookings/"),
          api.get("/tickets/"),
        ]);

        setStats({
          buses: buses.data?.length || 0,
          routes: routes.data?.length || 0,
          trips: trips.data?.length || 0,
          bookings: bookings.data?.length || 0,
          tickets: tickets.data?.length || 0,
        });
      } catch (err) {
        console.error("Dashboard API Error:", err);
        setStats({ buses: 0, routes: 0, trips: 0, bookings: 0, tickets: 0 });
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    { label: "Buses", value: stats.buses, icon: "🚌", color: "from-green-500/20 to-emerald-500/5", accent: "text-green-300" },
    { label: "Routes", value: stats.routes, icon: "🛣️", color: "from-yellow-500/20 to-amber-500/5", accent: "text-yellow-300" },
    { label: "Trips", value: stats.trips, icon: "🗺️", color: "from-blue-500/20 to-indigo-500/5", accent: "text-blue-300" },
    { label: "Bookings", value: stats.bookings, icon: "📋", color: "from-purple-500/20 to-fuchsia-500/5", accent: "text-purple-300" },
    { label: "Tickets", value: stats.tickets, icon: "🎟️", color: "from-cyan-500/20 to-sky-500/5", accent: "text-cyan-300" },
  ];

  const chartData = cards.map((c) => ({ name: c.label, value: c.value }));
  const COLORS = ["#22c55e", "#eab308", "#3b82f6", "#a855f7", "#06b6d4"];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950 relative overflow-hidden">
      {/* ✨ Ambient animated background orbs */}
      <motion.div
        className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 rounded-full bg-green-500/20 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* NAVBAR */}
        <Navbar />

        {/* CONTENT */}
        <motion.div
          className="flex-1 p-6 overflow-y-auto pb-28"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* HEADER */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mb-6"
          >
            <h1 className="text-white text-3xl font-bold mb-1 bg-gradient-to-r from-white via-green-200 to-emerald-300 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
            <p className="text-gray-400 text-sm">
              Real-time insights across your bus operations
            </p>
          </motion.div>

          {/* BADGES */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-wrap gap-3 mb-6"
          >
            {[
              { text: "📅 Week 5 Frontend", color: "text-green-300" },
              { text: "✔️ Admin Dashboard", color: "text-blue-300" },
              { text: "✔️ Reports & Analytics", color: "text-yellow-300" },
            ].map((b, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -2 }}
                className={`px-4 py-2 rounded-full bg-white/10 border border-white/10 ${b.color} text-sm backdrop-blur-sm cursor-default`}
              >
                {b.text}
              </motion.div>
            ))}
          </motion.div>

          {/* LOADING */}
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="h-28 rounded-xl bg-white/5 border border-white/10 overflow-hidden relative"
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.1 }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="content"
                variants={stagger}
                initial="hidden"
                animate="show"
              >
                {/* CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {cards.map((c, i) => (
                    <motion.div
                      key={i}
                      variants={fadeUp}
                      whileHover="hover"
                      initial="rest"
                      animate="rest"
                    >
                      <motion.div
                        variants={cardHover}
                        animate={glowPulse.animate}
                        className={`relative bg-gradient-to-br ${c.color} backdrop-blur-md p-6 rounded-2xl border border-white/10 overflow-hidden`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-gray-300 text-sm">{c.label}</p>
                          <span className="text-2xl">{c.icon}</span>
                        </div>
                        <motion.p
                          className={`text-white text-3xl font-bold ${c.accent}`}
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.2 + i * 0.08, type: "spring", stiffness: 200 }}
                        >
                          {c.value}
                        </motion.p>
                        {/* Shimmer overlay */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ duration: 3, repeat: Infinity, ease: "linear", delay: i * 0.3 }}
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>

                {/* CHARTS */}
                <div className="grid md:grid-cols-2 gap-6 mt-8">
                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10"
                  >
                    <h2 className="text-white mb-3 text-lg font-semibold flex items-center gap-2">
                      📊 Operational Overview
                    </h2>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={chartData}>
                        <XAxis dataKey="name" stroke="#fff" fontSize={12} />
                        <YAxis stroke="#fff" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            background: "rgba(15,23,42,0.95)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "10px",
                            color: "#fff",
                          }}
                          cursor={{ fill: "rgba(255,255,255,0.05)" }}
                        />
                        <Bar
                          dataKey="value"
                          fill="#22c55e"
                          radius={[8, 8, 0, 0]}
                          animationDuration={1200}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </motion.div>

                  <motion.div
                    variants={fadeUp}
                    whileHover={{ y: -4 }}
                    className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10"
                  >
                    <h2 className="text-white mb-3 text-lg font-semibold flex items-center gap-2">
                      📈 System Distribution
                    </h2>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={chartData}
                          dataKey="value"
                          outerRadius={85}
                          innerRadius={45}
                          paddingAngle={3}
                          animationDuration={1200}
                        >
                          {COLORS.map((c, i) => (
                            <Cell key={i} fill={c} stroke="rgba(0,0,0,0.2)" />
                          ))}
                        </Pie>
                        <Tooltip
                          contentStyle={{
                            background: "rgba(15,23,42,0.95)",
                            border: "1px solid rgba(255,255,255,0.1)",
                            borderRadius: "10px",
                            color: "#fff",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ROUTE TICKER */}
        <motion.div
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900 via-indigo-900 to-slate-900 border-t border-white/10 shadow-2xl overflow-hidden"
        >
          <motion.div
            animate={{ x: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
            className="flex whitespace-nowrap gap-10 py-3 px-4 text-sm font-medium"
          >
            <span className="text-green-300">🚌 Enjoy your travel and welcome again to BusFlow Management System.</span>
            <span className="text-green-300">🟢 Nairobi → Mombasa</span>
            <span className="text-yellow-300">🟡 Nairobi → Nakuru</span>
            <span className="text-yellow-300">🟡 Nairobi → Kisumu</span>
            <span className="text-yellow-300">🟡 Nairobi → Kisii</span>
            <span className="text-blue-300">🔵 Booking Confirmed</span>
            <span className="text-green-200">🟢 Eldoret → Nairobi</span>
            <span className="text-indigo-300">🔵 Route Assigned</span>
            <span className="text-green-300">❤️ Welcome to our services. We value our customers.</span>
          </motion.div>
        </motion.div>

        {/* FOOTER */}
        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;