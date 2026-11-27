import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  User,
  Mail,
  Lock,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

const API_URL = "http://localhost:5000/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // STEP 1: SEND REGISTRATION OTP
  const handleSendOTP = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/auth/send-registration-otp`,
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: "jobseeker",
        },
      );

      setOtpSent(true);
      setMessage(
        response.data.message ||
          "OTP sent successfully. Please check your email.",
      );
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to send OTP. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // STEP 2: VERIFY OTP AND CREATE ACCOUNT
  const handleVerifyOTP = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/auth/verify-registration-otp`,
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: "jobseeker",
          otp,
        },
      );

      const { token, user } = response.data;

      // Save login details
      localStorage.setItem("jobconnect_token", token);
      localStorage.setItem("jobconnect_user", JSON.stringify(user));

      window.dispatchEvent(new Event("auth-change"));

      setMessage("Registration successful!");

      alert("Email verified! Registration successful.");

      navigate("/");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "OTP verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResendOTP = async () => {
    setError("");
    setMessage("");

    try {
      setLoading(true);

      const response = await axios.post(
        `${API_URL}/auth/send-registration-otp`,
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: "jobseeker",
        },
      );

      setOtp("");
      setMessage("A new OTP has been sent to your email.");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to resend OTP. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-5 py-10">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white">
            <BriefcaseBusiness size={32} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-900">
            {otpSent ? "Verify Your Email" : "Create Account"}
          </h1>

          <p className="mt-2 text-slate-500">
            {otpSent
              ? "Enter the OTP sent to your email address."
              : "Join JobConnect and find your dream job."}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Success Message */}
        {message && (
          <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {message}
          </div>
        )}

        {!otpSent ? (
          /* REGISTRATION FORM */
          <form onSubmit={handleSendOTP}>
            {/* Full Name */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-slate-700">
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
                <User size={20} className="text-blue-600" />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full outline-none"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-slate-700">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
                <Mail size={20} className="text-blue-600" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full outline-none"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="mb-2 block font-semibold text-slate-700">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
                <Lock size={20} className="text-blue-600" />

                <input
                  type="password"
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full outline-none"
                  minLength={8}
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-6">
              <label className="mb-2 block font-semibold text-slate-700">
                Confirm Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
                <Lock size={20} className="text-blue-600" />

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full outline-none"
                  required
                />
              </div>
            </div>

            {/* Send OTP Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Sending OTP..." : "Register & Send OTP"}
            </button>
          </form>
        ) : (
          /* OTP VERIFICATION FORM */
          <form onSubmit={handleVerifyOTP}>
            <div className="mb-5 rounded-xl bg-blue-50 p-4 text-center">
              <Mail className="mx-auto mb-2 text-blue-600" size={28} />

              <p className="text-sm text-slate-600">OTP sent to</p>

              <p className="font-bold text-slate-800">{formData.email}</p>
            </div>

            {/* OTP Input */}
            <div className="mb-6">
              <label className="mb-2 block font-semibold text-slate-700">
                Enter 6-Digit OTP
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-slate-300 px-4 py-3">
                <ShieldCheck size={22} className="text-blue-600" />

                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className="w-full text-center text-xl font-bold tracking-[8px] outline-none"
                  maxLength={6}
                  required
                />
              </div>

              <p className="mt-2 text-xs text-slate-500">
                OTP is valid for 5 minutes.
              </p>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full rounded-xl bg-blue-600 py-4 font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Verifying..." : "Verify OTP & Create Account"}
            </button>

            {/* Resend OTP */}
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={loading}
                className="font-semibold text-blue-600 hover:underline disabled:opacity-50"
              >
                Resend OTP
              </button>
            </div>

            {/* Back Button */}
            <button
              type="button"
              onClick={() => {
                setOtpSent(false);
                setOtp("");
                setError("");
                setMessage("");
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 text-sm font-semibold text-slate-500 hover:text-blue-600"
            >
              <ArrowLeft size={16} />
              Back to Registration
            </button>
          </form>
        )}

        {/* Login Link */}
        {!otpSent && (
          <p className="mt-6 text-center text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        )}

        {/* Home Link */}
        <Link
          to="/"
          className="mt-5 block text-center text-sm font-semibold text-slate-500 hover:text-blue-600"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default Register;
