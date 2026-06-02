import React from 'react'
import image1 from "../assets/image1.avif"; 
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
function Card({name,image,id,price,type}){
    return(
        <div className='w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-3 border-green-500 transition-all duration-100'>
<div className='w-[100%] h-[60%] overflow-hidden rounded-lg '>
<img src={image} alt="" className='object-cover'/>
</div>
<div className='text-2xl font-semibold'>
{name}
</div>
<div className='w-full flex justify-between items-center'>
    <div className='text-green-500 font-bold text-lg'>Rs{price}/-</div>
<div className='flex justify-center items-center gap-1 text-green-500 font-semibold text-lg'>{type==="veg"?<LuLeafyGreen />:<GiChickenOven className='text-red-700' />}<span className={type==="veg"?"text-green-500":"text-red-700"}>{type}</span></div>
</div>
<div>
    <button className='w-full p-3 bg-green-600 text-gray rounded-lg hover:bg-green-400 transition-all cursor-pointer'>Add to Cart</button>
</div>
        </div>
    )
}

export default Card