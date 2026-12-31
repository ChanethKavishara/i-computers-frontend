import { useNavigate } from "react-router-dom";

export default function ProductCard(props) {
    const navigate = useNavigate();

    console.log(props);

    const product = props.product;

    return (
        <div className="group w-64 bg-white rounded-2xl overflow-hidden border border-gray-200
        shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            {/* Product Image */}
            <div
            onClick={
                ()=>{
                    navigate("/overview/"+product.productId);
                }
            } 
            className="relative h-52 bg-gray-50 flex items-center justify-center p-5 overflow-hidden cursor-pointer">

                <img
                    src={product.images?.[0]}
                    alt={"picture of a " + product.name}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 bg-black text-white text-[10px]
                font-bold px-3 py-1.5 rounded-full tracking-wider">
                    U-COMPUTERS
                </span>

            </div>

            {/* Product Details */}
            <div className="p-5">

                <h1 className="text-gray-800 text-base font-bold leading-6
                line-clamp-2 min-h-12 group-hover:text-blue-700 transition-colors">
                    {product.name}
                </h1>

                
                    <div className="mt-4 pt-3 border-t border-gray-100">

                        <p className="text-xs text-gray-400 font-medium mb-2">
                            Price
                        </p>

                        <div className="flex items-center gap-3 flex-wrap">

                            {/* Labelled Price */}
                            <p className="text-sm text-gray-400 line-through">
                                LKR {product.lablelledPrice}/-
                            </p>

                            {/* Actual Price */}
                            <p className="text-xl font-extrabold text-gray-900">
                                LKR {product.price}/-
                            </p>

                        </div>

                    </div>


                {/* Buy Button */}
                <button
                    className="w-full mt-5 bg-gray-900 text-white py-3 rounded-xl
                    font-semibold text-sm tracking-wide
                    hover:bg-blue-700 active:scale-95
                    transition-all duration-300 shadow-md hover:shadow-lg"
                >
                    Buy Now
                    <span className="ml-2">→</span>
                </button>

            </div>

        </div>
    );
}
