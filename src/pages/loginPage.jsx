
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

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
        <div className="flex min-h-screen w-full items-center justify-center bg-[url('/login-bg.jpg')] bg-cover bg-center bg-no-repeat">

            {/* Left Side - Background */}
            <div className="hidden h-screen w-1/2 md:block">
            </div>

            {/* Right Side - Login Form */}
            <div className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 md:w-1/2 md:px-8">

                <div className="flex min-h-[450px] w-full max-w-[400px] flex-col items-center justify-center rounded-xl bg-white/20 p-6 shadow-2xl backdrop-blur-lg sm:min-h-[500px] sm:p-8">

                    <h1 className="mb-8 text-3xl font-bold text-secondary sm:text-4xl">
                        Sign In
                    </h1>

                    {/* Email */}
                    <input
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}
                        value={email}
                        type="text"
                        placeholder="e-mail"
                        className="mb-6 w-full rounded-lg border border-gray-300 p-3 shadow-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />

                    {/* Password */}
                    <input
                        onChange={(e) => {
                            setPassword(e.target.value);
                        }}
                        value={password}
                        type="password"
                        placeholder="password"
                        className="w-full rounded-lg border border-gray-300 p-3 shadow-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />

                    {/* Forgot Password */}
                    <p className="mb-6 mt-3 w-full text-right text-sm text-secondary sm:text-base">
                        Forget password?
                        <Link
                            to="/forgot-password"
                            className="text-accent hover:underline"
                        >
                            {" "}click here
                        </Link>
                    </p>

                    {/* Sign In Button */}
                    <button
                        onClick={handelLogin}
                        className="w-full rounded-lg bg-accent p-3 text-primary transition duration-300 hover:opacity-90 active:scale-[0.98]"
                    >
                        Sign In
                    </button>

                    {/* Register */}
                    <p className="mt-6 w-full text-center text-sm text-secondary sm:text-base">
                        Don't have an account?
                        <Link
                            to="/forgot-password"
                            className="text-accent hover:underline"
                        >
                            {" "}Register
                        </Link>
                    </p>

                </div>

            </div>

        </div>
    );
}
