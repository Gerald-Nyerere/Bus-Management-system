import { useState } from "react";
import api from "../api/axios";
import { motion } from "framer-motion";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "passenger",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/accounts/register/", form);
      alert("Registration successful");
      window.location.href = "/";
    } catch (err) {
      alert("Registration failed");
      console.log(err);
    }
  };

  // 🎞️ ANIMATIONS
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden px-4">

      {/* 🌌 BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1600&q=80')",
        }}
      />

      {/* 🌑 DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60" />

      {/* 🌟 FLOATING BLUR EFFECTS */}
      <motion.div
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 8 }}
        className="absolute w-96 h-96 bg-green-400/20 rounded-full blur-3xl top-10 left-10"
      />

      <motion.div
        animate={{ y: [0, -40, 0], x: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        className="absolute w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl bottom-10 right-10"
      />

      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 12 }}
        className="absolute w-80 h-80 bg-blue-500/20 rounded-full blur-3xl top-1/2 left-1/2"
      />

      {/* 🧱 CARD */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-2xl
                   border border-white/20 shadow-2xl rounded-2xl p-8"
      >

        {/* HEADER */}
        <motion.div variants={item} className="text-center mb-6">

          <motion.div
            whileHover={{ rotate: 10, scale: 1.1 }}
            className="flex justify-center mb-3"
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-green-400 via-yellow-400 to-blue-500 flex items-center justify-center text-2xl shadow-lg">
              🚌
            </div>
          </motion.div>

          <h2 className="text-3xl font-bold text-white">
            BusFlow System
          </h2>

          <p className="text-green-200 text-sm mt-1">
            Smart Bus Management & Ticketing Platform
          </p>
        </motion.div>

        {/* FORM */}
        <motion.form
          variants={container}
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <motion.input
            variants={item}
            name="username"
            placeholder="Username"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white
                       placeholder-gray-300 border border-white/20
                       focus:outline-none focus:ring-2 focus:ring-green-400"
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            variants={item}
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white
                       placeholder-gray-300 border border-white/20
                       focus:outline-none focus:ring-2 focus:ring-yellow-400"
            whileFocus={{ scale: 1.02 }}
          />

          <motion.input
            variants={item}
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white
                       placeholder-gray-300 border border-white/20
                       focus:outline-none focus:ring-2 focus:ring-blue-400"
            whileFocus={{ scale: 1.02 }}
          />

          <motion.select
            variants={item}
            name="role"
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/10 text-white
                       border border-white/20 focus:outline-none"
            whileFocus={{ scale: 1.02 }}
          >
            <option value="passenger">Passenger</option>
            <option value="admin">Admin</option>
          </motion.select>

          {/* BUTTON */}
          <motion.button
            variants={item}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white
                       bg-gradient-to-r from-green-500 via-yellow-400 to-blue-500
                       shadow-lg hover:shadow-green-500/40 transition-all"
          >
            Create Account
          </motion.button>
        </motion.form>

        {/* FOOTER */}
        <motion.p variants={item} className="text-center text-sm text-gray-300 mt-6">
          Already have an account?{" "}
          <a href="/" className="text-green-300 hover:text-white transition">
            Login
          </a>
        </motion.p>

      </motion.div>
    </div>
  );
}

export default Register;