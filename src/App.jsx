import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/homePage.jsx";
import AdminPage from "./pages/adminPage.jsx";
import TestPage from "./pages/textPage.jsx";
import LoginPage from "./pages/loginPage.jsx";
import { Toaster } from "react-hot-toast";
import RegisterPage from "./pages/registerPage.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import ForgetPasswordPage from "./pages/forgetPasswordPage.jsx";
//86851638459-surl314k5pmlrbmu8bl0vmdf7e231lfe.apps.googleusercontent.com

function App() {
  return (
    <GoogleOAuthProvider clientId="86851638459-surl314k5pmlrbmu8bl0vmdf7e231lfe.apps.googleusercontent.com">
      <div className="w-full h-screen flex justify-center items-center relative bg-primary text-secondary">
        <Toaster position="top-right" />
        <Routes>
          <Route path="/*" element={<HomePage />} />
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgetPasswordPage/>} />
        </Routes>
      </div>
    </GoogleOAuthProvider>
  );
}

export default App;
