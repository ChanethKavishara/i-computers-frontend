
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import {
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaArrowRight
} from "react-icons/fa";
import api from "../utils/api";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const googleLogin = useGoogleLogin({
        onSuccess: (response) => {
            api.post("/users/google-login",
                {
                    token : response.access_token
                }
            ).then(
                (response)=>{
                    localStorage.setItem("token",response.data.token);
                    toast.success("Login successfully");
                    if(response.data.isAdmin){
                        navigate("/admin")
                    }else{
                        navigate("/")
                    }
                }
            ).catch(
                ()=>{
                    toast.error("Google login failed!")
                }
            )
        },
        onError: (error) => {
            toast.error("Google Login failed");
        }
    });

    async function handelLogin() {
        console.log("Email :", email);
        console.log("Password :", password);

        try {
            const response = await axios.post(
                import.meta.env.VITE_API_URL + "/users/login",
                {
                    email: email,
                    password: password
                }
            );

            console.log("Login successful:", response.data);
            toast.success("Login successful");
            localStorage.setItem("token", response.data.token);

            if (response.data.isAdmin) {
                // Redirect to admin dashboard
                navigate("/admin");
            } else {
                // Redirect to user dashboard
                navigate("/");
            }

        } catch (e) {
            toast.error(e.response.data.message);
        }
    }

    return (
        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[url('/login-bg.jpg')] bg-cover bg-center bg-no-repeat px-4 py-10 sm:px-6">

            {/* Background Overlay */}
            <div className="absolute inset-0 bg-black/35"></div>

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
                        Welcome Back!
                    </h1>

                    <p className="mt-5 max-w-md text-lg leading-8 text-white/80">
                        Sign in to your account and continue exploring
                        our products and services.
                    </p>

                    <div className="mt-10 h-1 w-20 rounded-full bg-white"></div>

                </div>

                {/* Right Side - Login Form */}
                <div className="w-full max-w-md">

                    <div className="rounded-3xl border border-white/30 bg-white/85 p-6 shadow-2xl backdrop-blur-xl sm:p-9">

                        {/* Mobile Logo */}
                        <div className="mb-7 flex flex-col items-center md:hidden">
                            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-2xl font-bold text-white shadow-lg">
                                U
                            </div>

                            <h2 className="text-xl font-bold tracking-wide text-secondary">
                                U-COMPUTERS
                            </h2>
                        </div>

                        {/* Heading */}
                        <div className="mb-8">
                            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">
                                Welcome Back
                            </p>

                            <h1 className="text-3xl font-extrabold text-secondary sm:text-4xl">
                                Sign In
                            </h1>

                            <p className="mt-3 text-sm leading-6 text-gray-500">
                                Please enter your details to access your account.
                            </p>
                        </div>

                        {/* Email */}
                        <div className="mb-5">
                            <label className="mb-2 block text-sm font-semibold text-secondary">
                                Email Address
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition duration-300 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
                                <FaEnvelope className="shrink-0 text-gray-400" />

                                <input
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                    }}
                                    value={email}
                                    type="text"
                                    placeholder="Enter your email"
                                    className="w-full bg-transparent p-3.5 text-sm text-secondary outline-none placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="mb-2">
                            <label className="mb-2 block text-sm font-semibold text-secondary">
                                Password
                            </label>

                            <div className="flex items-center rounded-xl border border-gray-200 bg-white px-4 transition duration-300 focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
                                <FaLock className="shrink-0 text-gray-400" />

                                <input
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                    }}
                                    value={password}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    className="w-full bg-transparent p-3.5 text-sm text-secondary outline-none placeholder:text-gray-400"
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

                        {/* Forgot Password */}
                        <div className="mb-7 flex justify-end">
                            <Link
                                to="/forgot-password"
                                className="text-sm font-semibold text-accent transition hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Sign In Button */}
                        <button
                            onClick={handelLogin}
                            className="flex w-full items-center justify-center gap-3 rounded-xl bg-accent p-3.5 font-semibold text-primary shadow-lg shadow-accent/20 transition duration-300 hover:-translate-y-0.5 hover:opacity-90 active:scale-[0.98]"
                        >
                            Sign In
                            <FaArrowRight className="text-sm" />
                        </button>

                        {/* Divider */}
                        <div className="my-6 flex items-center gap-4">
                            <div className="h-px flex-1 bg-gray-200"></div>
                            <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                                Or continue with
                            </span>
                            <div className="h-px flex-1 bg-gray-200"></div>
                        </div>

                        {/* Google Login */}
                        <button
                            onClick={() => googleLogin()}
                            className="flex w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white p-3.5 font-semibold text-secondary transition duration-300 hover:border-accent hover:bg-gray-50 active:scale-[0.98]"
                        >
                            <FcGoogle className="text-xl" />
                            Sign in with Google
                        </button>

                        {/* Register */}
                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-500">
                                Don't have an account?{" "}
                                <Link
                                    to="/register"
                                    className="font-bold text-accent transition hover:underline"
                                >
                                    Create an account
                                </Link>
                            </p>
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
