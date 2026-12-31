
import { Link, useNavigate } from "react-router-dom";
import {
    FaUserCircle,
    FaEnvelope,
    FaHome,
    FaSignOutAlt,
    FaShoppingBag,
    FaBoxOpen,
    FaCalendarAlt,
    FaChevronLeft,
    FaChevronRight,
    FaClipboardList,
    FaEdit,
    FaSave,
    FaTimes,
    FaLock,
    FaMapMarkerAlt
} from "react-icons/fa";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../utils/api";

export default function UserData() {
    const navigate = useNavigate();

    // User Details
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    // Profile Edit
    const [editMode, setEditMode] = useState(false);
    const [editFirstName, setEditFirstName] = useState("");
    const [editLastName, setEditLastName] = useState("");
    const [savingProfile, setSavingProfile] = useState(false);

    // Password Modal
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [savingPassword, setSavingPassword] = useState(false);

    // Orders
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(true);
    const [ordersError, setOrdersError] = useState(false);

    // Pagination
    const [pageSize, setPageSize] = useState(10);
    const [pageNumber, setPageNumber] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalOrders, setTotalOrders] = useState(0);

    const token = localStorage.getItem("token");

    // Fetch User Details
    useEffect(() => {
        const fetchUser = async () => {
            try {
                if (!token) {
                    setError(true);
                    return;
                }

                const response = await api.get("/users/me", {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                });

                setUser(response.data);
                setEditFirstName(response.data.firstName || "");
                setEditLastName(response.data.lastName || "");

            } catch (error) {
                console.log("User loading error:", error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    // Fetch Customer Orders
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setOrdersLoading(true);
                setOrdersError(false);

                if (!token) {
                    setOrders([]);
                    return;
                }

                const response = await api.get(
                    `/orders/${pageSize}/${pageNumber}`,
                    {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    }
                );

                setOrders(
                    Array.isArray(response.data.orders)
                        ? response.data.orders
                        : []
                );

                setTotalPages(response.data.totalPages || 1);
                setTotalOrders(response.data.total || 0);

            } catch (error) {
                console.error("Order loading error:", error);
                setOrdersError(true);

                toast.error(
                    error.response?.data?.message ||
                    "Failed to load orders"
                );
            } finally {
                setOrdersLoading(false);
            }
        };

        fetchOrders();
    }, [pageSize, pageNumber]);

    // Update Profile
    const handleUpdateProfile = async (e) => {
        e.preventDefault();

        if (!editFirstName.trim() || !editLastName.trim()) {
            toast.error("First name and last name are required");
            return;
        }

        try {
            setSavingProfile(true);

            const response = await api.put(
                "/users",
                {
                    firstName: editFirstName.trim(),
                    lastName: editLastName.trim()
                },
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            );

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
            }

            setUser((previousUser) => ({
                ...previousUser,
                firstName: editFirstName.trim(),
                lastName: editLastName.trim()
            }));

            // Notify Header about updated profile
            window.dispatchEvent(new Event("userUpdated"));

            setEditMode(false);

            toast.success("Profile updated successfully");

        } catch (error) {
            console.error("Profile update error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to update profile"
            );
        } finally {
            setSavingProfile(false);
        }
    };

    // Cancel Profile Editing
    const handleCancelEdit = () => {
        setEditFirstName(user.firstName || "");
        setEditLastName(user.lastName || "");
        setEditMode(false);
    };

    // Change Password
    const handleChangePassword = async (e) => {
        e.preventDefault();

        if (!currentPassword || !newPassword || !confirmPassword) {
            toast.error("Please fill all password fields");
            return;
        }

        if (newPassword.length < 8) {
            toast.error("New password must contain at least 8 characters");
            return;
        }

        if (newPassword !== confirmPassword) {
            toast.error("New passwords do not match");
            return;
        }

        try {
            setSavingPassword(true);

            const response = await api.put(
                "/users/password",
                {
                    currentPassword,
                    newPassword,
                    confirmPassword
                },
                {
                    headers: {
                        Authorization: "Bearer " + localStorage.getItem("token")
                    }
                }
            );

            toast.success(
                response.data.message || "Password changed successfully"
            );

            setShowPasswordModal(false);
            setCurrentPassword("");
            setNewPassword("");
            setConfirmPassword("");

        } catch (error) {
            console.error("Password change error:", error);

            toast.error(
                error.response?.data?.message ||
                "Failed to change password"
            );
        } finally {
            setSavingPassword(false);
        }
    };

    // Close Password Modal
    const handleClosePasswordModal = () => {
        setShowPasswordModal(false);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
    };

    // Format Price
    const formatPrice = (price) => {
        return "LKR " + Number(price || 0).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    };

    // Format Date
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    };

    // Order Status Style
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

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        toast.success("Logged out successfully");
        navigate("/login");
    };

    // Previous Page
    const handlePreviousPage = () => {
        if (pageNumber > 1) {
            setPageNumber(pageNumber - 1);
        }
    };

    // Next Page
    const handleNextPage = () => {
        if (pageNumber < totalPages) {
            setPageNumber(pageNumber + 1);
        }
    };

    // Loading State
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-lg font-semibold text-gray-500">
                    Loading user data...
                </p>
            </div>
        );
    }

    // Error State
    if (error || !user) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 px-4">
                <FaUserCircle className="text-6xl text-gray-300" />

                <h2 className="text-xl font-bold text-gray-700">
                    Unable to Load User Data
                </h2>

                <p className="text-center text-sm text-gray-500">
                    Please login to view your account information.
                </p>

                <Link
                    to="/login"
                    className="rounded-xl bg-accent px-6 py-3 font-semibold text-white shadow-sm transition-all duration-300 hover:opacity-90"
                >
                    Login
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen w-full bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">

            <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 lg:grid-cols-12">

                {/* LEFT SIDE - USER PROFILE */}
                <div className="lg:col-span-3">

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                        {/* Profile Header */}
                        <div className="bg-gradient-to-r from-accent to-accent/90 px-5 py-8 text-center">

                            <FaUserCircle className="mx-auto text-7xl text-white" />

                            <h1 className="mt-3 text-xl font-bold text-white">
                                {user.firstName} {user.lastName}
                            </h1>

                            <p className="mt-1 text-sm text-white/80">
                                {user.role || (user.isAdmin ? "Admin" : "Customer")}
                            </p>

                        </div>

                        {/* Personal Information */}
                        <div className="p-5">

                            <div className="mb-5 flex items-center justify-between gap-2">

                                <h2 className="text-lg font-bold text-gray-800">
                                    Personal Information
                                </h2>

                                {!editMode && (
                                    <button
                                        onClick={() => setEditMode(true)}
                                        className="flex items-center gap-1.5 rounded-lg bg-accent/10 px-3 py-2 text-sm font-semibold text-accent transition hover:bg-accent/20"
                                    >
                                        <FaEdit />
                                        Edit
                                    </button>
                                )}

                            </div>

                            {editMode ? (

                                <form
                                    onSubmit={handleUpdateProfile}
                                    className="space-y-4"
                                >

                                    <div>
                                        <label className="mb-1 block text-xs font-semibold text-gray-500">
                                            First Name
                                        </label>

                                        <input
                                            type="text"
                                            value={editFirstName}
                                            onChange={(e) => setEditFirstName(e.target.value)}
                                            required
                                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                                            placeholder="First name"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1 block text-xs font-semibold text-gray-500">
                                            Last Name
                                        </label>

                                        <input
                                            type="text"
                                            value={editLastName}
                                            onChange={(e) => setEditLastName(e.target.value)}
                                            required
                                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none transition focus:border-accent"
                                            placeholder="Last name"
                                        />
                                    </div>

                                    <div className="flex gap-2 pt-2">

                                        <button
                                            type="submit"
                                            disabled={savingProfile}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-3 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            <FaSave />
                                            {savingProfile ? "Saving..." : "Save"}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleCancelEdit}
                                            disabled={savingProfile}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                                        >
                                            <FaTimes />
                                            Cancel
                                        </button>

                                    </div>

                                </form>

                            ) : (

                                <div className="space-y-4">

                                    {/* Email */}
                                    <div className="flex items-start gap-3">

                                        <FaEnvelope className="mt-1 shrink-0 text-lg text-accent" />

                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-gray-500">
                                                Email Address
                                            </p>

                                            <p className="break-all text-sm font-semibold text-gray-800">
                                                {user.email || "N/A"}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            )}

                            {/* Change Password */}
                            <button
                                onClick={() => setShowPasswordModal(true)}
                                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                            >
                                <FaLock className="text-accent" />
                                Change Password
                            </button>

                            {/* Navigation Buttons */}
                            <div className="mt-4 space-y-3">

                                <Link
                                    to="/"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
                                >
                                    <FaHome />
                                    Back to Home
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition-all duration-300 hover:bg-red-100 active:scale-[0.98]"
                                >
                                    <FaSignOutAlt />
                                    Log Out
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

                {/* RIGHT SIDE - MY ORDERS */}
                <div className="lg:col-span-9">

                    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

                        {/* Orders Header */}
                        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

                            <div>
                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                        <FaShoppingBag className="text-xl" />
                                    </div>

                                    <div>
                                        <h2 className="text-xl font-bold text-gray-800">
                                            My Orders
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            View your order history and details
                                        </p>
                                    </div>

                                </div>
                            </div>

                            <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3">
                                <FaBoxOpen className="text-accent" />

                                <span className="text-sm font-semibold text-gray-700">
                                    {totalOrders} Orders
                                </span>
                            </div>

                        </div>

                        {/* Orders Content */}
                        <div className="p-4 sm:p-6">

                            {ordersLoading ? (

                                <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-accent"></div>

                                    <p className="text-sm font-medium text-gray-500">
                                        Loading your orders...
                                    </p>
                                </div>

                            ) : ordersError ? (

                                <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                                    <FaClipboardList className="text-5xl text-gray-300" />

                                    <h3 className="text-lg font-bold text-gray-700">
                                        Unable to Load Orders
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Please try again later.
                                    </p>
                                </div>

                            ) : orders.length === 0 ? (

                                <div className="flex min-h-64 flex-col items-center justify-center gap-3">

                                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-50">
                                        <FaShoppingBag className="text-4xl text-gray-300" />
                                    </div>

                                    <h3 className="text-lg font-bold text-gray-700">
                                        No Orders Found
                                    </h3>

                                    <p className="text-center text-sm text-gray-500">
                                        You haven't placed any orders yet.
                                    </p>

                                    <Link
                                        to="/products"
                                        className="mt-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-all hover:opacity-90"
                                    >
                                        Start Shopping
                                    </Link>

                                </div>

                            ) : (

                                <div className="space-y-5">

                                    {orders.map((item) => (

                                        <div
                                            key={item.orderId}
                                            className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-200 hover:shadow-sm"
                                        >

                                            {/* Order Header */}
                                            <div className="flex flex-col gap-3 border-b border-gray-100 bg-gray-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">

                                                <div>
                                                    <p className="text-xs font-medium text-gray-500">
                                                        Order ID
                                                    </p>

                                                    <h3 className="mt-1 font-bold text-gray-800">
                                                        {item.orderId}
                                                    </h3>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-3">

                                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                                        <FaCalendarAlt />
                                                        {formatDate(item.date)}
                                                    </div>

                                                    <span
                                                        className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(item.status)}`}
                                                    >
                                                        {item.status}
                                                    </span>

                                                </div>

                                            </div>

                                            {/* Order Products */}
                                            <div className="p-4">

                                                <h4 className="mb-3 text-sm font-bold text-gray-700">
                                                    Ordered Products
                                                </h4>

                                                <div className="space-y-3">

                                                    {item.items?.map((orderItem, index) => (

                                                        <div
                                                            key={index}
                                                            className="flex items-center gap-3 rounded-lg bg-gray-50 p-3"
                                                        >

                                                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-white">

                                                                {orderItem.product?.image ? (
                                                                    <img
                                                                        src={orderItem.product.image}
                                                                        alt={orderItem.product.name}
                                                                        className="h-full w-full object-contain"
                                                                    />
                                                                ) : (
                                                                    <FaBoxOpen className="text-2xl text-gray-300" />
                                                                )}

                                                            </div>

                                                            <div className="min-w-0 flex-1">

                                                                <p className="break-words text-sm font-semibold text-gray-800">
                                                                    {orderItem.product?.name || "Product"}
                                                                </p>

                                                                <p className="mt-1 text-xs text-gray-500">
                                                                    Quantity: {orderItem.quantity}
                                                                </p>

                                                            </div>

                                                        </div>

                                                    ))}

                                                </div>

                                            </div>

                                            {/* Delivery Address - Order Address */}
                                            <div className="border-t border-gray-100 px-4 py-3">

                                                <div className="flex items-start gap-2">

                                                    <FaMapMarkerAlt className="mt-1 shrink-0 text-accent" />

                                                    <div>
                                                        <p className="text-xs font-semibold text-gray-500">
                                                            Delivery Address
                                                        </p>

                                                        <p className="mt-1 text-sm text-gray-700">
                                                            {[
                                                                item.addressLineOne,
                                                                item.addressLineTwo,
                                                                item.city,
                                                                item.state,
                                                                item.postalCode
                                                            ]
                                                                .filter(Boolean)
                                                                .join(", ") || "N/A"}
                                                        </p>
                                                    </div>

                                                </div>

                                            </div>

                                            {/* Order Footer */}
                                            <div className="flex flex-col gap-2 border-t border-gray-100 bg-gray-50/70 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

                                                <div>
                                                    <p className="text-xs font-medium text-gray-500">
                                                        Total Amount
                                                    </p>

                                                    <p className="mt-1 text-lg font-bold text-accent">
                                                        {formatPrice(item.total)}
                                                    </p>
                                                </div>

                                                <div className="text-sm text-gray-500">
                                                    <span className="font-medium">
                                                        {item.items?.length || 0}
                                                    </span>
                                                    {" "}Product(s)
                                                </div>

                                            </div>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>

                        {/* Pagination */}
                        {!ordersLoading && !ordersError && orders.length > 0 && (

                            <div className="flex flex-col gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                                <div className="flex items-center gap-2">

                                    <label className="text-sm text-gray-500">
                                        Show
                                    </label>

                                    <select
                                        value={pageSize}
                                        onChange={(e) => {
                                            setPageSize(Number(e.target.value));
                                            setPageNumber(1);
                                        }}
                                        className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:border-accent"
                                    >
                                        <option value={5}>5</option>
                                        <option value={10}>10</option>
                                        <option value={20}>20</option>
                                        <option value={50}>50</option>
                                    </select>

                                    <span className="text-sm text-gray-500">
                                        per page
                                    </span>

                                </div>

                                <div className="flex items-center justify-between gap-3 sm:justify-end">

                                    <span className="text-sm text-gray-500">
                                        Page {pageNumber} of {totalPages}
                                    </span>

                                    <div className="flex items-center gap-2">

                                        <button
                                            onClick={handlePreviousPage}
                                            disabled={pageNumber === 1}
                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-all hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            <FaChevronLeft />
                                        </button>

                                        <button
                                            onClick={handleNextPage}
                                            disabled={pageNumber >= totalPages}
                                            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-all hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            <FaChevronRight />
                                        </button>

                                    </div>

                                </div>

                            </div>

                        )}

                    </div>

                </div>

            </div>

            {/* CHANGE PASSWORD MODAL */}
            {showPasswordModal && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6">

                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                                    <FaLock className="text-lg" />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-gray-800">
                                        Change Password
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Update your account password
                                    </p>
                                </div>

                            </div>

                            <button
                                type="button"
                                onClick={handleClosePasswordModal}
                                className="flex h-9 w-9 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-red-500"
                            >
                                <FaTimes />
                            </button>

                        </div>

                        {/* Password Form */}
                        <form
                            onSubmit={handleChangePassword}
                            className="space-y-4"
                        >

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-600">
                                    Current Password
                                </label>

                                <input
                                    type="password"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    required
                                    autoComplete="current-password"
                                    placeholder="Enter current password"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none transition focus:border-accent"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-600">
                                    New Password
                                </label>

                                <input
                                    type="password"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    required
                                    minLength={8}
                                    autoComplete="new-password"
                                    placeholder="Enter new password"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none transition focus:border-accent"
                                />

                                <p className="mt-1 text-xs text-gray-400">
                                    Minimum 8 characters
                                </p>
                            </div>

                            <div>
                                <label className="mb-1 block text-sm font-semibold text-gray-600">
                                    Confirm New Password
                                </label>

                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    minLength={8}
                                    autoComplete="new-password"
                                    placeholder="Confirm new password"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-3 text-sm outline-none transition focus:border-accent"
                                />
                            </div>

                            {/* Modal Buttons */}
                            <div className="flex gap-3 pt-3">

                                <button
                                    type="button"
                                    onClick={handleClosePasswordModal}
                                    disabled={savingPassword}
                                    className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={savingPassword}
                                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    <FaSave />
                                    {savingPassword ? "Updating..." : "Update Password"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}
