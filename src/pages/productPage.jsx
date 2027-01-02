
import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "../component/productCard";
import { FaSearch, FaTimes, FaBoxOpen } from "react-icons/fa";

export default function ProductPage() {

    const [products, setProducts] = useState([]);
    const [isProductLoaded, setIsProductLoaded] = useState(false);

    // Search states
    const [searchText, setSearchText] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [searchError, setSearchError] = useState("");

    // =====================================
    // LOAD ALL PRODUCTS
    // =====================================

    useEffect(() => {

        if (!isProductLoaded) {

            axios.get(import.meta.env.VITE_API_URL + "/products")
                .then((response) => {
                    setProducts(response.data);
                    setIsProductLoaded(true);
                })
                .catch((error) => {
                    console.log(error);
                    setSearchError("Unable to load products. Please try again.");
                });

        }

    }, [isProductLoaded]);


    // =====================================
    // SEARCH PRODUCTS
    // =====================================

    async function handleSearch(e) {

        e.preventDefault();

        const query = searchText.trim();

        // If search is empty, load all products
        if (!query) {
            setIsSearching(false);
            setSearchError("");
            return;
        }

        try {

            setIsSearching(true);
            setSearchError("");

            const response = await axios.get(
                import.meta.env.VITE_API_URL +
                "/products/search/" +
                encodeURIComponent(query)
            );

            setProducts(response.data);

        } catch (error) {

            console.log("Product Search Error:", error);

            setSearchError("Something went wrong while searching. Please try again.");

        } finally {

            setIsSearching(false);

        }

    }


    // =====================================
    // CLEAR SEARCH
    // =====================================

    function clearSearch() {

        setSearchText("");
        setSearchError("");

        // Reload all products from backend
        setIsProductLoaded(false);

    }


    return (

        <div className="min-h-screen w-full bg-[#f5f5f5] px-4 py-10 sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">


                {/* =====================================
                    PAGE HEADER
                ===================================== */}

                <div className="mb-10 text-center">

                    <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#4642d7]">
                        U-COMPUTERS STORE
                    </p>

                    <h1 className="text-3xl font-bold text-[#424242] sm:text-4xl lg:text-5xl">
                        Explore Our <span className="text-[#4642d7]">Products</span>
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
                        Discover the latest technology and find the perfect
                        products that match your needs.
                    </p>

                </div>


                {/* =====================================
                    SEARCH BAR
                ===================================== */}

                <div className="mx-auto mb-10 max-w-2xl">

                    <form
                        onSubmit={handleSearch}
                        className="group flex items-center rounded-2xl border border-gray-200 bg-white p-2 shadow-md shadow-gray-200/50 transition-all duration-300 focus-within:border-[#4642d7] focus-within:shadow-lg focus-within:shadow-[#4642d7]/10"
                    >

                        {/* Search Icon */}

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center text-lg text-[#4642d7]">
                            <FaSearch />
                        </div>


                        {/* Search Input */}

                        <input
                            type="text"
                            placeholder="Search products, brands or categories..."
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-[#424242] outline-none placeholder:text-gray-400 sm:text-base"
                        />


                        {/* Clear Button */}

                        {searchText && (

                            <button
                                type="button"
                                onClick={clearSearch}
                                aria-label="Clear search"
                                className="mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-[#424242]"
                            >
                                <FaTimes />
                            </button>

                        )}


                        {/* Search Button */}

                        <button
                            type="submit"
                            disabled={isSearching || !searchText.trim()}
                            className="flex shrink-0 items-center gap-2 rounded-xl bg-[#4642d7] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#3935bd] disabled:cursor-not-allowed disabled:opacity-50 sm:px-6"
                        >

                            <FaSearch className="text-xs" />

                            <span className="hidden sm:inline">
                                {isSearching ? "Searching..." : "Search"}
                            </span>

                        </button>

                    </form>


                    <p className="mt-3 text-center text-xs text-gray-400">
                        Search by product name, description or alternative name.
                    </p>

                </div>


                {/* =====================================
                    PRODUCT RESULTS HEADER
                ===================================== */}

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">

                    <div>

                        <h2 className="text-xl font-bold text-[#424242]">
                            {searchText.trim() ? "Search Results" : "Our Products"}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">

                            {isSearching
                                ? "Searching products..."
                                : `${products.length} product(s) found`
                            }

                        </p>

                    </div>

                    {searchText.trim() && (

                        <button
                            onClick={clearSearch}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#4642d7] transition hover:bg-[#4642d7]/10"
                        >
                            <FaTimes />
                            Clear Search
                        </button>

                    )}

                </div>


                {/* =====================================
                    ERROR MESSAGE
                ===================================== */}

                {searchError && (

                    <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center text-sm text-red-600">
                        {searchError}
                    </div>

                )}


                {/* =====================================
                    LOADING STATE
                ===================================== */}

                {(isSearching || !isProductLoaded) && !searchError && (

                    <div className="flex min-h-[250px] flex-col items-center justify-center">

                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-[#4642d7]"></div>

                        <p className="mt-4 text-sm font-medium text-gray-500">
                            {isSearching ? "Searching products..." : "Loading products..."}
                        </p>

                    </div>

                )}


                {/* =====================================
                    PRODUCT GRID
                ===================================== */}

                {isProductLoaded && !isSearching && !searchError && products.length > 0 && (

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

                        {products.map((item) => (

                            <ProductCard
                                key={item.productId}
                                product={item}
                            />

                        ))}

                    </div>

                )}


                {/* =====================================
                    NO PRODUCTS FOUND
                ===================================== */}

                {isProductLoaded && !isSearching && !searchError && products.length === 0 && (

                    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">

                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#4642d7]/10 text-3xl text-[#4642d7]">
                            <FaBoxOpen />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-[#424242]">
                            No Products Found
                        </h3>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                            We couldn't find any products matching your search.
                            Try another product name or keyword.
                        </p>

                        <button
                            onClick={clearSearch}
                            className="mt-6 rounded-xl bg-[#4642d7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3935bd]"
                        >
                            View All Products
                        </button>

                    </div>

                )}

            </div>

        </div>

    );

}
