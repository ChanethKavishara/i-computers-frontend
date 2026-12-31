
import { Link } from "react-router-dom";
import { BiCart } from "react-icons/bi";
import { FaUserCircle } from "react-icons/fa";
import { useEffect, useState } from "react";
import api from "../utils/api";

export default function Header() {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get logged-in user data
    useEffect(() => {

            const loadUser = async () => {

                const token = localStorage.getItem("token");

                if (!token) {
                    setUser(null);
                    setLoading(false);
                    return;
                }

                try {
                    const response = await api.get("/users/me", {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    });

                    setUser(response.data);

                } catch (error) {
                    console.log(error);
                    setUser(null);

                } finally {
                    setLoading(false);
                }
            };

            loadUser();

            // Listen for profile updates
            window.addEventListener("userUpdated", loadUser);

            return () => {
                window.removeEventListener("userUpdated", loadUser);
            };

        }, []);

    return (
        // Main header container
        <header className="sticky top-0 z-50 w-full shrink-0 bg-gradient-to-r from-accent via-accent to-accent/95 backdrop-blur-md border-b border-primary/10 shadow-md">

            {/* Decorative top accent line */}
            <div className="h-[3px] w-full bg-gradient-to-r from-primary/0 via-primary to-primary/0"></div>

            {/* Header inner row */}
            <div className="relative flex min-h-[84px] w-full items-center justify-between px-4 sm:px-6 md:px-10">

                {/* Business Logo */}
                <Link
                    to="/"
                    aria-label="Go to home page"
                    className="group flex h-[84px] w-[150px] shrink-0 items-center justify-start rounded-xl md:w-[200px] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                >
                    <img
                        src="/U-Computers-Logo.png"
                        alt="Logo"
                        className="h-[56px] w-auto object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105 md:h-[66px]"
                    />
                </Link>

                {/* Navigation Links */}
                <nav
                    aria-label="Main navigation"
                    className="hidden flex-1 items-center justify-center sm:flex"
                >
                    <div className="flex items-center gap-1 rounded-full border border-primary/10 bg-primary/5 p-1.5 shadow-inner md:gap-2">

                        <Link
                            to="/"
                            className="relative rounded-full px-4 py-2 text-[15px] font-semibold tracking-wide text-primary transition-all duration-300 hover:bg-white/10 hover:text-primary hover:shadow-sm md:px-6 md:text-[16px]"
                        >
                            Home
                        </Link>

                        <Link
                            to="/products"
                            className="relative rounded-full px-4 py-2 text-[15px] font-semibold tracking-wide text-primary transition-all duration-300 hover:bg-white/10 hover:text-primary hover:shadow-sm md:px-6 md:text-[16px]"
                        >
                            Products
                        </Link>

                        <Link
                            to="/contact-us"
                            className="relative rounded-full px-4 py-2 text-[15px] font-semibold tracking-wide text-primary transition-all duration-300 hover:bg-white/10 hover:text-primary hover:shadow-sm md:px-6 md:text-[16px]"
                        >
                            Contact Us
                        </Link>

                    </div>
                </nav>

                {/* Right Side - User Profile and Cart */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                    {/* User Profile / Login */}
                    <Link
                        to={user ? "/user-data" : "/login"}
                        className="group mr-2 flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/10 px-3 py-2 text-primary shadow-sm transition-all duration-300 hover:bg-primary/20 hover:shadow-md"
                    >
                        <FaUserCircle className="text-2xl" />

                        <div className="hidden sm:block">

                            <p className="text-xs text-primary/70">
                                {loading
                                    ? "Please wait"
                                    : user
                                        ? "Welcome"
                                        : "Welcome"}
                            </p>

                            <p className="text-sm font-bold">
                                {loading
                                    ? "Loading..."
                                    : user
                                        ? `${user.firstName} ${user.lastName}`
                                        : "Login"}
                            </p>

                        </div>
                    </Link>

                    {/* Shopping Cart */}
                    <Link
                        to="/cart"
                        aria-label="Open shopping cart"
                        title="Cart"
                        className="group relative flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/20 hover:text-primary hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 active:scale-95"
                    >
                        <BiCart className="text-3xl transition-transform duration-300 group-hover:scale-110" />

                        <span className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-primary/0 transition-all duration-300 group-hover:ring-primary/20"></span>
                    </Link>

                </div>

            </div>

            {/* Mobile Navigation Bar */}
            <nav
                aria-label="Mobile navigation"
                className="flex items-center justify-around border-t border-primary/10 bg-primary/5 px-3 py-2 sm:hidden"
            >

                <Link
                    to="/"
                    className="rounded-full px-4 py-1.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-white/10 hover:text-primary active:scale-95"
                >
                    Home
                </Link>

                <Link
                    to="/products"
                    className="rounded-full px-4 py-1.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-white/10 hover:text-primary active:scale-95"
                >
                    Products
                </Link>

                <Link
                    to="/contact-us"
                    className="rounded-full px-4 py-1.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-white/10 hover:text-primary active:scale-95"
                >
                    Contact Us
                </Link>

            </nav>

        </header>
    );
}
