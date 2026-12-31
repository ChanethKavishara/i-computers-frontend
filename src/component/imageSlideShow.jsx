import { useState } from "react"

export default function ImageSlideShow(prpos){
    const [activeImage,setActiveImage] = useState(0);
    const images = prpos.images || []
    return (
        <div className="w-[500px] h-[600px] flex flex-col">
            <img className="w-full aspect-square object-cover" src={images[activeImage]}/>
            <div className="h-[100px] w-full flex items-center justify-center gap-2">
                {
                    images.map(
                        (item,index)=>{
                            return (
                                <img className={"w-[90px] h-[90px] cursor-pointer rounded-xl"+(index == activeImage ? " border-4 border-accent" : "")}
                                onClick={
                                    ()=>{
                                        setActiveImage(index);
                                    }
                                }
                                src={item} key={index} />
                            )
                        }
                    )
                }

            </div>
        </div>
    )
}