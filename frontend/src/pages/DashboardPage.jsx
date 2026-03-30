/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import { formatDate } from "../utils/date";
import { Wallet, ShieldCheck, LogOut, Loader } from "lucide-react";

const DashboardPage = () => {
  const { user, logout, isLoading } = useAuthStore();

  const handleLogout = () => {
    logout();
  };

  // 1. SAFETY CHECK: Prevents the white screen crash if 'user' is null
  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader className="w-8 h-8 text-emerald-500 animate-spin" />
        <p className="ml-3 text-emerald-500 font-medium">Loading your profile...</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5 }}
      className="max-w-md w-full mx-auto mt-10 p-8 bg-gray-900 bg-opacity-80 backdrop-filter backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-800"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-500 text-transparent bg-clip-text">
          RULE Dashboard
        </h2>
        <div className="flex items-center gap-1 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <ShieldCheck className="text-emerald-500" size={14} />
          <span className="text-emerald-500 text-xs font-medium">
            {user?.isVerified ? "Verified" : "Pending"}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {/* Profile Section */}
        <motion.div
          className="p-5 bg-gray-800/40 rounded-xl border border-gray-700/50"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-3">
            Account Holder
          </h3>
          {/* 2. OPTIONAL CHAINING: user?.name safely handles data */}
          <p className="text-lg font-semibold text-gray-100">{user?.name || "User"}</p>
          <p className="text-sm text-gray-400">{user?.email}</p>
        </motion.div>

        {/* Financial Overview */}
        <motion.div
          className="p-5 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 shadow-inner"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-emerald-500/20 rounded-lg">
              <Wallet className="text-emerald-400" size={20} />
            </div>
            <span className="text-[10px] text-gray-500 font-mono">
              ID: {user?._id?.substring(0, 8).toUpperCase() || "N/A"}
            </span>
          </div>

          <h3 className="text-xs uppercase tracking-wider text-gray-500 font-bold mb-1">
            Available Balance
          </h3>
          <p className="text-3xl font-mono font-bold text-white mb-4">
            00.00$<span className="text-gray-500 text-lg">.00</span>
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700/50">
            <div>
              <p className="text-[10px] text-gray-500 uppercase">Last Login</p>
              <p className="text-xs text-gray-300">
                {user?.lastLogin ? formatDate(user.lastLogin) : "Just now"}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-gray-500 uppercase">Tier</p>
              <p className="text-xs text-emerald-400 font-medium">
                Premium Member
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 space-y-3"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          disabled={isLoading}
          className="w-full py-3 px-4 border border-gray-700 text-gray-400 font-semibold rounded-xl hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/50 transition-all flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <Loader className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <LogOut size={16} /> Sign Out
            </>
          )}
        </motion.button>
      </motion.div>
    </motion.div>
  );
};

export default DashboardPage;