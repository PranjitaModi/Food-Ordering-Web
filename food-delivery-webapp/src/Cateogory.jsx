import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { LuSoup } from "react-icons/lu";
import { CiBowlNoodles } from "react-icons/ci";
import { TbToolsKitchen3 } from "react-icons/tb";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
 const Categories = [
    {
        id:1,
        name:"All",
        icon:<TiThSmallOutline className=" w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:2,
        name:"Breakfast",
        icon:<MdFreeBreakfast className=" w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:3,
        name:"Soups",
        icon:<LuSoup className=" w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:4,
        name:"Pasta",
        icon:<CiBowlNoodles className=" w-[60px] h-[60px] text-green-600" />
    },
    {
        id:5,
        name:"MainCourse",
        icon: ( <span className="scale-100">
            <TbToolsKitchen3 className=" w-[60px] h-[60px] text-green-600" /></span>)
    },
    {
        id:6,
        name:"Pizza",
        icon:<GiFullPizza className=" w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:7,
        name:"Burger",
        icon:<GiHamburger className=" w-[60px] h-[60px] text-green-600" />
    }
]

export default Categories;