// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Input from "../components/Input";
import { Loader, Lock, Mail, User, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { useAuthStore } from "../store/authStore";

const SignUpPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const navigate = useNavigate();

  const { signup, error, isLoading } = useAuthStore();

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (!agreedToTerms) return;

    try {
      await signup(email, password, name);
      navigate("/verify-email");
    } catch (error) {
      console.log(error);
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
        {/* Branding/Security Icon */}
        <div className="flex justify-center mb-4">
          <div className="p-3 bg-blue-500/10 rounded-full border border-blue-500/20">
            <ShieldCheck className="text-blue-400" size={32} />
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-1 text-center text-white tracking-tight">
          Create RULE Account
        </h2>
        <p className="text-slate-400 text-sm text-center mb-8">
          Institutional-grade security for your digital assets.
        </p>

        <form onSubmit={handleSignUp} className="space-y-4">
          <Input
            icon={User}
            type="text"
            placeholder="Full Legal Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            icon={Mail}
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            icon={Lock}
            type="password"
            placeholder="Secure Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="text-red-500 font-semibold mt-2">{error}</p>}
          <PasswordStrengthMeter password={password} />

          {/* Compliance Checkbox */}
          <div className="flex items-start gap-3 py-2">
            <input
              type="checkbox"
              id="terms"
              className="mt-1 h-4 w-4 rounded border-slate-700 bg-slate-800 text-blue-500 focus:ring-blue-500"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
            />
            <label
              htmlFor="terms"
              className="text-xs text-slate-400 leading-tight"
            >
              I agree to the{" "}
              <span className="text-blue-400 cursor-pointer hover:underline">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="text-blue-400 cursor-pointer hover:underline">
                Privacy Policy
              </span>{" "}
              regarding my financial data.
            </label>
          </div>

          {/* Security Disclaimer for Demo */}
          <p className="text-[10px] text-amber-500/90 uppercase tracking-[0.1em] text-center mt-6 font-bold">
            Notice: This is a demo. Do not use your actual personal passwords.
          </p>

          <motion.button
            className="w-full py-3 px-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={!agreedToTerms}
          >
            {isLoading ? (
              <Loader className="animate-spin mx-auto" size={24} />
            ) : (
              "Open Secure Account"
            )}
          </motion.button>
        </form>
      </div>

      <div className="px-8 py-4 bg-slate-800/40 border-t border-slate-700/50 flex justify-center">
        <p className="text-sm text-slate-400">
          Already registered?{" "}
          <Link
            to={"/login"}
            className="text-blue-400 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </motion.div>
  );
};

export default SignUpPage;
