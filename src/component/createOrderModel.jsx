
import { useState } from "react";
import toast from "react-hot-toast";
import api from "../utils/api";

export default function CreateOrderModel(props) {
    const [isModelOpen, setIsModelOpen] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [addressLineOne, setAddressLineOne] = useState("");
    const [addressLineTwo, setAddressLineTwo] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [postalCode, setPostalCode] = useState("");
    const [mobile, setMobile] = useState("");

    const cart = props.cart || [];

    async function createOder() {
        try {
            const token = localStorage.getItem("token");

            const data = {
                firstName,
                lastName,
                addressLineOne,
                addressLineTwo,
                city,
                state,
                postalCode,
                mobile,
                items: []
            };

            for (let i = 0; i < cart.length; i++) {
                const item = cart[i];

                data.items.push({
                    productId: item.product.productId,
                    quantity: item.quantity
                });
            }

            await api.post("/orders", data, {
                headers: {
                    "Authorization": "Bearer " + token
                }
            });

            toast.success("Oder created successfully!");
            setIsModelOpen(false);

        } catch (error) {

            console.log("ORDER ERROR:", error);
            console.log("BACKEND RESPONSE:", error.response?.data);

            toast.error(
                error.response?.data?.message ||
                error.message ||
                "An error occurred while creating the order."
            );
        }
    }

    // Common input styling
    const inputStyle = "w-full h-12 pl-11 pr-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-accent focus:ring-4 focus:ring-accent/10";

    // Common label styling
    const labelStyle = "block text-sm font-semibold text-gray-700 mb-2";

    // Common input icon container
    const iconStyle = "absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none";

    return (
        <>
            {/* Proceed to Checkout Button */}
            <button
                type="button"
                className="w-full h-14 bg-accent text-white font-bold rounded-xl shadow-md hover:brightness-110 hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-3"
                onClick={() => {
                    setIsModelOpen(true);
                }}
            >
                <span>Proceed to Checkout</span>

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                </svg>
            </button>

            {/* Shipping Details Modal */}
            {isModelOpen && (
                <div className="fixed inset-0 z-[9999] bg-gray-950/60 backdrop-blur-sm flex justify-center items-center p-3 sm:p-5">

                    <div className="w-full max-w-3xl max-h-[calc(100vh-2rem)] bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col">

                        {/* Modal Header */}
                        <div className="relative px-5 sm:px-8 py-6 bg-white border-b border-gray-100 shrink-0">

                            <div className="flex justify-between items-start gap-4">

                                <div className="flex items-start gap-4">

                                    <div className="w-12 h-12 shrink-0 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="25"
                                            height="25"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <rect x="3" y="4" width="18" height="16" rx="2" />
                                            <path d="M7 8h10" />
                                            <path d="M7 12h6" />
                                            <path d="M7 16h4" />
                                        </svg>
                                    </div>

                                    <div>
                                        <h1 className="text-xl sm:text-2xl font-extrabold text-secondary">
                                            Complete Your Order
                                        </h1>

                                        <p className="text-sm text-gray-500 mt-1">
                                            Provide your details to arrange your delivery.
                                        </p>
                                    </div>

                                </div>

                                {/* Close Button */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsModelOpen(false);
                                    }}
                                    className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200 cursor-pointer"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="21"
                                        height="21"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </svg>
                                </button>

                            </div>

                            {/* Checkout Progress */}
                            <div className="flex items-center gap-3 mt-6">

                                <div className="flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-full bg-accent text-white flex items-center justify-center text-xs font-bold">
                                        1
                                    </div>

                                    <span className="text-xs sm:text-sm font-semibold text-secondary">
                                        Shipping Details
                                    </span>
                                </div>

                                <div className="flex-1 h-[2px] bg-gray-100"></div>

                                <div className="flex items-center gap-2">
                                    <div className="w-7 h-7 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-xs font-bold">
                                        2
                                    </div>

                                    <span className="text-xs sm:text-sm font-medium text-gray-400">
                                        Place Order
                                    </span>
                                </div>

                            </div>

                        </div>

                        {/* Modal Body */}
                        <div className="p-5 sm:p-8 overflow-y-auto bg-gray-50/60 flex-1 min-h-0">

                            {/* Personal Information */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 mb-5">

                                <div className="flex items-center gap-3 mb-6">

                                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="21"
                                            height="21"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <circle cx="12" cy="8" r="4" />
                                            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                        </svg>
                                    </div>

                                    <div>
                                        <h2 className="font-bold text-secondary">
                                            Personal Information
                                        </h2>

                                        <p className="text-xs text-gray-400 mt-0.5">
                                            Your contact information
                                        </p>
                                    </div>

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    {/* First Name */}
                                    <div>
                                        <label className={labelStyle}>
                                            First Name
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <circle cx="12" cy="8" r="4" />
                                                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="Enter first name"
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Last Name */}
                                    <div>
                                        <label className={labelStyle}>
                                            Last Name
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <circle cx="12" cy="8" r="4" />
                                                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="Enter last name"
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Mobile Number */}
                                    <div className="sm:col-span-2">

                                        <label className={labelStyle}>
                                            Mobile Number
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <rect x="6" y="2" width="12" height="20" rx="2" />
                                                    <path d="M11 18h2" />
                                                </svg>
                                            </div>

                                            <input
                                                type="tel"
                                                className={inputStyle}
                                                placeholder="Enter mobile number"
                                                value={mobile}
                                                onChange={(e) => setMobile(e.target.value)}
                                            />
                                        </div>

                                        <p className="text-xs text-gray-400 mt-2">
                                            We will use this number for delivery updates.
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* Delivery Information */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6">

                                <div className="flex items-center gap-3 mb-6">

                                    <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="21"
                                            height="21"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                                            <circle cx="12" cy="10" r="2" />
                                        </svg>
                                    </div>

                                    <div>
                                        <h2 className="font-bold text-secondary">
                                            Delivery Address
                                        </h2>

                                        <p className="text-xs text-gray-400 mt-0.5">
                                            Where should we deliver your order?
                                        </p>
                                    </div>

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                    {/* Address Line One */}
                                    <div className="sm:col-span-2">

                                        <label className={labelStyle}>
                                            Address Line 1
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M3 10 12 3l9 7" />
                                                    <path d="M5 9v12h14V9" />
                                                    <path d="M9 21v-7h6v7" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="House number, street name"
                                                value={addressLineOne}
                                                onChange={(e) => setAddressLineOne(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Address Line Two */}
                                    <div className="sm:col-span-2">

                                        <label className={labelStyle}>
                                            Address Line 2
                                            <span className="text-gray-400 font-normal ml-2">
                                                (Optional)
                                            </span>
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M3 10 12 3l9 7" />
                                                    <path d="M5 9v12h14V9" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="Apartment, floor, landmark"
                                                value={addressLineTwo}
                                                onChange={(e) => setAddressLineTwo(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* City */}
                                    <div>

                                        <label className={labelStyle}>
                                            City
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M3 21h18" />
                                                    <path d="M5 21V7l8-4v18" />
                                                    <path d="M19 21V11l-6-4" />
                                                    <path d="M9 9v.01" />
                                                    <path d="M9 12v.01" />
                                                    <path d="M9 15v.01" />
                                                    <path d="M9 18v.01" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="Enter city"
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* State */}
                                    <div>

                                        <label className={labelStyle}>
                                            State / Province
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="Enter state / province"
                                                value={state}
                                                onChange={(e) => setState(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                    {/* Postal Code */}
                                    <div>

                                        <label className={labelStyle}>
                                            Postal Code
                                        </label>

                                        <div className="relative">
                                            <div className={iconStyle}>
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="18"
                                                    height="18"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                                    <path d="M3 10h18" />
                                                    <path d="M7 15h4" />
                                                </svg>
                                            </div>

                                            <input
                                                type="text"
                                                className={inputStyle}
                                                placeholder="Enter postal code"
                                                value={postalCode}
                                                onChange={(e) => setPostalCode(e.target.value)}
                                            />
                                        </div>
                                    </div>

                                </div>

                            </div>

                            {/* Information Note */}
                            <div className="mt-5 flex items-start gap-3 bg-accent/5 border border-accent/10 rounded-xl p-4">

                                <div className="text-accent mt-0.5 shrink-0">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="19"
                                        height="19"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 16v-4" />
                                        <path d="M12 8h.01" />
                                    </svg>
                                </div>

                                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                    Please make sure your delivery information is correct before placing your order.
                                    This helps us deliver your products without delays.
                                </p>

                            </div>

                        </div>

                        {/* Modal Footer */}
                        <div className="px-5 sm:px-8 py-5 bg-white border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-between items-center gap-4 shrink-0">

                            <div className="flex items-center gap-2 text-gray-400">

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="17"
                                    height="17"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <rect x="3" y="11" width="18" height="11" rx="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>

                                <span className="text-xs font-medium">
                                    Secure Order Submission
                                </span>

                            </div>

                            <div className="w-full sm:w-auto flex flex-col-reverse sm:flex-row gap-3">

                                {/* Cancel Button */}
                                <button
                                    type="button"
                                    className="w-full sm:w-auto px-6 h-12 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 cursor-pointer"
                                    onClick={() => {
                                        setIsModelOpen(false);
                                    }}
                                >
                                    Cancel
                                </button>

                                {/* Place Order Button */}
                                <button
                                    type="button"
                                    className="w-full sm:w-auto px-7 h-12 bg-accent text-white font-bold rounded-xl shadow-md hover:brightness-110 hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-3"
                                    onClick={createOder}
                                >
                                    <span>Place Order</span>

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="19"
                                        height="19"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                    </svg>
                                </button>

                            </div>

                        </div>

                    </div>
                </div>
            )}
        </>
    );
}
