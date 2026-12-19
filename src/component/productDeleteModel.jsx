
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaRegTrashAlt } from "react-icons/fa";

export default function ProductDeleteModel(props) {

    const [isModelOpen,setIsModelOpen]= useState(false);

    const product = props.product;
    const refresh = props.refresh;

    function handelDelete(){
        const token = localStorage.getItem("token");

                axios.delete(
                    import.meta.env.VITE_API_URL + "/products/" + product.productId,
                    {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    }
                )
                .then(() => {
                    toast.success("Product deleted successfully");
                    refresh();
                })
                .catch((error) => {
                    toast.error(
                        error.response?.data?.message ||
                        "Failed to delete product"
                    );
                    console.log(error);
                });

    }

    return (
        <>
        <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 transition hover:bg-red-100"
            title="Delete Product"
            onClick={()=>{
                setIsModelOpen(true);
            }}
        >
            <FaRegTrashAlt size={16} />
        </button>

        
{
    isModelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">

            <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">

                {/* Top Section */}
                <div className="flex flex-col items-center px-7 pt-8">

                    {/* Delete Icon */}
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
                        <FaRegTrashAlt className="text-red-600" size={28} />
                    </div>

                    <h2 className="mt-5 text-2xl font-bold text-secondary">
                        Delete Product?
                    </h2>

                    <p className="mt-3 text-center text-sm leading-6 text-gray-500">
                        Are you sure you want to delete this product?
                        This action cannot be undone.
                    </p>

                    {/* Product ID */}
                    <div className="mt-5 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-center">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Product ID
                        </p>

                        <p className="mt-1 font-bold text-secondary">
                            {product.productId}
                        </p>
                    </div>

                </div>

                {/* Buttons */}
                <div className="mt-7 flex gap-3 border-t border-gray-100 bg-gray-50 px-7 py-5">

                    <button
                        type="button"
                        onClick={() => setIsModelOpen(false)}
                        className="flex-1 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-bold text-secondary transition hover:bg-gray-100"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handelDelete}
                        className="flex-1 rounded-xl bg-red-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 hover:shadow-md active:scale-95"
                    >
                        Delete Product
                    </button>

                </div>

            </div>

        </div>
    )
}


        </>
    );
}
