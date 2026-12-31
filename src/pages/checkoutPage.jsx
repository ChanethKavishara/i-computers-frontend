
import { useState } from "react";
import { getCart, getCartTotal } from "../utils/cart";
import getFormattedPrice from "../utils/priceFormat";
import { useLocation } from "react-router-dom";
import CreateOrderModel from "../component/createOrderModel";

export default function CheckoutPage() {
    const location = useLocation();

    const [cart, setCart] = useState(() => {
        // Handle Buy Now from Product Overview
        if (location.state?.Product) {
            return [
                {
                    product: location.state.Product,
                    quantity: location.state.quantity
                }
            ];
        }

        // Handle Proceed to Checkout from Cart Page
        if (Array.isArray(location.state)) {
            return location.state;
        }

        // Load cart from localStorage
        return getCart();
    });

    return (
        <div className="min-h-screen bg-[#f7f8fc] py-8 sm:py-12 px-4 sm:px-6">

            <div className="max-w-7xl mx-auto">

                {/* Page Header */}
                <div className="mb-10">

                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <span>Home</span>
                        <span>/</span>
                        <span>Shopping Cart</span>
                        <span>/</span>
                        <span className="text-accent font-semibold">
                            Checkout
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">

                        <div>
                            <span className="text-accent font-bold text-sm uppercase tracking-[3px]">
                                Almost there!
                            </span>

                            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-secondary mt-2">
                                Secure Checkout
                            </h1>

                            <p className="text-gray-500 mt-3 text-sm sm:text-base">
                                Review your order and complete your purchase.
                            </p>
                        </div>

                        {/* Checkout Progress */}
                        <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl px-5 py-4 shadow-sm">

                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                    >
                                        <path d="m5 12 4 4L19 6" />
                                    </svg>
                                </div>

                                <span className="text-sm font-semibold text-gray-500">
                                    Cart
                                </span>
                            </div>

                            <div className="w-8 h-[2px] bg-accent"></div>

                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center font-bold text-sm">
                                    2
                                </div>

                                <span className="text-sm font-bold text-secondary">
                                    Checkout
                                </span>
                            </div>

                            <div className="w-8 h-[2px] bg-gray-200"></div>

                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center font-bold text-sm">
                                    3
                                </div>

                                <span className="text-sm font-semibold text-gray-400">
                                    Complete
                                </span>
                            </div>

                        </div>

                    </div>
                </div>

                {/* Main Checkout Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">

                    {/* Left Side - Product Details */}
                    <div className="lg:col-span-2 flex flex-col gap-6">

                        {/* Products Section */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

                            {/* Section Header */}
                            <div className="px-5 sm:px-7 py-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">

                                <div>
                                    <h2 className="text-xl font-bold text-secondary">
                                        Order Items
                                    </h2>

                                    <p className="text-sm text-gray-400 mt-1">
                                        Review the products in your order.
                                    </p>
                                </div>

                                <div className="bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-bold w-fit">
                                    {cart.length} {cart.length === 1 ? "Item" : "Items"}
                                </div>

                            </div>

                            {/* Product List */}
                            <div className="p-5 sm:p-7 flex flex-col gap-5">

                                {cart.length > 0 ? (

                                    cart.map((item, index) => {

                                        return (
                                            <div
                                                key={item.product.productId}
                                                className="group flex flex-col sm:flex-row gap-5 p-4 rounded-2xl border border-gray-100 hover:border-accent/30 hover:shadow-md transition-all duration-300"
                                            >

                                                {/* Product Image */}
                                                <div className="w-full sm:w-36 h-44 sm:h-36 shrink-0 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">

                                                    <img
                                                        className="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-300"
                                                        src={item.product.image}
                                                        alt={item.product.name}
                                                    />

                                                </div>

                                                {/* Product Information */}
                                                <div className="flex-1 flex flex-col justify-between gap-4">

                                                    <div>
                                                        <span className="text-[11px] uppercase tracking-wider font-bold text-accent">
                                                            Product
                                                        </span>

                                                        <h3 className="text-lg font-bold text-secondary mt-1">
                                                            {item.product.name}
                                                        </h3>

                                                        <p className="text-xs text-gray-400 mt-2">
                                                            Product ID: {item.product.productId}
                                                        </p>

                                                        <div className="flex items-center gap-3 mt-3">

                                                            <span className="text-sm text-gray-400 line-through">
                                                                {getFormattedPrice(item.product.lablelledPrice)}
                                                            </span>

                                                            <span className="text-lg font-extrabold text-accent">
                                                                {getFormattedPrice(item.product.price)}
                                                            </span>

                                                        </div>
                                                    </div>

                                                    <div className="flex items-center gap-2 text-xs font-medium text-green-600">
                                                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                        Selected for purchase
                                                    </div>

                                                </div>

                                                {/* Quantity and Total */}
                                                <div className="sm:w-40 shrink-0 flex sm:flex-col justify-between sm:justify-center items-center sm:items-end gap-4 border-t sm:border-t-0 sm:border-l border-gray-100 pt-4 sm:pt-0 sm:pl-5">

                                                    <div className="flex flex-col items-start sm:items-end gap-2">

                                                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                                            Quantity
                                                        </span>

                                                        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl p-1">

                                                            {/* Decrease Quantity */}
                                                            <button
                                                                type="button"
                                                                disabled={item.quantity <= 1}
                                                                className="w-8 h-8 rounded-lg bg-white text-secondary font-bold text-lg shadow-sm hover:bg-accent hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                                                                onClick={() => {
                                                                    const newCart = [...cart];
                                                                    newCart[index].quantity -= 1;

                                                                    if (newCart[index].quantity <= 0) {
                                                                        newCart.splice(index, 1);
                                                                    }

                                                                    setCart(newCart);
                                                                }}
                                                            >
                                                                -
                                                            </button>

                                                            <span className="min-w-5 text-center text-sm font-bold text-secondary">
                                                                {item.quantity}
                                                            </span>

                                                            {/* Increase Quantity */}
                                                            <button
                                                                type="button"
                                                                className="w-8 h-8 rounded-lg bg-white text-secondary font-bold text-lg shadow-sm hover:bg-accent hover:text-white transition-all"
                                                                onClick={() => {
                                                                    const newCart = [...cart];
                                                                    newCart[index].quantity += 1;
                                                                    setCart(newCart);
                                                                }}
                                                            >
                                                                +
                                                            </button>

                                                        </div>

                                                    </div>

                                                    <div className="sm:text-right">

                                                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                                            Item Total
                                                        </span>

                                                        <p className="text-lg font-extrabold text-secondary mt-1 whitespace-nowrap">
                                                            {getFormattedPrice(item.product.price * item.quantity)}
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>
                                        );
                                    })

                                ) : (

                                    <div className="py-14 flex flex-col items-center text-center">

                                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-5">
                                            <svg
                                                width="36"
                                                height="36"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                className="text-gray-400"
                                            >
                                                <circle cx="9" cy="21" r="1" />
                                                <circle cx="20" cy="21" r="1" />
                                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                                            </svg>
                                        </div>

                                        <h3 className="text-xl font-bold text-secondary">
                                            Your checkout is empty
                                        </h3>

                                        <p className="text-sm text-gray-400 mt-2">
                                            There are no products available for checkout.
                                        </p>

                                    </div>

                                )}

                            </div>
                        </div>

                        {/* Delivery Information Card */}
                        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-7">

                            <div className="flex items-start gap-4">

                                <div className="w-12 h-12 shrink-0 bg-accent/10 text-accent rounded-2xl flex items-center justify-center">

                                    <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                    >
                                        <path d="M3 7h11v11H3z" />
                                        <path d="M14 11h4l3 3v4h-7z" />
                                        <circle cx="7.5" cy="18.5" r="1.5" />
                                        <circle cx="17.5" cy="18.5" r="1.5" />
                                    </svg>

                                </div>

                                <div className="flex-1">
                                    <h2 className="text-lg font-bold text-secondary">
                                        Delivery Information
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                                        Your delivery address and contact details will be collected before placing your order.
                                    </p>
                                </div>

                            </div>

                            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">

                                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                                    <svg
                                        width="21"
                                        height="21"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        className="text-accent"
                                    >
                                        <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z" />
                                        <circle cx="12" cy="9" r="2" />
                                    </svg>

                                    <span className="text-sm font-semibold text-gray-600">
                                        Delivery Address
                                    </span>
                                </div>

                                <div className="flex items-center gap-3 bg-gray-50 rounded-xl p-4">
                                    <svg
                                        width="21"
                                        height="21"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.7"
                                        className="text-accent"
                                    >
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.73 2.03z" />
                                    </svg>

                                    <span className="text-sm font-semibold text-gray-600">
                                        Contact Details
                                    </span>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Right Side - Order Summary */}
                    <div className="lg:col-span-1">

                        <div className="bg-white rounded-3xl border border-gray-100 shadow-lg overflow-hidden lg:sticky lg:top-8">

                            {/* Summary Header */}
                            <div className="bg-secondary px-6 py-6">

                                <div className="flex items-center gap-3">

                                    <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center text-white">

                                        <svg
                                            width="23"
                                            height="23"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.8"
                                        >
                                            <path d="M8 6h13" />
                                            <path d="M8 12h13" />
                                            <path d="M8 18h13" />
                                            <path d="M3 6h.01" />
                                            <path d="M3 12h.01" />
                                            <path d="M3 18h.01" />
                                        </svg>

                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-white">
                                            Order Summary
                                        </h2>

                                        <p className="text-xs text-white/60 mt-1">
                                            Your purchase details
                                        </p>
                                    </div>

                                </div>

                            </div>

                            {/* Summary Body */}
                            <div className="p-6">

                                {/* Item Count */}
                                <div className="flex justify-between items-center mb-5">

                                    <span className="text-sm text-gray-500">
                                        Total Products
                                    </span>

                                    <span className="text-sm font-bold text-secondary">
                                        {cart.reduce((total, item) => total + item.quantity, 0)}
                                    </span>

                                </div>

                                {/* Subtotal */}
                                <div className="flex justify-between items-center mb-4">

                                    <span className="text-sm text-gray-500">
                                        Subtotal
                                    </span>

                                    <span className="text-sm font-semibold text-secondary">
                                        {getFormattedPrice(getCartTotal(cart))}
                                    </span>

                                </div>

                                {/* Discount */}
                                <div className="flex justify-between items-center mb-5">

                                    <span className="text-sm text-gray-500">
                                        Discount
                                    </span>

                                    <span className="text-sm font-semibold text-green-600">
                                        LKR 0.00
                                    </span>

                                </div>

                                {/* Shipping */}
                                <div className="flex justify-between items-center mb-5">

                                    <span className="text-sm text-gray-500">
                                        Delivery Fee
                                    </span>

                                    <span className="text-xs font-semibold text-gray-400">
                                        Calculated later
                                    </span>

                                </div>

                                {/* Divider */}
                                <div className="border-t border-dashed border-gray-200 my-5"></div>

                                {/* Grand Total */}
                                <div className="mb-6">

                                    <div className="flex justify-between items-center gap-3">

                                        <span className="text-base font-bold text-secondary">
                                            Grand Total
                                        </span>

                                        <span className="text-2xl font-extrabold text-accent whitespace-nowrap">
                                            {getFormattedPrice(getCartTotal(cart))}
                                        </span>

                                    </div>

                                    <p className="text-xs text-gray-400 mt-2">
                                        Final delivery charges may be calculated separately.
                                    </p>

                                </div>

                                {/* Place Order Component */}
                                <div className={cart.length === 0 ? "pointer-events-none opacity-50" : ""}>
                                    <CreateOrderModel cart={cart} />
                                </div>

                                {/* Security Information */}
                                <div className="mt-5 flex items-start gap-3 bg-green-50 rounded-xl p-4">

                                    <svg
                                        width="20"
                                        height="20"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="text-green-600 shrink-0"
                                    >
                                        <rect x="3" y="11" width="18" height="11" rx="2" />
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                    </svg>

                                    <div>
                                        <p className="text-xs font-bold text-green-700">
                                            Secure Checkout
                                        </p>

                                        <p className="text-[11px] text-green-600 mt-1 leading-relaxed">
                                            Your order information is securely submitted to our system.
                                        </p>
                                    </div>

                                </div>

                                {/* Customer Support */}
                                <div className="mt-5 text-center">

                                    <p className="text-xs text-gray-400">
                                        Need help with your order?
                                    </p>

                                    <p className="text-sm font-bold text-accent mt-1">
                                        We are here to help you.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* Footer Note */}
                <div className="mt-10 text-center">

                    <p className="text-xs text-gray-400">
                        Thank you for choosing U-Computers.
                    </p>

                </div>

            </div>

        </div>
    );
}
