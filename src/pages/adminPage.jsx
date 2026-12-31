
import { Link, Route, Routes, useLocation } from "react-router-dom";
import AdminProductPage from "./admin/adminProductPage";
import AdminAddProduct from "./admin/adminAddProduct";
import AdminEditProduct from "./admin/adminEditProduct";
import AdminOrdersPage from "./admin/adminOrdersPage";

export default function AdminPage(){

    const location = useLocation();

    const menuItems = [
        { name: "Orders", path: "/admin/", icon: "📦" },
        { name: "Products", path: "/admin/product", icon: "🛍️" },
        { name: "Users", path: "/admin/users", icon: "👥" },
        { name: "Reviews", path: "/admin/reveiw", icon: "⭐" }
    ];

    return(
        <div className="w-full h-screen flex bg-primary overflow-hidden">

            {/* Sidebar */}
            <aside className="w-[260px] h-full shrink-0 bg-secondary text-white flex flex-col shadow-xl">

                {/* Logo */}
                <div className="px-6 py-7 border-b border-white/10">

                    <div className="flex items-center gap-3">

                        <div className="h-11 w-11 rounded-xl bg-accent flex items-center justify-center shadow-lg">
                            <span className="text-2xl">🛒</span>
                        </div>

                        <div>
                            <h1 className="text-lg font-bold tracking-wide">
                                Admin Panel
                            </h1>

                            <p className="text-xs text-white/50 mt-1">
                                Management Dashboard
                            </p>
                        </div>

                    </div>

                </div>

                {/* Navigation */}
                <div className="flex-1 px-4 py-6">

                    <p className="px-3 mb-4 text-[11px] font-bold uppercase tracking-[2px] text-white/40">
                        Main Menu
                    </p>

                    <nav className="space-y-2">

                        {menuItems.map((item) => {

                            const isActive = item.path === "/admin/"
                                ? location.pathname === "/admin" || location.pathname === "/admin/"
                                : location.pathname === item.path ||
                                  (item.path === "/admin/product" && location.pathname === "/admin/add-product");

                            return (

                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200
                                    ${
                                        isActive
                                        ? "bg-accent text-white shadow-lg shadow-black/20"
                                        : "text-white/70 hover:bg-accent/20 hover:text-white"
                                    }`}
                                >

                                    <span className="text-lg">
                                        {item.icon}
                                    </span>

                                    <span>{item.name}</span>

                                    {isActive && (
                                        <span className="ml-auto h-2 w-2 rounded-full bg-white"></span>
                                    )}

                                </Link>

                            );
                        })}

                    </nav>

                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10">

                    <div className="rounded-xl bg-white/10 p-4">

                        <div className="flex items-center gap-3">

                            <div className="h-9 w-9 rounded-full bg-accent flex items-center justify-center font-bold text-sm">
                                A
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-white">
                                    Administrator
                                </p>

                                <p className="text-xs text-white/50">
                                    Control Panel
                                </p>
                            </div>

                        </div>

                    </div>

                </div>

            </aside>

            {/* Main Content */}
            <div className="flex-1 min-w-0 min-h-0 h-full border-[10px] bg-primary border-primary rounded-2xl overflow-y-auto overflow-x-hidden">

                <Routes>
                    <Route path="/" element={<AdminOrdersPage/>}/>
                    <Route path="/product" element={<AdminProductPage/>}/>
                    <Route path="/add-product" element={<AdminAddProduct/>}/>
                    <Route path="/edit-product/" element={<AdminEditProduct/>}/>
                    <Route path="/users" element={<h1>Users Dashbord</h1>}/>
                    <Route path="/reveiw" element={<h1>Review Dashbord</h1>}/>
                </Routes>

            </div>

        </div>
    )
}
