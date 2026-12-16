import { Link, Route, Routes } from "react-router-dom";

export default function AdminPage(){
    return(
        <div className="w-full h-screen flex items-center bg-accent">
            <div className="w-[300px] h-full bg-accent text-amber-50">
                
                <Link to="/admin/" className="block py-2 px-4 hover:bg-gray-700">Oder</Link>
                <Link to="/admin/product" className="block py-2 px-4 hover:bg-gray-700">product</Link>
                <Link to="/admin/users" className="block py-2 px-4 hover:bg-gray-700">users</Link>
                <Link to="/admin/reveiw" className="block py-2 px-4 hover:bg-gray-700">reveiw</Link>

            </div>
            <div className="w-[calc(100%-300px)] h-full border-[10px] bg-primary border-accent rounded-2xl">

                <Routes>
                    <Route path="/" element={<h1>Oders Dashbord</h1>}></Route>
                    <Route path="/product" element={<h1>product Dashbord</h1>}></Route>
                    <Route path="/users" element={<h1>Users Dashbord</h1>}></Route>
                    <Route path="/reveiw" element={<h1>Review Dashbord</h1>}></Route>
                </Routes>

            </div>
          
        </div>
    )
}