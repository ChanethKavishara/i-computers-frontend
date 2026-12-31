import axios from "axios";
import { useEffect, useState } from "react"
import ProductCard from "../component/productCard";

export default function ProductPage(){
    const [products,setProducts] = useState([]);
    const [isProductLoaded,setIsProductLoaded] = useState(false);

    useEffect(
        ()=>{
            if(!isProductLoaded){
                axios.get(import.meta.env.VITE_API_URL+"/products").then(
                    (response)=>{
                        setProducts(response.data)
                        setIsProductLoaded(true);

                    }
                ).catch(
                    (error)=>{
                        console.log(error);
                    }
                );

            }
        },
        [isProductLoaded]
    )
    
return (
    <div className="w-full min-h-screen p-8">

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

            {
                products.map((item) => {
                    return (
                        <ProductCard
                            key={item.productId}
                            product={item}
                        />
                    );
                })
            }

        </div>

    </div>
);

}