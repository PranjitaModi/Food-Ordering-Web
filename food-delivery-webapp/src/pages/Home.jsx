import React, { useContext, useState } from 'react'
import Nav from '../components/Nav'
import Categories from '../Cateogory'
import Card from '../components/Card'
import { food_items } from "../food"
import { dataContext } from '../context/UserContext'
import { ImCross } from "react-icons/im"
import Card2 from '../components/Card2'

function Home() {
    let{cate,setCate,input,showCart, setShowCart}=useContext(dataContext)
    function filter(category){
        if(category==='All')
        {
            setCate(food_items)
        }
        else{
            let newList = food_items.filter((item)=>(item.food_category===category.toLowerCase()))
            setCate(newList)
        }
    }
    return (
        <div className='bg-slate-200 w-full min-h-screen'>
            <Nav />
            {!input?<div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
                {Categories.map((item)=>{
                    return <div className='w-[140px] h-[150px] bg-white flex flex-col  items-start gap-5 p-5 justify-start text-[20px] font-semibold text-gray-600 rounded-lg shadow-xl hover:bg-green-100 cursor-pointer transition-all duration-100'onClick={()=>filter(item.name)}>
                         {item.icon}
                         {item.name}
                        </div>
                })}
            </div>:null}
            
            <div className='w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-10 pb-10'>
                {cate.map((item)=>(
                <Card name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type}/>
                ))}
            </div>

<div className={` w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 ${showCart?"translate-x-0":"translate-x-full"} transition-all duration-300 `}>
    <header className='w-[100%] flex justify-between items-center '>
<span className='font-bold text-[18px]'>BAG</span>
<span ><ImCross className='cursor-pointer hover:text-green-600'onClick={()=>{
            setShowCart(false)
        }} /></span>
    </header>
    <Card2/>
</div>


        </div>
    )
}

export default Home 