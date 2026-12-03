import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full mt-10 border-t border-white/10
                 bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950
                 backdrop-blur-xl px-6 py-6 text-center"
    >
      <div className="text-gray-300 text-sm">
        🚍 BusFlow Management System
      </div>

      <div className="text-gray-500 text-xs mt-1">
        © {new Date().getFullYear()} All rights reserved • Built with React + Django
      </div>

      <div className="flex justify-center gap-4 mt-3 text-xs text-gray-400">
        <span className="hover:text-white cursor-pointer">Privacy</span>
        <span className="hover:text-white cursor-pointer">Terms</span>
        <span className="hover:text-white cursor-pointer">Support</span>
      </div>
    </motion.footer>
  );
}

export default Footer;