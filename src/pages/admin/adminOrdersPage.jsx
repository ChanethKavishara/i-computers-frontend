
import axios from "axios";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
    FaBoxOpen,
    FaClipboardList,
    FaClock,
    FaCheckCircle,
    FaTimesCircle,
    FaSearch,
    FaMapMarkerAlt,
    FaPhone,
    FaEnvelope,
    FaUser,
    FaCalendarAlt,
    FaShoppingBag
} from "react-icons/fa";
import OrderDetailsModel from "../../component/orderDetailsModel";

export default function AdminOrdersPage() {

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLoad, setIsload] = useState(false);
    // Pagination states
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {

    // Fetch orders whenever page size or page number changes
        const fetchOrders = async () => {

            try {

                setLoading(true);

                // Get authentication token
                const token = localStorage.getItem("token");

                // Request orders from backend with pagination
                const response = await axios.get(
                    import.meta.env.VITE_API_URL +
                    "/orders/" + pageSize + "/" + pageNumber,
                    {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    }
                );

                // Store orders received from backend
                setOrders(
                    Array.isArray(response.data.orders)
                        ? response.data.orders
                        : []
                );

                // Store total number of pages
                setTotalPages(response.data.totalPages || 1);
                setIsload(false);

            } catch (error) {

                console.error("Order loading error:", error);

                toast.error(
                    error.response?.data?.message ||
                    "Failed to load orders"
                );

            } finally {

                setLoading(false);

            }

        };

        fetchOrders();

    }, [pageSize, pageNumber, isLoad]);

    // Calculate order summary values
    const pendingOrders = orders.filter(
        item => item.status === "Pending"
    ).length;

    const acceptedOrders = orders.filter(
        item => item.status === "Accepted"
    ).length;

    const cancelledOrders = orders.filter(
        item => item.status === "Cancelled"
    ).length;

    // Format currency
    const formatPrice = (price) => {
        return "LKR " + Number(price || 0).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Format order date
    const formatDate = (date) => {

        if (!date) {
            return "N/A";
        }

        return new Date(date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    };

    // Get status badge styling
    const getStatusStyle = (status) => {

        if (status === "Pending") {
            return "bg-amber-50 text-amber-700 border-amber-100";
        }

        if (status === "Accepted") {
            return "bg-emerald-50 text-emerald-700 border-emerald-100";
        }

        if (status === "Cancelled") {
            return "bg-red-50 text-red-700 border-red-100";
        }

        return "bg-slate-100 text-slate-600 border-slate-200";
    };

    return (

        <div className="w-full min-h-full bg-slate-50 p-4 md:p-6 lg:p-8">

            {/* Page Header */}
            <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

                <div>

                    <p className="mb-1 text-xs font-bold uppercase tracking-widest text-indigo-600">
                        Order Management
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                        Manage Orders
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        View customer orders and their delivery information.
                    </p>

                </div>

                <div className="flex items-center gap-3">

                    <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4">

                        <FaClipboardList className="text-indigo-600" />

                        <span className="text-sm font-semibold text-slate-600">
                            Order Overview
                        </span>

                    </div>

                </div>

            </div>


            {/* Summary Cards */}
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                {/* Total Orders */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm font-medium text-slate-500">
                                Total Orders
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {orders.length}
                            </h2>

                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">

                            <FaBoxOpen className="text-xl" />

                        </div>

                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                        All customer orders
                    </p>

                </div>


                {/* Pending Orders */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm font-medium text-slate-500">
                                Pending Orders
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-amber-600">
                                {pendingOrders}
                            </h2>

                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600">

                            <FaClock className="text-xl" />

                        </div>

                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                        Waiting for confirmation
                    </p>

                </div>


                {/* Accepted Orders */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm font-medium text-slate-500">
                                Accepted Orders
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                                {acceptedOrders}
                            </h2>

                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">

                            <FaCheckCircle className="text-xl" />

                        </div>

                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                        Confirmed orders
                    </p>

                </div>


                {/* Cancelled Orders */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>

                            <p className="text-sm font-medium text-slate-500">
                                Cancelled Orders
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-red-600">
                                {cancelledOrders}
                            </h2>

                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">

                            <FaTimesCircle className="text-xl" />

                        </div>

                    </div>

                    <p className="mt-3 text-xs text-slate-400">
                        Cancelled orders
                    </p>

                </div>

            </div>


            {/* Orders Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Table Header */}
                <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <h2 className="text-lg font-bold text-slate-800">
                            Customer Orders
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Order details and customer information.
                        </p>

                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">

                        <FaSearch className="text-slate-400" />

                        <span className="text-sm font-medium text-slate-500">
                            {orders.length} Orders
                        </span>

                    </div>

                </div>


                {/* Loading State */}
                {loading ? (

                    <div className="flex flex-col items-center justify-center py-20">

                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>

                        <p className="mt-4 text-sm font-medium text-slate-500">
                            Loading customer orders...
                        </p>

                    </div>

                ) : (

                    <div className="w-full overflow-x-auto">

                        <table className="w-full min-w-[1250px] text-left">

                            {/* Table Head */}
                            <thead className="bg-slate-50">

                                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">

                                    <th className="px-5 py-4 font-bold">
                                        Order ID
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Customer
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Contact
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Products
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Delivery Address
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Date
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Total
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Status
                                    </th>

                                    <th className="px-5 py-4 font-bold">
                                        Actions
                                    </th>

                                </tr>

                            </thead>


                            {/* Table Body */}
                            <tbody className="divide-y divide-slate-100">

                                {orders.length === 0 ? (

                                    <tr>

                                        <td colSpan="9" className="px-5 py-20 text-center">

                                            <FaShoppingBag className="mx-auto mb-4 text-5xl text-slate-300" />

                                            <h3 className="text-base font-semibold text-slate-700">
                                                No Orders Found
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Customer orders will appear here.
                                            </p>

                                        </td>

                                    </tr>

                                ) : (

                                    orders.map((item) => (

                                        <tr
                                            key={item.orderId}
                                            className="align-top transition hover:bg-slate-50"
                                        >

                                            {/* Order ID */}
                                            <td className="px-5 py-5">

                                                <span className="inline-flex rounded-lg bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-600">
                                                    {item.orderId}
                                                </span>

                                            </td>


                                            {/* Customer Information */}
                                            <td className="px-5 py-5">

                                                <div className="flex items-start gap-2">

                                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                                                        <FaUser size={14} />
                                                    </div>

                                                    <div>

                                                        <p className="text-sm font-bold text-slate-700">
                                                            {item.fristName} {item.lastName}
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-400">
                                                            Customer
                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* Contact Information */}
                                            <td className="px-5 py-5">

                                                <div className="flex flex-col gap-2">

                                                    <div className="flex items-center gap-2 text-xs text-slate-600">

                                                        <FaEnvelope className="shrink-0 text-slate-400" />

                                                        <span>
                                                            {item.email}
                                                        </span>

                                                    </div>

                                                    <div className="flex items-center gap-2 text-xs text-slate-600">

                                                        <FaPhone className="shrink-0 text-slate-400" />

                                                        <span>
                                                            {item.mobile}
                                                        </span>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* Ordered Products */}
                                            <td className="px-5 py-5">

                                                <div className="flex min-w-[190px] flex-col gap-3">

                                                    {item.items?.map((orderItem, index) => (

                                                        <div
                                                            key={index}
                                                            className="flex items-center gap-3"
                                                        >

                                                            {orderItem.product?.image ? (

                                                                <img
                                                                    src={orderItem.product.image}
                                                                    alt={orderItem.product.name}
                                                                    className="h-11 w-11 shrink-0 rounded-lg border border-slate-100 bg-white object-contain p-1"
                                                                />

                                                            ) : (

                                                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
                                                                    <FaBoxOpen />
                                                                </div>

                                                            )}

                                                            <div>

                                                                <p className="max-w-[150px] text-xs font-semibold text-slate-700">
                                                                    {orderItem.product?.name || "Product"}
                                                                </p>

                                                                <p className="mt-1 text-xs text-slate-400">
                                                                    Qty: {orderItem.quantity}
                                                                </p>

                                                            </div>

                                                        </div>

                                                    ))}

                                                </div>

                                            </td>


                                            {/* Delivery Address */}
                                            <td className="px-5 py-5">

                                                <div className="flex min-w-[180px] items-start gap-2">

                                                    <FaMapMarkerAlt className="mt-1 shrink-0 text-indigo-500" />

                                                    <div>

                                                        <p className="text-xs font-semibold text-slate-700">
                                                            {item.addressLineOne}
                                                        </p>

                                                        {item.addressLineTwo && (

                                                            <p className="mt-1 text-xs text-slate-500">
                                                                {item.addressLineTwo}
                                                            </p>

                                                        )}

                                                        <p className="mt-1 text-xs text-slate-500">
                                                            {item.city}, {item.state}
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-400">
                                                            Postal Code: {item.postalCode}
                                                        </p>

                                                    </div>

                                                </div>

                                            </td>


                                            {/* Order Date */}
                                            <td className="px-5 py-5">

                                                <div className="flex items-center gap-2 text-xs text-slate-600">

                                                    <FaCalendarAlt className="text-slate-400" />

                                                    {formatDate(item.date)}

                                                </div>

                                            </td>


                                            {/* Total */}
                                            <td className="px-5 py-5">

                                                <p className="whitespace-nowrap text-sm font-bold text-slate-800">
                                                    {formatPrice(item.total)}
                                                </p>

                                            </td>


                                            {/* Order Status */}
                                            <td className="px-5 py-5">

                                                <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold ${getStatusStyle(item.status)}`}>

                                                    <span className="h-1.5 w-1.5 rounded-full bg-current"></span>

                                                    {item.status || "Pending"}

                                                </span>

                                            </td>


                                            {/* Action Buttons */}
                                            <td className="px-5 py-5">

                                                <div className="flex items-center gap-2">

                                                   
                                                    {/* Order Details Button */}
                                                    <OrderDetailsModel order={item} refresh = {()=>{setIsload(true)}} />

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                )}


                {/* Pagination Footer */}
                {!loading && (

                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-5">

                        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                            {/* Showing Orders Information */}
                            <div className="flex flex-col gap-1">

                                <p className="text-sm font-semibold text-slate-700">
                                    Showing page {pageNumber} of {totalPages}
                                </p>

                                <p className="text-xs text-slate-400">
                                    Displaying {orders.length} orders on this page.
                                </p>

                            </div>

                            {/* Pagination Controls */}
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                                {/* Page Size Selection */}
                                <div className="flex items-center gap-2">

                                    <label
                                        htmlFor="pageSize"
                                        className="whitespace-nowrap text-sm font-medium text-slate-500"
                                    >
                                        Rows per page:
                                    </label>

                                    <select
                                        id="pageSize"
                                        value={pageSize}
                                        onChange={(e) => {
                                            setPageSize(Number(e.target.value));
                                            setPageNumber(1);
                                        }}
                                        className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                    >
                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                    </select>

                                </div>

                                {/* Previous and Next Buttons */}
                                <div className="flex items-center gap-2">

                                    {/* Previous Page */}
                                    <button
                                        type="button"
                                        disabled={pageNumber === 1}
                                        onClick={() => {
                                            setPageNumber(prev => prev - 1);
                                        }}
                                        className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-slate-600"
                                    >
                                        <span>←</span>
                                        Previous
                                    </button>

                                    {/* Current Page */}
                                    <div className="flex h-10 min-w-10 items-center justify-center rounded-lg bg-indigo-600 px-3 text-sm font-bold text-white shadow-sm">
                                        {pageNumber}
                                    </div>

                                    {/* Next Page */}
                                    <button
                                        type="button"
                                        disabled={pageNumber >= totalPages}
                                        onClick={() => {
                                            setPageNumber(prev => prev + 1);
                                        }}
                                        className="flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-slate-600"
                                    >
                                        Next
                                        <span>→</span>
                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>

    );

}
