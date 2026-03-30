/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, Loader, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom"; // 1. Added useNavigate
import Input from "../components/Input";
import { useAuthStore } from "../store/authStore";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate(); // 2. Initialize navigate
  const { login, isLoading, error } = useAuthStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      // Log the user to see if the data actually came back
      console.log("Login successful, navigating...");
      navigate("/home");
    } catch (error) {
      console.error(
        "Login Error:",
        error.response?.data?.message || error.message,
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-md w-full bg-slate-900/80 backdrop-filter backdrop-blur-2xl rounded-xl border border-slate-700 shadow-2xl overflow-hidden"
    >
      <div className="p-8">
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-500/10 rounded-full border border-blue-500/20">
            <ShieldCheck className="text-blue-400" size={32} />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-1 text-center text-white tracking-tight">
          Welcome to RULE
        </h2>
        <p className="text-slate-400 text-sm text-center mb-8">
          Secure access to your financial dashboard.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <Input
            icon={Mail}
            type="email"
            placeholder="Email Address"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            icon={Lock}
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex items-center justify-end mb-2">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-400 hover:underline font-medium"
            >
              Forgot password?
            </Link>
          </div>

          {error && (
            <p className="text-red-400 text-sm font-semibold mb-2">{error}</p>
          )}

          <p className="text-[10px] text-amber-500/90 uppercase tracking-[0.1em] text-center mt-6 font-bold">
            Notice: This is a demo. Do not use your actual personal passwords.
          </p>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full py-3 px-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition duration-200"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader className="w-6 h-6 animate-spin mx-auto" />
            ) : (
              "Sign In"
            )}
          </motion.button>
        </form>
      </div>

      <div className="px-8 py-4 bg-slate-800/40 border-t border-slate-700/50 flex justify-center">
        <p className="text-sm text-slate-400">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-400 font-medium hover:underline"
          >
            Create Account
          </Link>
        </p>
      </div>
    </motion.div>
  );
};

export default LoginPage;
