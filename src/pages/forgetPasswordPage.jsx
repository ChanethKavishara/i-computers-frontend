
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaArrowRight,
    FaArrowLeft,
    FaShieldAlt,
    FaKey
} from "react-icons/fa";
import api from "../utils/api";

export default function ForgetPasswordPage() {

    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // Step 1 - Send OTP
    async function handleSendOtp() {

        if (!email.trim()) {
            toast.error("Please enter your email address");
            return;
        }

        try {
            setLoading(true);

            await api.post("/users/send-otp", {
                email: email.trim()
            });

            toast.success("OTP sent successfully. Please check your email.");

            setStep(2);

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Failed to send OTP"
            );

        } finally {
            setLoading(false);
        }
    }

    // Step 2 - Verify OTP and Reset Password
    async function handleResetPassword() {

        if (!otp.trim()) {
            toast.error("Please enter the OTP");
            return;
        }

        if (otp.trim().length !== 6) {
            toast.error("OTP must contain 6 digits");
            return;
        }

        if (!newPassword || !confirmPassword) {
            toast.error("Please enter your new password");
            return;
        }

        if (newPassword.length < 8) {
            toast.error("Password must contain at least 8 characters");
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            await api.post("/users/verify-otp", {
                email: email.trim(),
                otp: otp.trim(),
                newPassword: newPassword
            });

            toast.success("Password reset successfully!");

            navigate("/login");

        } catch (error) {

            toast.error(
                error.response?.data?.message || "Password reset failed"
            );

        } finally {
            setLoading(false);
        }
    }

    return (

        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[url('/login-bg.jpg')] bg-cover bg-center bg-no-repeat px-4 py-10 sm:px-6">

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Main Content */}
            <div className="relative z-10 flex w-full max-w-6xl items-center justify-center md:justify-end">

                {/* Left Side - Welcome Section */}
                <div className="hidden w-1/2 flex-col justify-center pr-12 text-white md:flex">

                    <div className="mb-6 flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 text-2xl font-bold backdrop-blur-md">
                            U
                        </div>

                        <span className="text-2xl font-bold tracking-wide">
                            U-COMPUTERS
                        </span>

                    </div>

                    <h1 className="max-w-lg text-5xl font-extrabold leading-tight">
                        Forgot Your Password?
                    </h1>

                    <p className="mt-5 max-w-md text-lg leading-8 text-white/80">
                        Don't worry! It happens. Follow a few simple steps
                        to securely reset your password and get back to
                        exploring our products and services.
                    </p>

                    <div className="mt-10 h-1 w-20 rounded-full bg-white"></div>

                    <div className="mt-8 flex items-center gap-3 text-white/80">

                        <FaShieldAlt className="text-2xl" />

                        <span className="text-sm">
                            Secure & Protected Password Recovery
                        </span>

                    </div>

                </div>

                {/* Right Side - Forgot Password Form */}
                <div className="w-full max-w-md">

                    <div className="rounded-3xl border border-white/30 bg-white/90 p-6 shadow-2xl backdrop-blur-xl sm:p-9">

                        {/* Mobile Logo */}
                        <div className="mb-7 flex flex-col items-center md:hidden">

                            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-2xl font-bold text-white shadow-lg">
                                U
                            </div>

                            <h2 className="text-xl font-bold tracking-wide text-secondary">
                                U-COMPUTERS
                            </h2>

                        </div>

                        {/* Icon */}
                        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-3xl text-accent">

                            {step === 1 ? <FaLock /> : <FaKey />}

                        </div>

                        {/* Heading */}
                        <div className="mb-7">

                            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">

                                {step === 1 ? "Account Recovery" : "Verify Your Identity"}

                            </p>

                            <h1 className="text-3xl font-extrabold text-secondary sm:text-4xl">

                                {step === 1 ? "Forgot Password" : "Reset Password"}

                            </h1>

                            <p className="mt-3 text-sm leading-6 text-gray-500">

                                {step === 1
                                    ? "Enter your registered email address. We'll send you a verification code to reset your password."
                                    : "Enter the 6-digit verification code sent to your email and create a new password."
                                }

                            </p>

                        </div>

                        {/* Step Indicator */}
                        <div className="mb-7 flex items-center gap-3">

                            <div className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-accent" : "bg-gray-200"}`}></div>

                            <div className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-accent" : "bg-gray-200"}`}></div>

                        </div>

                        {/* Step 1 - Email */}
                        {step === 1 && (

                            <div>

                                <div className="mb-6">

                                    <label className="mb-2 block text-sm font-semibold text-secondary">
                                        Email Address
                                    </label>

                                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition duration-300 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">

                                        <FaEnvelope className="shrink-0 text-gray-400" />

                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter your registered email"
                                            className="w-full bg-transparent p-3.5 text-sm text-secondary outline-none placeholder:text-gray-400"
                                            disabled={loading}
                                        />

                                    </div>

                                </div>

                                <button
                                    onClick={handleSendOtp}
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-accent p-3.5 font-semibold text-white shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                                >

                                    {loading ? "Sending OTP..." : "Send Verification Code"}

                                    {!loading && <FaArrowRight className="text-sm" />}

                                </button>

                            </div>

                        )}

                        {/* Step 2 - OTP and New Password */}
                        {step === 2 && (

                            <div>

                                {/* Email Display */}
                                <div className="mb-5 rounded-xl border border-accent/20 bg-accent/5 p-3.5">

                                    <p className="text-xs text-gray-500">
                                        Verification code sent to
                                    </p>

                                    <p className="mt-1 break-all text-sm font-semibold text-secondary">
                                        {email}
                                    </p>

                                </div>

                                {/* OTP */}
                                <div className="mb-5">

                                    <label className="mb-2 block text-sm font-semibold text-secondary">
                                        Verification Code (OTP)
                                    </label>

                                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition duration-300 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">

                                        <FaKey className="shrink-0 text-gray-400" />

                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={6}
                                            value={otp}
                                            onChange={(e) => {
                                                setOtp(e.target.value.replace(/\D/g, ""));
                                            }}
                                            placeholder="Enter 6-digit OTP"
                                            className="w-full bg-transparent p-3.5 text-sm tracking-widest text-secondary outline-none placeholder:tracking-normal placeholder:text-gray-400"
                                            disabled={loading}
                                        />

                                    </div>

                                    <p className="mt-2 text-xs text-gray-400">
                                        Your verification code is valid for 10 minutes.
                                    </p>

                                </div>

                                {/* New Password */}
                                <div className="mb-5">

                                    <label className="mb-2 block text-sm font-semibold text-secondary">
                                        New Password
                                    </label>

                                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition duration-300 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">

                                        <FaLock className="shrink-0 text-gray-400" />

                                        <input
                                            type={showPassword ? "text" : "password"}
                                            value={newPassword}
                                            onChange={(e) => setNewPassword(e.target.value)}
                                            placeholder="Enter new password"
                                            className="w-full bg-transparent p-3.5 text-sm text-secondary outline-none placeholder:text-gray-400"
                                            disabled={loading}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="ml-2 text-gray-400 transition hover:text-accent"
                                        >
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>

                                    </div>

                                </div>

                                {/* Confirm Password */}
                                <div className="mb-7">

                                    <label className="mb-2 block text-sm font-semibold text-secondary">
                                        Confirm New Password
                                    </label>

                                    <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition duration-300 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">

                                        <FaLock className="shrink-0 text-gray-400" />

                                        <input
                                            type={showConfirmPassword ? "text" : "password"}
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            placeholder="Confirm new password"
                                            className="w-full bg-transparent p-3.5 text-sm text-secondary outline-none placeholder:text-gray-400"
                                            disabled={loading}
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                            className="ml-2 text-gray-400 transition hover:text-accent"
                                        >
                                            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                        </button>

                                    </div>

                                </div>

                                {/* Reset Password Button */}
                                <button
                                    onClick={handleResetPassword}
                                    disabled={loading}
                                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-accent p-3.5 font-semibold text-white shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                                >

                                    {loading ? "Resetting Password..." : "Reset Password"}

                                    {!loading && <FaArrowRight className="text-sm" />}

                                </button>

                                {/* Resend OTP */}
                                <div className="mt-5 text-center">

                                    <button
                                        type="button"
                                        onClick={handleSendOtp}
                                        disabled={loading}
                                        className="text-sm font-semibold text-accent transition hover:underline disabled:opacity-50"
                                    >
                                        Didn't receive the code? Resend OTP
                                    </button>

                                </div>

                                {/* Change Email */}
                                <div className="mt-4 text-center">

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(1);
                                            setOtp("");
                                            setNewPassword("");
                                            setConfirmPassword("");
                                        }}
                                        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-accent"
                                    >
                                        <FaArrowLeft className="text-xs" />
                                        Change Email Address
                                    </button>

                                </div>

                            </div>

                        )}

                        {/* Back to Login */}
                        <div className="mt-8 border-t border-gray-200 pt-6 text-center">

                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-secondary transition hover:text-accent"
                            >

                                <FaArrowLeft className="text-xs" />

                                Back to Sign In

                            </Link>

                        </div>

                    </div>

                    {/* Footer */}
                    <p className="mt-5 text-center text-xs text-white/80">
                        © {new Date().getFullYear()} U-COMPUTERS. All rights reserved.
                    </p>

                </div>

            </div>

        </div>

    );
}
