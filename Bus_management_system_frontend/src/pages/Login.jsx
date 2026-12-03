import { useState } from "react";
import api from "../api/axios";

// 🚌 OPTION A: Image logo (uncomment if you have a file)
// import logo from "../assets/bus-logo.png";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/accounts/login/", {
        username,
        password,
      });

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      alert("Login successful");
      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed");
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center px-4 overflow-hidden">

      {/* 🌌 Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-green-900 to-indigo-900"></div>

      {/* 🟢 Green glow */}
      <div className="absolute w-96 h-96 bg-green-400/30 rounded-full blur-3xl animate-pulse top-10 left-10"></div>

      {/* 🟡 Yellow glow */}
      <div className="absolute w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse bottom-10 right-10"></div>

      {/* 🔵 Blue glow */}
      <div className="absolute w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse top-1/2 left-1/2"></div>

      {/* 🧱 Login Card */}
      <div className="relative w-full max-w-md bg-white/10 backdrop-blur-2xl
                      border border-white/20 shadow-2xl rounded-2xl p-8
                      transform hover:scale-[1.02] transition duration-500">

        {/* 🚍 BRAND HEADER */}
        <div className="text-center mb-6">

          {/* 🚌 Logo (Option B: emoji logo - safe default) */}
          <div className="flex justify-center mb-3">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-green-400 via-yellow-400 to-blue-500
                            flex items-center justify-center text-2xl shadow-lg">
              🚌
            </div>
          </div>

          {/* OR use image logo instead */}
          {/*
          <img
            src={logo}
            alt="Bus Logo"
            className="w-14 h-14 mx-auto mb-3"
          />
          */}

          <h2 className="text-3xl font-bold text-white">
            BusFlow System
          </h2>

          <p className="text-green-200 text-sm mt-1">
            Smart Bus Management & Ticketing Platform
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
                       bg-white/10 text-white placeholder-gray-300
                       border border-white/20
                       focus:outline-none focus:ring-2 focus:ring-green-400
                       transition"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl
                       bg-white/10 text-white placeholder-gray-300
                       border border-white/20
                       focus:outline-none focus:ring-2 focus:ring-yellow-400
                       transition"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-white
                       bg-gradient-to-r from-green-500 via-yellow-400 to-blue-500
                       hover:from-yellow-400 hover:via-green-500 hover:to-blue-600
                       transition-all duration-500
                       shadow-lg hover:shadow-green-500/40
                       active:scale-95"
          >
            Login
          </button>
        </form>

        {/* FOOTER */}
        <p className="text-center text-sm text-gray-300 mt-6">
          Don’t have an account?{" "}
          <a href="/register" className="text-green-300 hover:text-white transition">
            Register
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;