
import { useNavigate } from "react-router-dom";

export default function ProductCard(props) {

    const navigate = useNavigate();

    console.log(props);

    const product = props.product;

    return (

        <div className="group w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#4642d7]/30 hover:shadow-xl hover:shadow-[#4642d7]/10">


            {/* Product Image */}

            <div
                onClick={() => {
                    navigate("/overview/" + product.productId);
                }}
                className="relative flex h-56 cursor-pointer items-center justify-center overflow-hidden bg-[#f8f8fb] p-6"
            >

                {/* Subtle background decoration */}

                <div className="absolute h-36 w-36 rounded-full bg-[#4642d7]/5 transition-transform duration-500 group-hover:scale-150"></div>


                {/* Product Image */}

                <img
                    src={product.images?.[0]}
                    alt={"picture of a " + product.name}
                    className="relative z-10 h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />


                {/* U-COMPUTERS Badge */}

                <span className="absolute left-3 top-3 z-20 rounded-lg bg-[#424242] px-3 py-1.5 text-[10px] font-bold tracking-wider text-white shadow-sm">
                    U-COMPUTERS
                </span>


                {/* View Product Hint */}

                <div className="absolute bottom-3 right-3 z-20 translate-y-2 rounded-lg bg-[#4642d7] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">

                    View Product →

                </div>

            </div>



            {/* Product Details */}

            <div className="p-5">


                {/* Product Name */}

                <h2
                    onClick={() => {
                        navigate("/overview/" + product.productId);
                    }}
                    className="min-h-[48px] cursor-pointer line-clamp-2 text-base font-bold leading-6 text-[#424242] transition-colors duration-300 group-hover:text-[#4642d7]"
                >
                    {product.name}
                </h2>



                {/* Price Section */}

                <div className="mt-4 border-t border-gray-100 pt-4">


                    <p className="mb-2 text-xs font-medium uppercase tracking-wider text-gray-400">
                        Our Price
                    </p>


                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">


                        {/* Labelled Price */}

                        <p className="text-sm font-medium text-gray-400 line-through">
                            LKR {product.lablelledPrice}/-
                        </p>


                        {/* Actual Price */}

                        <p className="text-xl font-extrabold tracking-tight text-[#4642d7]">
                            LKR {product.price}/-
                        </p>


                    </div>

                </div>



                {/* Product Details Link */}

                <div
                    onClick={() => {
                        navigate("/overview/" + product.productId);
                    }}
                    className="mt-5 flex cursor-pointer items-center justify-between border-t border-gray-100 pt-4 text-sm font-semibold text-[#424242] transition-colors duration-300 group-hover:text-[#4642d7]"
                >

                    <span>
                        Explore Product
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-[#424242] transition-all duration-300 group-hover:bg-[#4642d7] group-hover:text-white">
                        →
                    </span>

                </div>


            </div>

        </div>

    );

}
