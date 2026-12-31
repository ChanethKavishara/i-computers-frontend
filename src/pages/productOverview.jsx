
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../utils/api";
import LoadingAnimation from "../component/loadingAnimation";
import toast from "react-hot-toast";
import ImageSlideShow from "../component/imageSlideShow";
import getFormattedPrice from "../utils/priceFormat";
import { addToCart, getCart } from "../utils/cart";

export default function ProductOverview() {
    const params = useParams();
    const [Product, setProduct] = useState(null);
    const [state, setState] = useState("loading");
    const navigation = useNavigate();

    useEffect(() => {
        api.get("/products/" + params.productId).then(
            (response) => {
                console.log(response.data);
                setProduct(response.data);
                setState("success");
            }
        ).catch(
            (error) => {
                toast.error(
                    error?.response?.data?.message ||
                    "An error occurred while fetching product details."
                );
                setState("error");
            }
        );
    }, []);

    return (
        <div className="min-h-screen w-full bg-slate-50 px-3 py-5 sm:px-6 sm:py-8 lg:px-10">

            {
                state === "loading" && (
                    <div className="flex min-h-[70vh] w-full items-center justify-center">
                        <LoadingAnimation />
                    </div>
                )
            }

            {
                state === "error" && (
                    <div className="flex min-h-[70vh] w-full flex-col items-center justify-center gap-5 px-4">

                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
                            <span className="text-4xl font-bold text-red-500">!</span>
                        </div>

                        <h1 className="text-center text-2xl font-bold text-slate-800 sm:text-3xl">
                            Failed to Load Product
                        </h1>

                        <p className="max-w-md text-center text-sm text-slate-500 sm:text-base">
                            We couldn't load this product. Please try again later.
                        </p>

                        <Link
                            to="/products"
                            className="rounded-xl bg-accent px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:opacity-90"
                        >
                            Back to Products
                        </Link>

                    </div>
                )
            }

            {
                state === "success" && (
                    <div className="mx-auto max-w-7xl">

                        {/* Breadcrumb */}
                        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500 sm:mb-6 sm:text-sm">

                            <Link to="/" className="transition-colors hover:text-accent">
                                Home
                            </Link>

                            <span>/</span>

                            <Link to="/products" className="transition-colors hover:text-accent">
                                Products
                            </Link>

                            <span>/</span>

                            <span className="break-all font-semibold text-slate-800">
                                {Product.name}
                            </span>

                        </div>

                        {/* Main Product Card */}
                        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:rounded-3xl">

                            <div className="grid grid-cols-1 lg:grid-cols-2">

                                {/* Product Images */}
                                <div className="flex flex-col justify-center bg-slate-50 p-3 sm:p-6 lg:p-10">

                                    <div className="flex min-h-[280px] w-full items-center justify-center rounded-xl border border-slate-100 bg-white p-3 sm:min-h-[400px] sm:rounded-2xl sm:p-5 lg:min-h-[480px]">

                                        <div className="w-full min-w-0">
                                            <ImageSlideShow images={Product.images} />
                                        </div>

                                    </div>

                                    <p className="mt-4 text-center text-xs text-slate-400 sm:mt-5 sm:text-sm">
                                        Product Image Gallery
                                    </p>

                                </div>

                                {/* Product Details */}
                                <div className="flex flex-col p-4 sm:p-7 lg:p-10">

                                    {/* Category */}
                                    <div className="mb-4 sm:mb-5">
                                        <span className="inline-flex max-w-full rounded-full bg-accent/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-accent sm:px-4">
                                            {Product.category}
                                        </span>
                                    </div>

                                    {/* Product Name */}
                                    <h1 className="break-words text-2xl font-extrabold leading-tight text-slate-900 sm:text-3xl lg:text-4xl">
                                        {Product.name}
                                    </h1>

                                    {/* Alternative Names */}
                                    <div className="mt-4 flex flex-wrap items-center gap-2">

                                        {
                                            Product.altName.map(
                                                (alernativetNames, index) => {
                                                    return (
                                                        <span
                                                            key={index}
                                                            className="max-w-full break-words rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-500 sm:text-sm"
                                                        >
                                                            {alernativetNames}
                                                        </span>
                                                    );
                                                }
                                            )
                                        }

                                    </div>

                                    {/* Product ID */}
                                    <div className="mt-4 flex flex-wrap gap-2 text-xs sm:mt-5 sm:text-sm">

                                        <span className="text-slate-400">
                                            Product ID:
                                        </span>

                                        <span className="break-all font-semibold text-slate-600">
                                            {Product.productId}
                                        </span>

                                    </div>

                                    <div className="my-5 w-full border-t border-slate-100 sm:my-7"></div>

                                    {/* Price */}
                                    <div>

                                        <p className="mb-2 text-sm font-medium text-slate-500">
                                            Our Price
                                        </p>

                                        <div className="flex flex-wrap items-center gap-2 sm:gap-3">

                                            <span className="break-words text-3xl font-extrabold text-accent sm:text-4xl lg:text-5xl">
                                                {getFormattedPrice(Product.price)}
                                            </span>

                                            {
                                                Product.lablelledPrice > Product.price &&
                                                <span className="text-base text-slate-400 line-through sm:text-xl">
                                                    {getFormattedPrice(Product.lablelledPrice)}
                                                </span>
                                            }

                                        </div>

                                    </div>

                                    {/* Product Specifications */}
                                    <div className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 sm:mt-8 sm:gap-4">

                                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 sm:p-4">

                                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                                Brand
                                            </p>

                                            <p className="break-words text-sm font-bold text-slate-800 sm:text-base">
                                                {Product.brand}
                                            </p>

                                        </div>

                                        <div className="rounded-xl border border-slate-100 bg-slate-50 p-3 sm:p-4">

                                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                                Model
                                            </p>

                                            <p className="break-words text-sm font-bold text-slate-800 sm:text-base">
                                                {Product.model}
                                            </p>

                                        </div>

                                    </div>

                                    {/* Description */}
                                    <div className="mt-6 sm:mt-8">

                                        <h2 className="mb-3 text-base font-bold text-slate-900 sm:text-lg">
                                            Product Description
                                        </h2>

                                        <p className="whitespace-pre-line break-words text-sm leading-7 text-slate-600 sm:text-base">
                                            {Product.description}
                                        </p>

                                    </div>

                                    {/* Action Buttons */}
                                    <div className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">

                                        <button
                                            onClick={
                                                () => {
                                                    addToCart(Product, 1);
                                                    toast.success("add to cart successfully")
                                                }
                                            }
                                            className="min-h-[52px] w-full cursor-pointer rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:opacity-90 active:scale-[0.98] sm:min-h-[58px] sm:text-base"
                                        >
                                            Add To Cart
                                        </button>

                                        <button
                                            onClick={
                                                () => {
                                                    navigation("/checkout", {
                                                        state: {
                                                            Product: {
                                                                productId: Product.productId,
                                                                name: Product.name,
                                                                image: Product.images[0],
                                                                lablelledPrice: Product.lablelledPrice,
                                                                price: Product.price,

                                                            },
                                                            quantity: 1
                                                        }
                                                    });

                                                }
                                            }
                                            className="min-h-[52px] w-full cursor-pointer rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-slate-700 active:scale-[0.98] sm:min-h-[58px] sm:text-base"
                                        >
                                            Buy Now
                                        </button>

                                    </div>

                                    {/* Store Information */}
                                    <div className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-100 pt-5 min-[400px]:grid-cols-2 sm:mt-8 sm:gap-4 sm:pt-6">

                                        <div className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                                            <span className="font-bold text-green-500">✓</span>
                                            Quality Products
                                        </div>

                                        <div className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                                            <span className="font-bold text-green-500">✓</span>
                                            Trusted Store
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>
                )
            }

        </div>
    );
}
