
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import uploadMedia from "../../utils/mediaUpload";
import axios from "axios";

export default function AdminEditProduct() {
    const location = useLocation();
    const [productId, setProductId] = useState(location.state?.productId || "");
    const [name, setName] = useState(location.state?.name || "");
    const [altName, setAltName] = useState(
    location.state?.altName?.join(",") || ""
    );
    const [price, setPrice] = useState(location.state?.price || "");
    const [lablelledPrice, setLablelledPrice] = useState(location.state?.lablelledPrice || "");
    const [description, setDescription] = useState(location.state?.description || "");
    const [images, setImages] = useState([]);
    const [brand, setBrand] = useState(location.state?.brand || "");
    const [model, setModel] = useState(location.state?.model || "");
    const [category, setCategory] = useState(location.state?.category || "");
    const [isAVailable, setIsAVailable] = useState(
    location.state?.isAVailable ?? true
    );
    const [stock, setStock] = useState(location.state?.stock || "");
    const [isUpdating,setIsUpdating]  = useState(false);

    useEffect(()=>{

        if(location.state == null){
            toast.error("No Product Data Found. Please select a product to edit. ")
        }

    },[])

    const navigate = useNavigate();

    async function handleUpdate() {
        try {
            setIsUpdating(true);
            const token = localStorage.getItem("token");

            if (!token) {
                toast.error("You must be logged in to perform this action.");
                navigate("/login");
                return;
            }

            if (!productId || !name || !price || !category) {
                toast.error("Please fill in the required fields.");
                return;
            }

            // Upload all selected images
            const mediaUploadPromises = images.map((image) =>
                uploadMedia(image)
            );

            const urls = await Promise.all(mediaUploadPromises);


            // Convert alternative names into an array
            const altNamesArray = altName
                .split(",")
                .map((item) => item.trim())
                .filter((item) => item !== "");

            // Prepare product data
            const productData = {
                productId: productId,
                name: name,
                altName: altNamesArray,
                price: Number(price),
                lablelledPrice: Number(lablelledPrice),
                description: description,
                images: urls,
                brand: brand,
                model: model,
                category: category,
                isAVailable: isAVailable,
                stock: Number(stock)
            };

            if (urls.length === 0) {
                productData.images = location.state?.images || [];
                    }

            // Send product data to backend
            const response = await axios.put(
                import.meta.env.VITE_API_URL + "/products/"+productId,
                productData,
                {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                }
            );

            console.log(response.data);

            toast.success("Product updated successfully!");
            navigate("/admin/product");

        } catch (error) {
            setIsUpdating(false);
            console.log("Product save error:", error);

            toast.error(
                error?.response?.data?.message ||
                error.message ||
                "Failed to add product. Please try again."
            );
        }
    }

    const inputStyle = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10";

    const labelStyle = "mb-2 block text-sm font-semibold text-slate-700";

    return (
        <div className="min-h-full w-full overflow-y-auto bg-slate-50 px-4 py-6 md:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Page Header */}
                <div className="sticky top-0 z-20 mb-6 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <p className="mb-1 text-xs font-bold uppercase tracking-widest text-indigo-600">
                            Product Management
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight text-slate-800 md:text-3xl">
                            Edit Product
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Edit product information to your store.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => navigate("/admin/product")}
                            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={handleUpdate}
                            disabled ={isUpdating}
                            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-95"
                        >
                            {isUpdating? "Updating" : "Update"}
                        </button>
                    </div>
                </div>


                {/* Product Information */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

                    <div className="mb-6 border-b border-slate-100 pb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Product Information
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Enter the basic details of your product.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        <div>
                            <label className={labelStyle}>Product ID</label>
                            <input
                                className={inputStyle}
                                placeholder="Enter product ID"
                                value={productId}
                                disabled ={true}
                                onChange={(e) => setProductId(e.target.value)}
                            />
                        </div>

                        <div className="sm:col-span-1 lg:col-span-3">
                            <label className={labelStyle}>Product Name</label>
                            <input
                                className={inputStyle}
                                placeholder="Enter product name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                        </div>

                        <div className="sm:col-span-2 lg:col-span-4">
                            <label className={labelStyle}>
                                Alternative Names
                            </label>

                            <input
                                className={inputStyle}
                                placeholder="Example: iPhone 16, Apple iPhone 16"
                                value={altName}
                                onChange={(e) => setAltName(e.target.value)}
                            />

                            <p className="mt-2 text-xs text-slate-400">
                                Separate alternative names using commas.
                            </p>
                        </div>

                        <div>
                            <label className={labelStyle}>Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={inputStyle}
                            >
                                <option value="Laptop">Laptop</option>
                                <option value="Graphic_card">Graphic Card</option>
                                <option value="Mobile">Mobile</option>
                                <option value="HeadPhone">HeadPhone</option>
                                <option value="Camera">Camera</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelStyle}>Brand</label>
                            <select
                                value={brand}
                                onChange={(e) => setBrand(e.target.value)}
                                className={inputStyle}
                            >
                                <option value="">Select Brand</option>
                                <option value="Apple">Apple</option>
                                <option value="Samsung">Samsung</option>
                                <option value="Sony">Sony</option>
                                <option value="Dell">Dell</option>
                                <option value="HP">HP</option>
                                <option value="Lenovo">Lenovo</option>
                                <option value="Asus">Asus</option>
                                <option value="Acer">Acer</option>
                                <option value="Msi">Msi</option>
                                <option value="Others">Others</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelStyle}>Model</label>
                            <input
                                className={inputStyle}
                                placeholder="Enter model"
                                value={model}
                                onChange={(e) => setModel(e.target.value)}
                            />
                        </div>

                    </div>
                </div>


                {/* Pricing and Inventory */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

                    <div className="mb-6 border-b border-slate-100 pb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Pricing & Inventory
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Set product prices and manage available stock.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        <div>
                            <label className={labelStyle}>Selling Price</label>
                            <input
                                type="number"
                                className={inputStyle}
                                placeholder="0.00"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className={labelStyle}>Labelled Price</label>
                            <input
                                type="number"
                                className={inputStyle}
                                placeholder="0.00"
                                value={lablelledPrice}
                                onChange={(e) => setLablelledPrice(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className={labelStyle}>Stock Quantity</label>
                            <input
                                type="number"
                                min="0"
                                className={inputStyle}
                                placeholder="0"
                                value={stock}
                                onChange={(e) => setStock(Number(e.target.value))}
                            />
                        </div>

                        <div>
                            <label className={labelStyle}>Availability</label>
                            <select
                                value={String(isAVailable)}
                                onChange={(e) =>
                                    setIsAVailable(e.target.value === "true")
                                }
                                className={inputStyle}
                            >
                                <option value="true">Available</option>
                                <option value="false">Not Available</option>
                            </select>
                        </div>

                    </div>
                </div>


                {/* Product Images */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

                    <div className="mb-6 border-b border-slate-100 pb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Product Images
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Select images to display in your online store.
                        </p>
                    </div>

                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50">

                        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.7}
                                stroke="currentColor"
                                className="h-7 w-7"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-4.5-9L12 3m0 0L7.5 7.5M12 3v13.5"
                                />
                            </svg>
                        </div>

                        <p className="text-sm font-semibold text-slate-700">
                            Click to upload product images
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                            Select one or multiple image files.
                        </p>

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                                setImages(Array.from(e.target.files));
                            }}
                        />

                        {/* Selected Images Preview */}
                        {images.length > 0 && (
                            <div className="mt-5">
                                <p className="mb-3 text-sm font-semibold text-slate-700">
                                    Selected Images ({images.length})
                                </p>

                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                                    {images.map((image, index) => (
                                        <div
                                            key={index}
                                            className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                                        >
                                            <img
                                                src={URL.createObjectURL(image)}
                                                alt={image.name}
                                                className="h-32 w-full object-cover"
                                            />

                                            <p className="truncate px-2 py-2 text-xs text-slate-600">
                                                {image.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </label>
                </div>


                {/* Product Description */}
                <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

                    <div className="mb-6 border-b border-slate-100 pb-4">
                        <h2 className="text-lg font-bold text-slate-800">
                            Product Description
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Provide a detailed description of your product.
                        </p>
                    </div>

                    <textarea
                        className={`${inputStyle} min-h-[150px] resize-y`}
                        placeholder="Write product description here..."
                        rows="5"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                </div>


                {/* Bottom Actions */}
                <div className="mb-4 flex flex-col-reverse justify-end gap-3 sm:flex-row">

                    <button
                        onClick={() => navigate("/admin/product")}
                        className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleUpdate}
                        disabled ={isUpdating}
                        className="rounded-xl bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 active:scale-95"
                    >
                        {isUpdating? "Updating" : "Update"}
                    </button>

                </div>

            </div>
        </div>
    );
}
