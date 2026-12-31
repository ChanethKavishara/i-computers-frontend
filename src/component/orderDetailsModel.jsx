
import { useState } from "react";

import {
    FaEye,
    FaTimes,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaMapMarkerAlt,
    FaBoxOpen,
    FaCalendarAlt,
    FaClipboardList,
    FaStickyNote,
    FaReceipt,
    FaEdit,
    FaBan
} from "react-icons/fa";

import getFormattedPrice from "../utils/priceFormat";
import api from "../utils/api";
import toast from "react-hot-toast";


export default function OrderDetailsModel(props) {

    // Control Order Details Modal
    const [isModelOpen, setIsModelOpen] = useState(false);

    // Get Order Details From Props
    const order = props.order;
    const refresh = props.refresh;

    // Store Selected Order Status
    const [selectedStatus, setSelectedStatus] = useState(
        order?.status || "Pending"
    );

    // Store Editable Order Notes
    const [orderNotes, setOrderNotes] = useState(
        order?.notes || ""
    );

    //check now in updating
    const [isUpadating,setIsUpdating] = useState(false);
    // Common Information Card Styling
    const infoCardStyle =
        "rounded-xl border border-gray-100 bg-white p-4";

    // Common Label Styling
    const labelStyle =
        "mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-gray-400";

    // Common Value Styling
    const valueStyle =
        "break-words text-sm font-semibold text-secondary";


    async function updateOrder(){

        setIsUpdating(true);

        const token = localStorage.getItem("token")

        try {
            await api.put("/orders/"+order.orderId,
                {
                    notes : orderNotes,
                    status : selectedStatus
                },
                {
                    headers : {
                        "Authorization" : "Bearer "+token
                    }
                }
            )
            toast.success("order updated successfuly")
            refresh()
            setIsModelOpen(false);
        } catch (error) {
            console.log(error)
            toast.error("Failed to update Order")
        }finally{
            setIsUpdating(false);
        }
    }

    return (
        <>

            {/* View Order Details Button */}
            <button
                type="button"
                title="View Order Details"
                onClick={() => {
                    setIsModelOpen(true);
                }}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 transition-all duration-200 hover:bg-indigo-100 hover:text-indigo-700 active:scale-95"
            >
                <FaEye size={17} />
            </button>


            {/* Order Details Modal */}
            {isModelOpen && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/60 p-3 backdrop-blur-sm sm:p-5">

                    <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-gray-50 shadow-2xl sm:rounded-3xl">


                        {/* Modal Header */}
                        <div className="flex items-center justify-between gap-4 border-b border-gray-100 bg-white px-5 py-5 sm:px-8">

                            <div className="flex items-center gap-3">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                    <FaClipboardList size={22} />
                                </div>

                                <div>

                                    <h2 className="text-lg font-extrabold text-secondary sm:text-2xl">
                                        Order Details
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-400 sm:text-sm">
                                        Complete information about this order
                                    </p>

                                </div>

                            </div>


                            {/* Close Modal Button */}
                            <button
                                type="button"
                                title="Close"
                                onClick={() => {
                                    setIsModelOpen(false);
                                }}
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-gray-400 transition-all duration-200 hover:bg-red-50 hover:text-red-500"
                            >
                                <FaTimes size={19} />
                            </button>

                        </div>


                        {/* Modal Body */}
                        <div className="flex-1 overflow-y-auto p-4 sm:p-7">


                            {/* Order Summary Header */}
                            <div className="mb-5 flex flex-col justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-5 sm:flex-row sm:items-center">

                                <div>

                                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                        Order Reference
                                    </p>

                                    <h3 className="text-xl font-extrabold text-secondary sm:text-2xl">
                                        {order?.orderId || "N/A"}
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-400">
                                        <FaCalendarAlt className="mr-1 inline" />

                                        {order?.date
                                            ? new Date(order.date).toLocaleString()
                                            : "Date unavailable"
                                        }
                                    </p>

                                </div>


                                {/* Current Order Status */}
                                <div>

                                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400 sm:text-right">
                                        Current Order Status
                                    </p>

                                    <span className="inline-flex items-center rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-700">

                                        <span className="mr-2 h-2 w-2 rounded-full bg-amber-500"></span>

                                        {order?.status || "Pending"}

                                    </span>

                                </div>

                            </div>


                            {/* Order Status Management */}
                            <div className="mb-5 rounded-2xl border border-indigo-100 bg-white p-5 sm:p-6">

                                {/* Section Heading */}
                                <div className="mb-5 flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                        <FaEdit size={18} />
                                    </div>

                                    <div>

                                        <h3 className="font-bold text-secondary">
                                            Manage Order Status
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            Update or cancel this customer order
                                        </p>

                                    </div>

                                </div>


                                {/* Status Dropdown and Update Button */}
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">

                                    <div className="flex-1">

                                        <label
                                            htmlFor="orderStatus"
                                            className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-400"
                                        >
                                            Select New Status
                                        </label>

                                        {/* Order Status Dropdown */}
                                        <select
                                            id="orderStatus"
                                            value={selectedStatus}
                                            onChange={(e) => {
                                                setSelectedStatus(e.target.value);
                                            }}
                                            className="h-12 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm font-semibold text-secondary outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                        >

                                            <option value="Pending">
                                                Pending
                                            </option>

                                            <option value="Processing">
                                                Processing
                                            </option>

                                            <option value="Shipped">
                                                Shipped
                                            </option>

                                            <option value="Delivered">
                                                Delivered
                                            </option>

                                        </select>

                                    </div>


                                    {/* Update Status Button */}
                                    <button
                                        type="button"
                                        className="flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-bold text-white transition hover:bg-indigo-700 active:scale-95"
                                        onClick={updateOrder}
                                        disabled = {isUpadating}
                                    >
                                        <FaEdit size={15} />
                                        {isUpadating ? "Updating..... " : "Update Status"}
                                    </button>

                                </div>


                                {/* Cancel Order Button */}
                                <div className="mt-4 border-t border-gray-100 pt-4">

                                    <button
                                        type="button"
                                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:border-red-300 hover:bg-red-100 active:scale-[0.99] sm:w-auto"
                                    >
                                        <FaBan size={15} />
                                        Cancel Order
                                    </button>

                                </div>

                            </div>


                            {/* Customer Information */}
                            <div className="mb-5 rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">

                                {/* Section Heading */}
                                <div className="mb-5 flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                        <FaUser size={18} />
                                    </div>

                                    <div>

                                        <h3 className="font-bold text-secondary">
                                            Customer Information
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            Customer contact details
                                        </p>

                                    </div>

                                </div>


                                {/* Customer Details */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    {/* Customer Name */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            <FaUser />
                                            Customer Name
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.fristName || ""} {order?.lastName || ""}
                                        </p>

                                    </div>


                                    {/* Email */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            <FaEnvelope />
                                            Email Address
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.email || "N/A"}
                                        </p>

                                    </div>


                                    {/* Mobile */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            <FaPhone />
                                            Mobile Number
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.mobile || "N/A"}
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* Delivery Address */}
                            <div className="mb-5 rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">

                                {/* Section Heading */}
                                <div className="mb-5 flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                        <FaMapMarkerAlt size={18} />
                                    </div>

                                    <div>

                                        <h3 className="font-bold text-secondary">
                                            Delivery Information
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            Customer delivery address
                                        </p>

                                    </div>

                                </div>


                                {/* Address Details */}
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                                    {/* Address Line One */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            <FaMapMarkerAlt />
                                            Address Line 1
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.addressLineOne || "N/A"}
                                        </p>

                                    </div>


                                    {/* Address Line Two */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            <FaMapMarkerAlt />
                                            Address Line 2
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.addressLineTwo || "Not provided"}
                                        </p>

                                    </div>


                                    {/* City */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            City
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.city || "N/A"}
                                        </p>

                                    </div>


                                    {/* State */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            State / Province
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.state || "N/A"}
                                        </p>

                                    </div>


                                    {/* Postal Code */}
                                    <div className={infoCardStyle}>

                                        <p className={labelStyle}>
                                            Postal Code
                                        </p>

                                        <p className={valueStyle}>
                                            {order?.postalCode || "N/A"}
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* Ordered Products */}
                            <div className="mb-5 overflow-hidden rounded-2xl border border-gray-100 bg-white">

                                {/* Section Heading */}
                                <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:px-6">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                        <FaBoxOpen size={19} />
                                    </div>

                                    <div>

                                        <h3 className="font-bold text-secondary">
                                            Ordered Products
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            Products included in this order
                                        </p>

                                    </div>

                                </div>


                                {/* Product List */}
                                <div className="flex flex-col divide-y divide-gray-100">

                                    {Array.isArray(order?.items) && order.items.length > 0 ? (

                                        order.items.map((item, index) => (

                                            <div
                                                key={item.product?.productId || index}
                                                className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:px-6"
                                            >

                                                {/* Product Image */}
                                                <div className="flex h-24 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-50 sm:w-24">

                                                    {item.product?.image ? (

                                                        <img
                                                            src={item.product.image}
                                                            alt={item.product?.name || "Product"}
                                                            className="h-full w-full object-contain p-2"
                                                        />

                                                    ) : (

                                                        <FaBoxOpen
                                                            size={30}
                                                            className="text-gray-300"
                                                        />

                                                    )}

                                                </div>


                                                {/* Product Information */}
                                                <div className="min-w-0 flex-1">

                                                    <h4 className="break-words font-bold text-secondary">
                                                        {item.product?.name || "Unknown Product"}
                                                    </h4>

                                                    <p className="mt-1 text-xs text-gray-400">
                                                        Product ID: {item.product?.productId || "N/A"}
                                                    </p>

                                                    <p className="mt-2 text-sm font-semibold text-accent">
                                                        {getFormattedPrice(item.product?.price || 0)}
                                                    </p>

                                                </div>


                                                {/* Quantity and Subtotal */}
                                                <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">

                                                    <div>

                                                        <p className="text-xs text-gray-400">
                                                            Quantity
                                                        </p>

                                                        <p className="mt-1 text-sm font-bold text-secondary">
                                                            × {item.quantity}
                                                        </p>

                                                    </div>


                                                    {/* Product Total */}
                                                    <div>

                                                        <p className="text-xs text-gray-400 sm:text-right">
                                                            Subtotal
                                                        </p>

                                                        <p className="mt-1 text-base font-extrabold text-accent sm:text-right">
                                                            {getFormattedPrice(
                                                                (item.product?.price || 0) * (item.quantity || 0)
                                                            )}
                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        ))

                                    ) : (

                                        <div className="p-8 text-center">

                                            <FaBoxOpen
                                                size={32}
                                                className="mx-auto mb-3 text-gray-300"
                                            />

                                            <p className="text-sm font-semibold text-gray-500">
                                                No products found in this order.
                                            </p>

                                        </div>

                                    )}

                                </div>


                                {/* Order Total */}
                                <div className="border-t border-gray-100 bg-gray-50 p-5 sm:px-6">

                                    <div className="flex items-center justify-between gap-3">

                                        <div>

                                            <p className="font-bold text-secondary">
                                                Total Order Amount
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Including all ordered products
                                            </p>

                                        </div>

                                        <p className="text-xl font-extrabold text-accent sm:text-2xl">
                                            {getFormattedPrice(order?.total || 0)}
                                        </p>

                                    </div>

                                </div>

                            </div>


                            {/* Editable Order Notes */}
                            <div className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-6">

                                {/* Section Heading */}
                                <div className="mb-4 flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                                        <FaStickyNote size={18} />
                                    </div>

                                    <div>

                                        <h3 className="font-bold text-secondary">
                                            Order Notes
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            Add additional notes for this order
                                        </p>

                                    </div>

                                </div>


                                {/* Editable Notes Textarea */}
                                <textarea
                                    value={orderNotes}
                                    onChange={(e) => {
                                        setOrderNotes(e.target.value);
                                    }}
                                    rows={4}
                                    placeholder="Enter order notes here..."
                                    className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-secondary outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                />

                            </div>

                        </div>


                        {/* Modal Footer */}
                        <div className="flex items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4 sm:px-8">

                            <div className="flex items-center gap-2 text-gray-400">

                                <FaReceipt size={15} />

                                <span className="text-xs font-medium">
                                    Order Reference: {order?.orderId || "N/A"}
                                </span>

                            </div>


                            {/* Close Button */}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsModelOpen(false);
                                }}
                                className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-secondary transition-all duration-200 hover:bg-gray-100"
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </>
    );
}
