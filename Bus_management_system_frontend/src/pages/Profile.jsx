import { useEffect, useState } from "react";
import api from "../api/axios";

// components
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function Profile() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/accounts/profile/");
        setUser(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProfile();
  }, []);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950 text-white">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-green-950 to-indigo-950">

      {/* SIDEBAR */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">

        {/* NAVBAR */}
        <Navbar title="Profile" />

        {/* CONTENT */}
        <div className="flex-1 p-8 overflow-y-auto">

          <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-2xl rounded-3xl p-8">

            {/* AVATAR */}
            <div className="flex justify-center mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-yellow-400 flex items-center justify-center text-4xl">
                👤
              </div>
            </div>

            {/* USERNAME */}
            <h1 className="text-3xl text-white font-bold text-center">
              {user.username}
            </h1>

            {/* DETAILS */}
            <div className="mt-8 space-y-4 text-gray-300">
              <p>
                Email: <span className="text-white">{user.email}</span>
              </p>
              <p>
                Role: <span className="text-white">{user.role}</span>
              </p>
            </div>

          </div>

        </div>

        {/* FOOTER */}
        <Footer />

      </div>
    </div>
  );
}

export default Profile;