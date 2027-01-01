import { Route, Routes } from "react-router-dom";
import Header from "../component/header";
import ProductPage from "./productPage";
import ProductOverview from "./productOverview";
import CartPage from "./cart";
import CheckoutPage from "./checkoutPage";
import UserData from "../component/userData";
import NotFoundPage from "./notFoundPage";
import ContactUs from "./contactUs";

export default function HomePage(){
    return (
        <div className='w-full h-screen border-[5px] flex flex-col'>
            
            <Header/>

            <div
            className="w-full h-[calc(100%-100px)]  overflow-y-scroll"
            >
                <Routes>
                    <Route path="/" element={<h1>Welcome to Icompusers Store</h1>}/>
                    <Route path="/products" element={<ProductPage/>}/>
                    <Route path="/contact-us" element={<ContactUs/>}/>
                    <Route path='/overview/:productId' element = {<ProductOverview/>}/>
                    <Route path='/cart' element = {<CartPage/>}/>
                    <Route path='/checkout' element = {<CheckoutPage/>}/>
                    <Route path='/user-data' element = {<UserData/>}/>
                    <Route path='/*' element = {<NotFoundPage/>}/>
                </Routes>

            </div>
          
        </div>
    )
}

