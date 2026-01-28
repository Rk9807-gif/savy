"use client"
import { useState } from "react"


export default function addButton(){

    const [count, setCount] = useState(0);

    return(
   
        <button onClick={()=>setCount(prev=> ++prev)} className="relative flex items-center justify-center aspect-7/4 rounded-3xl min-w-50 bg-white text-black shadow-md active:scale-99 hover:shadow-lg gap-8">
            <span className="text-7xl font-thin">+</span><span className="text-2xl">Add</span>
            <span className="absolute p-1 text-white -top-2 -right-2 rounded-full bg-red-500 min-w-8" > {count}</span>
        </button>
       

    )
}