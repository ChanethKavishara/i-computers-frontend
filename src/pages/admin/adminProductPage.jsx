
import axios from "axios";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import {
    FaPlus,
    FaBox,
    FaCheckCircle,
    FaExclamationTriangle,
    FaSearch,
    FaRegTrashAlt
} from "react-icons/fa";

import { AiTwotoneEdit } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import ProductDeleteModel from "../../component/productDeleteModel";

export default function AdminProductPage() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isLoad,setIsload] = useState(false)

    const navigate = useNavigate();

    useEffect(() => {

        if(!isLoad){
            const fetchProducts = async () => {

            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    import.meta.env.VITE_API_URL + "/products",
                    {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    }
                );

                setProducts(response.data);
                setIsload(true)
                toast.success("Products loaded successfully");

            } catch (error) {

                console.error("Product loading error:", error);

                toast.error(
                    error.response?.data?.message ||
                    "Failed to load products"
                );
                navigate("/login"); //check this

            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
        }

    }, [isLoad]);

    const availableProducts = products.filter(
        item => item.isAVailable === true
    ).length;

    const outOfStockProducts = products.filter(
        item => item.stock <= 0
    ).length;

    return (

        <div className="w-full min-h-full bg-slate-50 p-4 md:p-6 lg:p-8">

            {/* Page Header */}

            <div className="sticky top-0 z-20 mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">

                <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-widest text-indigo-600">
                        Product Management
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                        Manage Products
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        View and manage all products in your store.
                    </p>
                </div>

                <div className="flex items-center gap-3">

                    <button
                        onClick={() => navigate("/admin/add-product")}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-95"
                    >
                        <FaPlus />
                        Add Product
                    </button>

                </div>
            </div>


            {/* Summary Cards */}

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Total Products
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {products.length}
                            </h2>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <FaBox className="text-xl" />
                        </div>

                    </div>
                </div>


                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Available Products
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                                {availableProducts}
                            </h2>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <FaCheckCircle className="text-xl" />
                        </div>

                    </div>
                </div>


                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                    <div className="flex items-center justify-between">

                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                Out of Stock
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-red-600">
                                {outOfStockProducts}
                            </h2>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                            <FaExclamationTriangle className="text-xl" />
                        </div>

                    </div>
                </div>

            </div>


            {/* Product Table */}

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Product Inventory
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            A complete list of your store products.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                        <FaSearch className="text-slate-400" />

                        <span className="text-sm text-slate-500">
                            {products.length} Products
                        </span>
                    </div>

                </div>


                {loading ? (

                    <div className="flex flex-col items-center justify-center py-20">

                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>

                        <p className="mt-4 text-sm font-medium text-slate-500">
                            Loading products...
                        </p>

                    </div>

                ) : (

                    <div className="w-full overflow-x-auto">

                        <table className="w-full min-w-[1100px] text-left">

                            <thead className="bg-slate-50">

                                <tr className="border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">

                                    <th className="px-5 py-4 font-bold">Product</th>
                                    <th className="px-5 py-4 font-bold">Product ID</th>
                                    <th className="px-5 py-4 font-bold">Price</th>
                                    <th className="px-5 py-4 font-bold">Labelled Price</th>
                                    <th className="px-5 py-4 font-bold">Brand / Model</th>
                                    <th className="px-5 py-4 font-bold">Category</th>
                                    <th className="px-5 py-4 font-bold">Availability</th>
                                    <th className="px-5 py-4 font-bold">Stock</th>
                                    <th className="px-5 py-4 font-bold">Actions</th>

                                </tr>

                            </thead>


                            <tbody className="divide-y divide-slate-100">

                                {products.length === 0 ? (

                                    <tr>
                                        <td colSpan="9" className="px-5 py-16 text-center">

                                            <FaBox className="mx-auto mb-3 text-4xl text-slate-300" />

                                            <h3 className="text-base font-semibold text-slate-700">
                                                No products found
                                            </h3>

                                            <p className="mt-1 text-sm text-slate-500">
                                                Start by adding your first product.
                                            </p>

                                            <Link
                                                to="/admin/add-product"
                                                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                                            >
                                                <FaPlus />
                                                Add Product
                                            </Link>

                                        </td>
                                    </tr>

                                ) : (

                                    products.map((item) => (

                                        <tr
                                            key={item.productId}
                                            className="transition hover:bg-slate-50"
                                        >

                                            {/* Product Image and Name */}

                                            <td className="px-5 py-4">

                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">

                                                        <img
                                                            src={item.images?.[0]}
                                                            alt={item.name}
                                                            className="h-full w-full object-contain p-1"
                                                        />

                                                    </div>

                                                    <div>
                                                        <p className="max-w-[180px] truncate font-semibold text-slate-800">
                                                            {item.name}
                                                        </p>

                                                        <p className="mt-1 text-xs text-slate-400">
                                                            {item.model}
                                                        </p>
                                                    </div>

                                                </div>

                                            </td>


                                            <td className="px-5 py-4">

                                                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                                    {item.productId}
                                                </span>

                                            </td>


                                            <td className="px-5 py-4 text-sm font-semibold text-slate-700">
                                                Rs. {Number(item.price || 0).toLocaleString("en-US")}
                                            </td>


                                            <td className="px-5 py-4 text-sm text-slate-500">
                                                Rs. {Number(item.lablelledPrice ?? item.labelledPrice ?? 0).toLocaleString("en-US")}
                                            </td>


                                            <td className="px-5 py-4">

                                                <p className="text-sm font-semibold text-slate-700">
                                                    {item.brand}
                                                </p>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    {item.model}
                                                </p>

                                            </td>


                                            <td className="px-5 py-4">

                                                <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                                                    {item.category}
                                                </span>

                                            </td>


                                            <td className="px-5 py-4">

                                                {item.isAVailable ? (

                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">

                                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>

                                                        Available

                                                    </span>

                                                ) : (

                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">

                                                        <span className="h-1.5 w-1.5 rounded-full bg-red-500"></span>

                                                        Unavailable

                                                    </span>

                                                )}

                                            </td>


                                            <td className="px-5 py-4">

                                                <span className={`text-sm font-bold ${
                                                    item.stock <= 0
                                                        ? "text-red-600"
                                                        : item.stock <= 5
                                                        ? "text-amber-600"
                                                        : "text-slate-700"
                                                }`}>
                                                    {item.stock}
                                                </span>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    {item.stock <= 0
                                                        ? "Out of stock"
                                                        : item.stock <= 5
                                                        ? "Low stock"
                                                        : "In stock"}
                                                </p>

                                            </td>

                                            <td className="px-5 py-4">

                                                <div className="flex items-center gap-2">

                                                    <button
                                                    type="button"
                                                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-100"
                                                    title="Edit Product"
                                                    onClick={() => {
                                                        navigate("/admin/edit-product",{
                                                            state:item
                                                        });
                                                    }}
                                                >
                                                    <AiTwotoneEdit size={18} />
                                                </button>

                                                    <ProductDeleteModel
                                                        product={item}
                                                        refresh = {
                                                            ()=>{
                                                                setIsload(false);
                                                            }
                                                        }
                                                        />

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

                {!loading && products.length > 0 && (

                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-4">

                        <p className="text-xs font-medium text-slate-500">
                            Showing {products.length} products
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}
