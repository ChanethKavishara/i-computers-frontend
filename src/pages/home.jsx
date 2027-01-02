
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../component/productCard";

import {
    FaLaptop,
    FaDesktop,
    FaHeadphones,
    FaKeyboard,
    FaArrowRight,
    FaSearch,
    FaShippingFast,
    FaHeadset,
    FaStar,
    FaShoppingBag,
    FaCheckCircle,
    FaBolt,
    FaMicrochip
} from "react-icons/fa";

export default function Home() {

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

    // ==========================================
    // LOAD PRODUCTS FROM BACKEND
    // ==========================================

    useEffect(() => {

        async function loadProducts() {

            try {

                setIsLoading(true);
                setError("");

                const response = await axios.get(
                    import.meta.env.VITE_API_URL + "/products"
                );

                setProducts(response.data);

            } catch (error) {

                console.error("Home Product Loading Error:", error);
                setError("Unable to load products. Please try again later.");

            } finally {

                setIsLoading(false);

            }

        }

        loadProducts();

    }, []);


    // Display only the first 4 products in homepage
    const featuredProducts = products.slice(0, 4);


    return (

        <div className="min-h-screen overflow-hidden bg-[#f5f5f5] text-[#424242]">


            {/* ==========================================
                HERO SECTION
            ========================================== */}

            <section className="relative overflow-hidden bg-[#424242]">

                {/* Decorative background effects */}

                <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#4642d7]/30 blur-3xl"></div>

                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-[#4642d7]/20 blur-3xl"></div>

                <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">


                    {/* Hero Text */}

                    <div className="z-10">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-white sm:text-sm">

                            <FaBolt className="text-yellow-400" />

                            YOUR TECHNOLOGY PARTNER

                        </div>


                        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">

                            Upgrade Your

                            <span className="block text-[#9995ff]">
                                Digital World.
                            </span>

                        </h1>


                        <p className="mt-6 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">

                            Discover technology that makes a difference.
                            Explore our collection of computers, accessories
                            and essential tech products at U-COMPUTERS.

                        </p>


                        {/* Hero Buttons */}

                        <div className="mt-9 flex flex-wrap gap-4">

                            <Link
                                to="/products"
                                className="inline-flex items-center gap-3 rounded-xl bg-[#4642d7] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#4642d7]/30 transition duration-300 hover:-translate-y-1 hover:bg-[#3935bd]"
                            >

                                Explore Products

                                <FaArrowRight />

                            </Link>


                            <Link
                                to="/contact-us"
                                className="inline-flex items-center gap-3 rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-bold text-white transition duration-300 hover:bg-white/20"
                            >

                                Contact Us

                            </Link>

                        </div>


                        {/* Small highlights */}

                        <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 border-t border-white/10 pt-7">

                            <div className="flex items-center gap-2 text-sm text-gray-300">

                                <FaCheckCircle className="text-[#9995ff]" />

                                Quality-focused selection

                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-300">

                                <FaCheckCircle className="text-[#9995ff]" />

                                Customer support

                            </div>

                        </div>

                    </div>


                    {/* Hero Visual - CSS Technology Illustration */}

                    <div className="relative mx-auto w-full max-w-lg lg:ml-auto">

                        <div className="absolute inset-5 rounded-full bg-[#4642d7]/30 blur-3xl"></div>


                        <div className="relative rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-md sm:p-8">


                            {/* Top visual header */}

                            <div className="mb-7 flex items-center justify-between">

                                <div>

                                    <p className="text-xs font-medium uppercase tracking-widest text-gray-400">
                                        Technology Collection
                                    </p>

                                    <h3 className="mt-1 text-lg font-bold text-white">
                                        Find Your Perfect Setup
                                    </h3>

                                </div>

                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4642d7] text-xl text-white">
                                    <FaMicrochip />
                                </div>

                            </div>


                            {/* Main laptop illustration */}

                            <div className="relative mx-auto flex max-w-sm flex-col items-center">

                                <div className="relative flex aspect-[16/10] w-[85%] items-center justify-center rounded-t-2xl border-[5px] border-[#777] bg-[#171717] p-3 shadow-xl">

                                    <div className="flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#4642d7] via-[#302c9f] to-[#111]">

                                        <FaMicrochip className="text-5xl text-white/90 sm:text-6xl" />

                                        <p className="mt-4 text-sm font-bold tracking-[4px] text-white">
                                            U-COMPUTERS
                                        </p>

                                        <p className="mt-2 text-[10px] tracking-widest text-white/60">
                                            TECHNOLOGY FOR EVERYONE
                                        </p>

                                    </div>

                                </div>


                                {/* Laptop base */}

                                <div className="h-3 w-full rounded-b-xl bg-gradient-to-b from-gray-300 to-gray-500 shadow-lg"></div>

                                <div className="h-1 w-24 rounded-b-lg bg-gray-400"></div>

                            </div>


                            {/* Product icons */}

                            <div className="mt-8 grid grid-cols-3 gap-3">

                                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center transition hover:bg-white/20">

                                    <FaLaptop className="mx-auto text-2xl text-[#aaa7ff]" />

                                    <p className="mt-2 text-xs font-semibold text-white">
                                        Laptops
                                    </p>

                                </div>


                                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center transition hover:bg-white/20">

                                    <FaKeyboard className="mx-auto text-2xl text-[#aaa7ff]" />

                                    <p className="mt-2 text-xs font-semibold text-white">
                                        Accessories
                                    </p>

                                </div>


                                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center transition hover:bg-white/20">

                                    <FaHeadphones className="mx-auto text-2xl text-[#aaa7ff]" />

                                    <p className="mt-2 text-xs font-semibold text-white">
                                        Gadgets
                                    </p>

                                </div>

                            </div>


                        </div>


                        {/* Floating badge */}

                        <div className="absolute -left-3 top-1/3 hidden items-center gap-3 rounded-xl border border-white/20 bg-[#4642d7] px-4 py-3 shadow-xl sm:flex">

                            <FaStar className="text-yellow-300" />

                            <div>

                                <p className="text-xs font-bold text-white">
                                    Discover More
                                </p>

                                <p className="text-[10px] text-white/70">
                                    Explore our products
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </section>



            {/* ==========================================
                BENEFITS SECTION
            ========================================== */}

            <section className="relative z-10 mx-auto -mt-1 max-w-7xl px-5 pt-12 sm:px-8">

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">


                    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4642d7]/10 text-xl text-[#4642d7]">
                            <FaShoppingBag />
                        </div>

                        <div>

                            <h3 className="font-bold text-[#424242]">
                                Explore Products
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Discover our tech collection.
                            </p>

                        </div>

                    </div>


                    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4642d7]/10 text-xl text-[#4642d7]">
                            <FaHeadset />
                        </div>

                        <div>

                            <h3 className="font-bold text-[#424242]">
                                Helpful Support
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                We're here to assist you.
                            </p>

                        </div>

                    </div>


                    <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4642d7]/10 text-xl text-[#4642d7]">
                            <FaShippingFast />
                        </div>

                        <div>

                            <h3 className="font-bold text-[#424242]">
                                Easy Shopping
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                A simple shopping experience.
                            </p>

                        </div>

                    </div>


                </div>

            </section>



            {/* ==========================================
                FEATURED PRODUCTS SECTION
            ========================================== */}

            <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">


                {/* Section heading */}

                <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

                    <div>

                        <p className="text-xs font-bold uppercase tracking-[3px] text-[#4642d7]">
                            HANDPICKED FOR YOU
                        </p>

                        <h2 className="mt-3 text-3xl font-extrabold text-[#424242] sm:text-4xl">
                            Featured Products
                        </h2>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
                            Explore some of the products available at
                            U-COMPUTERS.
                        </p>

                    </div>


                    <Link
                        to="/products"
                        className="group inline-flex items-center gap-2 rounded-xl border border-[#4642d7]/20 bg-white px-5 py-3 text-sm font-bold text-[#4642d7] transition hover:bg-[#4642d7] hover:text-white"
                    >

                        View All Products

                        <FaArrowRight className="transition group-hover:translate-x-1" />

                    </Link>

                </div>



                {/* Loading state */}

                {isLoading && (

                    <div className="flex min-h-[250px] flex-col items-center justify-center">

                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#4642d7]"></div>

                        <p className="mt-4 text-sm text-gray-500">
                            Loading products...
                        </p>

                    </div>

                )}



                {/* Error state */}

                {!isLoading && error && (

                    <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">

                        <p className="font-semibold text-red-600">
                            {error}
                        </p>

                        <Link
                            to="/products"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#4642d7] hover:underline"
                        >

                            Browse Products

                            <FaArrowRight />

                        </Link>

                    </div>

                )}



                {/* Product grid */}

                {!isLoading && !error && featuredProducts.length > 0 && (

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                        {featuredProducts.map((item) => (

                            <ProductCard
                                key={item.productId}
                                product={item}
                            />

                        ))}

                    </div>

                )}



                {/* Empty products */}

                {!isLoading && !error && products.length === 0 && (

                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">

                        <FaDesktop className="mx-auto text-4xl text-[#4642d7]" />

                        <h3 className="mt-4 text-xl font-bold text-[#424242]">
                            Products Coming Soon
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            We're preparing our product collection for you.
                        </p>

                    </div>

                )}


            </section>



            {/* ==========================================
                WHY CHOOSE US SECTION
            ========================================== */}

            <section className="bg-white py-20">

                <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">


                    {/* Left content */}

                    <div>

                        <p className="text-xs font-bold uppercase tracking-[3px] text-[#4642d7]">
                            WHY U-COMPUTERS?
                        </p>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-[#424242] sm:text-4xl">

                            Technology Made

                            <span className="block text-[#4642d7]">
                                Simple for You.
                            </span>

                        </h2>

                        <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500">

                            Finding the right technology shouldn't be
                            complicated. We're here to make discovering
                            and choosing your next tech product easier.

                        </p>


                        <div className="mt-8 space-y-5">


                            <div className="flex gap-4">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4642d7]/10 text-[#4642d7]">
                                    <FaCheckCircle />
                                </div>

                                <div>

                                    <h3 className="font-bold text-[#424242]">
                                        Easy Product Discovery
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        Browse products and find what you're looking for.
                                    </p>

                                </div>

                            </div>


                            <div className="flex gap-4">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4642d7]/10 text-[#4642d7]">
                                    <FaHeadset />
                                </div>

                                <div>

                                    <h3 className="font-bold text-[#424242]">
                                        Customer-Focused Support
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        Get in touch whenever you need assistance.
                                    </p>

                                </div>

                            </div>


                            <div className="flex gap-4">

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4642d7]/10 text-[#4642d7]">
                                    <FaBolt />
                                </div>

                                <div>

                                    <h3 className="font-bold text-[#424242]">
                                        A Simple Shopping Experience
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        Enjoy a clean and convenient online store.
                                    </p>

                                </div>

                            </div>


                        </div>


                        <Link
                            to="/contact-us"
                            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#4642d7] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-[#3935bd]"
                        >

                            Talk to Our Team

                            <FaArrowRight />

                        </Link>

                    </div>



                    {/* Right visual */}

                    <div className="relative">

                        <div className="absolute inset-5 rounded-full bg-[#4642d7]/10 blur-3xl"></div>

                        <div className="relative grid grid-cols-2 gap-4">


                            <div className="flex min-h-52 flex-col justify-between rounded-3xl bg-[#424242] p-6 text-white shadow-lg">

                                <FaLaptop className="text-4xl text-[#aaa7ff]" />

                                <div>

                                    <h3 className="text-lg font-bold">
                                        Computers
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-300">
                                        Explore your next setup.
                                    </p>

                                </div>

                            </div>


                            <div className="mt-10 flex min-h-52 flex-col justify-between rounded-3xl bg-[#4642d7] p-6 text-white shadow-lg">

                                <FaHeadphones className="text-4xl text-white/80" />

                                <div>

                                    <h3 className="text-lg font-bold">
                                        Accessories
                                    </h3>

                                    <p className="mt-1 text-xs text-white/70">
                                        Complete your setup.
                                    </p>

                                </div>

                            </div>


                            <div className="flex min-h-52 flex-col justify-between rounded-3xl border border-gray-200 bg-[#f5f5f5] p-6">

                                <FaKeyboard className="text-4xl text-[#4642d7]" />

                                <div>

                                    <h3 className="text-lg font-bold text-[#424242]">
                                        Peripherals
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Enhance your workspace.
                                    </p>

                                </div>

                            </div>


                            <div className="mt-10 flex min-h-52 flex-col justify-between rounded-3xl border border-gray-200 bg-white p-6 shadow-lg">

                                <FaMicrochip className="text-4xl text-[#4642d7]" />

                                <div>

                                    <h3 className="text-lg font-bold text-[#424242]">
                                        Technology
                                    </h3>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Discover more possibilities.
                                    </p>

                                </div>

                            </div>


                        </div>

                    </div>


                </div>

            </section>



            {/* ==========================================
                FINAL CALL TO ACTION
            ========================================== */}

            <section className="px-5 py-20 sm:px-8">

                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#4642d7] px-6 py-14 text-center shadow-xl shadow-[#4642d7]/20 sm:px-12 sm:py-16">


                    {/* Background decoration */}

                    <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[40px] border-white/10"></div>

                    <div className="absolute -bottom-36 -left-20 h-72 w-72 rounded-full border-[40px] border-white/10"></div>


                    <div className="relative">

                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-2xl text-white">

                            <FaShoppingBag />

                        </div>


                        <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">

                            Ready to Upgrade Your Tech?

                        </h2>


                        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80 sm:text-base">

                            Your next favourite tech product could be just
                            a click away. Explore our collection today.

                        </p>


                        <div className="mt-8 flex flex-wrap justify-center gap-4">

                            <Link
                                to="/products"
                                className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#4642d7] transition hover:-translate-y-1 hover:bg-gray-100"
                            >

                                Shop Now

                                <FaArrowRight />

                            </Link>


                            <Link
                                to="/contact-us"
                                className="rounded-xl border border-white/40 bg-white/10 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/20"
                            >

                                Contact Us

                            </Link>

                        </div>

                    </div>

                </div>

            </section>


        </div>

    );

}
