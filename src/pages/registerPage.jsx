
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaUserPlus
} from "react-icons/fa";

export default function RegisterPage() {

    // Form states
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Password visibility states
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Loading state
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    // Handle user registration
    async function handleRegister() {

        // Check empty fields
        if (!firstName.trim() || !lastName.trim() || !email.trim() || !password || !confirmPassword) {
            toast.error("Please fill in all fields");
            return;
        }

        // Check password length
        if (password.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }

        // Check password confirmation
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setLoading(true);

            // Send registration request to backend
            const response = await axios.post(
                import.meta.env.VITE_API_URL + "/users",
                {
                    firstName: firstName.trim(),
                    lastName: lastName.trim(),
                    email: email.trim(),
                    password: password
                }
            );

            console.log("Registration successful:", response.data);

            toast.success("Account created successfully!");

            // Navigate to login page
            navigate("/login");

        } catch (e) {
            console.log("Registration error:", e);

            toast.error(
                e.response?.data?.message ||
                "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[url('/login-bg.jpg')] bg-cover bg-center bg-no-repeat px-4 py-8 sm:px-6">

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Registration Card */}
            <div className="relative z-10 w-full max-w-lg">

                <div className="rounded-2xl border border-white/30 bg-white/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10">

                    {/* Header */}
                    <div className="mb-8 text-center">

                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                            <FaUserPlus className="text-3xl" />
                        </div>

                        <h1 className="text-3xl font-extrabold tracking-tight text-secondary sm:text-4xl">
                            Create Account
                        </h1>

                        <p className="mt-2 text-sm text-gray-500 sm:text-base">
                            Join U-COMPUTERS and get started today.
                        </p>

                    </div>

                    {/* Registration Form */}
                    <div className="space-y-5">

                        {/* First Name and Last Name */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            {/* First Name */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-secondary">
                                    First Name
                                </label>

                                <div className="relative">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="text"
                                        placeholder="First name"
                                        value={firstName}
                                        onChange={(e) => setFirstName(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-secondary outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                                    />
                                </div>
                            </div>

                            {/* Last Name */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-secondary">
                                    Last Name
                                </label>

                                <div className="relative">
                                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                    <input
                                        type="text"
                                        placeholder="Last name"
                                        value={lastName}
                                        onChange={(e) => setLastName(e.target.value)}
                                        className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-secondary outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                                    />
                                </div>
                            </div>

                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-secondary">
                                Email Address
                            </label>

                            <div className="relative">
                                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-secondary outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-secondary">
                                Password
                            </label>

                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-12 text-sm text-secondary outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-accent"
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>

                            <p className="mt-2 text-xs text-gray-500">
                                Password must contain at least 8 characters.
                            </p>
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-secondary">
                                Confirm Password
                            </label>

                            <div className="relative">
                                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-12 text-sm text-secondary outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/20"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-accent"
                                >
                                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>
                            </div>
                        </div>

                        {/* Register Button */}
                        <button
                            onClick={handleRegister}
                            disabled={loading}
                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 font-bold text-primary shadow-lg shadow-accent/20 transition duration-300 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                "Creating Account..."
                            ) : (
                                <>
                                    <FaUserPlus />
                                    Create Account
                                </>
                            )}
                        </button>

                    </div>

                    {/* Sign In Link */}
                    <div className="mt-7 border-t border-gray-200 pt-6 text-center">

                        <p className="text-sm text-gray-600">
                            Already have an account?

                            <Link
                                to="/login"
                                className="ml-1 font-bold text-accent transition hover:underline"
                            >
                                Sign In
                            </Link>
                        </p>

                    </div>

                    {/* Footer */}
                    <p className="mt-6 text-center text-xs text-gray-400">
                        © {new Date().getFullYear()} U-COMPUTERS. All rights reserved.
                    </p>

                </div>

            </div>

        </div>
    );
}
