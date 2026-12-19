import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

export default function LoginPage(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    async function handelLogin(){
        console.log("Email :",email)
        console.log("Password :",password)

        try{
          const response = await axios.post(import.meta.env.VITE_API_URL+"/users/login",{
            email : email,
            password : password
        })
        console.log("Login successful:",response.data)
        toast.success("Login successful")
        localStorage.setItem("token",response.data.token)

        if(response.data.isAdmin){
            //rederect to admin dashbord
            navigate("/admin")
        }else{
            //rederct to user dashbord
            navigate("/")
        }
        
        }catch(e){
            toast.error(e.response.data.message)
        }
    }
    return (
        <div className="w-full h-screen flex justify-center items-center bg-[url('/login-bg.jpg')] bg-center bg-cover bg-no-repeat">
            <div className="w-1/2 h-full">

            </div>

             <div className="w-1/2 h-full flex justify-center items-center">

                <div className="w-[400px] h-[500px] backdrop-blur-lg rounded-xl shadow-2xl flex flex-col justify-center items-center">
                    <h1 className="text-4xl font-bold mb-8  text-secondary">Sign In</h1>

                    <input onChange={
                        (e)=>{
                            setEmail(e.target.value)
                        }
                    }
                    value={email}
                    type="text" placeholder="e-mail" className="w-3/4 p-3 mb-6 rounded-lg border shadow-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent"/>
                    <input onChange={
                        (e)=>{
                            setPassword(e.target.value)
                        }
                    } 
                    value={password}
                    type="password" placeholder="password" className="w-3/4 p-3 rounded-lg border shadow-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-accent"/>
                        <p className="w-3/4 mb-6 text-right text-secondary">Forget passowrd?<Link to="/forgot-password" className="text-accent hover:underline"> click here</Link></p>
                    <button onClick={handelLogin} className="w-3/4 p-3 bg-accent text-primary rounded-lg">
                        Sign In
                    </button>
                    <p className="w-3/4 mt-6 text-center text-secondary">Don't have an account?<Link to="/forgot-password" className="text-accent hover:underline"> Resgister</Link></p>
                </div>
                
            </div>
        </div>
    )
}