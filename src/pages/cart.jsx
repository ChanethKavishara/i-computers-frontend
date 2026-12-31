import { useState } from "react";
import { addToCart, getCart, getCartTotal } from "../utils/cart";
import getFormattedPrice from "../utils/priceFormat";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
    const [cart, setCart] = useState(getCart());
    const navigate = useNavigate();

    return (
        // Main cart page container
        <div className="w-full min-h-screen bg-accent/5 flex flex-col items-center p-4 sm:p-6 md:p-10 gap-6">

            {/* Cart Page Heading */}
            <div className="w-full max-w-5xl flex flex-col gap-2">
                <h1 className="text-3xl md:text-4xl font-bold text-secondary">
                    Shopping Cart
                </h1>

                <p className="text-sm text-gray-500">
                    Review your selected products before checkout.
                </p>
            </div>

            {/* Cart Items */}
            <div className="w-full max-w-5xl flex flex-col gap-5">

                {
                    cart.map(
                        (item) => {
                            return (
                                // Individual Product Card
                                <div
                                    key={item.product.productId}
                                    className="group bg-white w-full min-h-[180px] rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row p-4 sm:p-5 gap-5 relative"
                                >

                                    {/* Product Image */}
                                    <div className="w-full sm:w-[150px] h-[180px] sm:h-[140px] shrink-0 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
                                        <img
                                            className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                                            src={item.product.image}
                                            alt={item.product.name}
                                        />
                                    </div>

                                    {/* Product Details */}
                                    <div className="flex-1 flex flex-col justify-center gap-2">

                                        {/* Product Name */}
                                        <h2 className="text-lg md:text-xl font-bold text-gray-800">
                                            {item.product.name}
                                        </h2>

                                        {/* Product ID */}
                                        <p className="text-xs text-gray-400 font-medium tracking-wide">
                                            Product ID: {item.product.productId}
                                        </p>

                                        {/* Product Price */}
                                        <div className="flex flex-wrap items-center gap-3 mt-1">

                                            {/* Original Price */}
                                            <span className="text-sm text-gray-400 line-through">
                                                {getFormattedPrice(item.product.lablelledPrice)}
                                            </span>

                                            {/* Current Price */}
                                            <p className="text-accent font-bold text-xl">
                                                {getFormattedPrice(item.product.price)}
                                            </p>

                                        </div>

                                        {/* Availability Label */}
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                            <span className="text-xs font-medium text-green-600">
                                                Selected for purchase
                                            </span>
                                        </div>

                                    </div>

                                    {/* Quantity Controls */}
                                    <div className="sm:w-[160px] flex sm:flex-col justify-between sm:justify-center items-center gap-3 border-t sm:border-t-0 sm:border-l border-gray-100 pt-4 sm:pt-0 sm:pl-5">

                                        {/* Quantity Label */}
                                        <span className="text-sm font-semibold text-gray-500">
                                            Quantity
                                        </span>

                                        {/* Quantity Buttons */}
                                        <div className="w-[125px] h-[42px] border border-gray-200 rounded-xl flex items-center justify-between px-2 bg-gray-50">

                                            {/* Decrease Quantity */}
                                            <button
                                                className="w-8 h-8 rounded-lg text-gray-600 font-bold text-xl hover:bg-primary/10 hover:text-primary transition-all duration-200 active:scale-90"
                                                onClick={() => {
                                                    addToCart(item.product, -1);
                                                    setCart(getCart());
                                                }}
                                            >
                                                -
                                            </button>

                                            {/* Current Quantity */}
                                            <span className="text-base font-bold text-gray-800">
                                                {item.quantity}
                                            </span>

                                            {/* Increase Quantity */}
                                            <button
                                                className="w-8 h-8 rounded-lg text-gray-600 font-bold text-xl hover:bg-primary/10 hover:text-primary transition-all duration-200 active:scale-90"
                                                onClick={() => {
                                                    addToCart(item.product, 1);
                                                    setCart(getCart());
                                                }}
                                            >
                                                +
                                            </button>

                                        </div>

                                        {/* Total Price */}
                                        <div className="flex flex-col items-center gap-1 mt-2">

                                            <span className="text-xs font-medium text-gray-400">
                                                Total Price
                                            </span>

                                            <span className="text-lg font-bold text-accent whitespace-nowrap">
                                                {getFormattedPrice(item.product.price * item.quantity)}
                                            </span>

                                        </div>

                                    </div>

                                </div>
                            );
                        }
                    )
                }

            </div>

            {/* Order Summary / Total Bill Section */}
            <div className="w-full max-w-5xl flex justify-center">

                <div className="w-full md:w-[420px] bg-white rounded-2xl border border-gray-100 shadow-lg overflow-hidden">

                    {/* Bill Header */}
                    <div className="bg-accent/10 p-5 border-b border-gray-100">
                        <h2 className="text-xl font-bold text-secondary">
                            Order Summary
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Your order payment details
                        </p>
                    </div>

                    {/* Bill Details */}
                    <div className="p-5 flex flex-col gap-5">

                        {/* Subtotal */}
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-500">
                                Subtotal
                            </span>

                            <span className="text-sm font-semibold text-gray-800">
                                {
                                    getFormattedPrice(getCartTotal(cart))
                                }
                            </span>
                        </div>

                        {/* Discount */}
                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-500">
                                Discount
                            </span>

                            <span className="text-sm font-semibold text-green-600">
                                - LKR 0.00
                            </span>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-dashed border-gray-200"></div>

                        {/* Grand Total */}
                        <div className="flex justify-between items-center gap-3">
                            <div className="flex flex-col gap-1">
                                <span className="text-base font-bold text-secondary">
                                    Grand Total
                                </span>

                                <span className="text-xs text-gray-400">
                                    Including all charges
                                </span>
                            </div>

                            <span className="text-2xl font-extrabold text-accent whitespace-nowrap">
                                {
                                    getFormattedPrice(getCartTotal(cart))
                                }
                            </span>
                        </div>

                        {/* Checkout Button */}
                        <button
                            className="w-full h-[52px] bg-accent text-white font-bold rounded-xl shadow-md hover:brightness-110 hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer"
                            onClick={
                                ()=>{
                                    navigate("/checkout",{
                                        state : cart
                                    })

                                }
                            }
                        >
                            Proceed to Checkout
                        </button>

                        {/* Payment Information */}
                        <div className="flex items-center justify-center gap-2 text-gray-400">
                            <span className="text-xs">
                                Secure checkout experience
                            </span>
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}