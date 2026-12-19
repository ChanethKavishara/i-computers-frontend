import { useState } from "react"
import toast from "react-hot-toast"
import uploadMedia from "../utils/mediaUpload";



export default function TestPage(){
    const [file,setFile] = useState(null);

    async function handelUpload(){
        try{
            const url = await uploadMedia(file);
            console.log(url);
            toast.success("upload successfully");
        }catch(e){
            toast.error(e.url.message);
        }
        
    }
  
    return (
        
        <div className="w-full h-screen flex flex-col justify-center items-center  bg-primary text-secondary">
           <input type="file" onChange={
            (e)=>{
                setFile(e.target.files[0])

            }
           } />
           <button onClick={handelUpload} className="bg-secondary text-primary px-4 py-2 rounded-lg mt-10">
            Upload</button>
        </div>
    )
}