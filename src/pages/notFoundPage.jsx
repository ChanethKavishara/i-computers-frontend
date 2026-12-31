
import { Link } from "react-router-dom";
import { FaHome, FaArrowLeft, FaSearch } from "react-icons/fa";

export default function NotFoundPage() {
    return (
        <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-2xl text-center">

                {/* 404 Illustration */}
                <div className="relative mb-6">
                    <h1 className="text-[120px] sm:text-[170px] font-extrabold leading-none tracking-tight text-[#4642d7]/10 select-none">
                        404
                    </h1>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-white shadow-lg rounded-2xl p-5 sm:p-7">
                            <FaSearch className="text-4xl sm:text-5xl text-[#4642d7]" />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                    <p className="text-sm font-bold tracking-[0.3em] text-[#4642d7] uppercase">
                        Page Not Found
                    </p>

                    <h2 className="text-2xl sm:text-4xl font-bold text-gray-800">
                        Oops! Lost in Space?
                    </h2>

                    <p className="text-gray-500 text-sm sm:text-base leading-7 max-w-md mx-auto">
                        The page you're looking for doesn't exist, has been
                        moved, or is temporarily unavailable.
                        Don't worry, let's get you back on track.
                    </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">

                    <Link
                        to="/"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#4642d7] text-white font-semibold shadow-md hover:bg-[#3531b5] hover:shadow-lg transition-all duration-300"
                    >
                        <FaHome />
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-700 font-semibold hover:bg-gray-100 transition-all duration-300"
                    >
                        <FaArrowLeft />
                        Go Back
                    </button>

                </div>

                {/* Footer */}
                <div className="mt-12 border-t border-gray-200 pt-6">
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} U-COMPUTERS.
                        All rights reserved.
                    </p>
                </div>

            </div>
        </div>
    );
}
