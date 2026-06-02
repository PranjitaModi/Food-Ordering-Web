import React from 'react'
import image1 from "../assets/image1.avif";
import { MdDelete } from "react-icons/md";

function Card2() {
    return (
        <div className='w-full h-[120px] bg-gray-200 p-2 rounded-lg shadow-xl mt-7 flex justify-between'>


            <div className='w-[60%] h-full  flex gap-5'>
                <div className='w-[60%] h-full overflow-hidden rounded-lg'>
                    <img src={image1} alt="" className='object-cover' />
                </div>


                <div className='w-[40%] h-full flex flex-col gap-5'>
                    <div className='text-lg font-semibold mt-1.5'>Pancake</div>
                    <div className='w-[110px] h-[50px] bg-slate-100 flex shadow-xl rounded-lg overflow-hidden font-semibold border-2 border-gray-500'>
                        <button className='w-[30%] h-full bg-white justify-center items-center text-green-600 font-bold text-xl overflow-hidden cursor-pointer hover:bg-gray-200'>-</button>
                        <span className='w-[40%] h-full flex justify-center items-center'>1</span>
                        <button className='w-[30%] h-full bg-white justify-center items-center text-green-600 font-bold text-xl overflow-hidden cursor-pointer hover:bg-gray-200'>+</button>
                    </div>
                </div>

            </div>
            <div className='flex flex-col justify-start items-end gap-12'>
                <span className='mt-1.5'>Rs499/-</span>
                <MdDelete className='w-[20px] h-[20px] text-red-400' />
            </div>
        </div>
    )
}

export default Card2
