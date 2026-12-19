import { createClient } from "@supabase/supabase-js"


let url = "https://vwcvytwanyonpuausbgj.supabase.co"
let key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ3Y3Z5dHdhbnlvbnB1YXVzYmdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0ODUxNzMsImV4cCI6MjExMzA2MTE3M30.v5WmMaKJUA_8J_COzZWifrKE5RzRkgnslxneIAFRatU"

const supabase = createClient(url,key);

export default function uploadMedia(file){
    return new Promise(
        (resolve,reject)=>{
            if(file == null){
                reject("no file selected")
            }else{
                const timeStamp = new Date().getTime();
                const fileName = timeStamp+"_"+file.name;

                try{
                    console.log(file);
                //send to superbase
                    const response = supabase.storage.from("images").upload(fileName , file , 
                        {
                            upsert : false,
                            cacheControl : "3600"
                        })
                        
                    const publicUrl = supabase.storage.from("images").getPublicUrl(fileName).data.publicUrl;
                    
                    resolve(publicUrl);
                }catch(e){
                    reject(e.response.message)
                }
            }
        }
    )
}