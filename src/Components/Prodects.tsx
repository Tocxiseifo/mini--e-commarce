// import { useState } from "react"
import type { Product , CartItem } from "../types/interface"
import '../index.css'
import '../App.css'
import img from '../assets/images/c-d-x-PDX_a_82obo-unsplash.jpg'
import img2 from '../assets/images/fernando-andrade-potCPE_Cw8A-unsplash.jpg'
import img3 from '../assets/images/giorgio-trovato-K62u25Jk6vo-unsplash.jpg'
import img4 from '../assets/images/howard-bouchevereau-RSCirJ70NDM-unsplash.jpg'
import img5 from '../assets/images/joan-tran-reEySFadyJQ-unsplash.jpg'
import img6 from '../assets/images/maksim-larin-ezdrvzA1hZw-unsplash.jpg'

//===========npm imports==============
import { v4 as uuid } from 'uuid';

 
//===============Material UI
import Container from '@mui/material/Container';
import SideBar from "./SideBar"
import CardSide from './CartSection'
const products : Product[] = [
    {
        id:uuid(),
        title:'Head Phone',
        category:'electronics',
        image:img ,
        price:89.99,
        inStock:true
    },
    {
        id:uuid(),
        title:'Chanel ',
        category: 'makeup',
        image:img2 ,
        price:24.99,
        inStock:false
    },
    {
        id:uuid(),
        title:'Sun glasses',
        category: 'accessories',
        image:img3 ,
        price:45.99,
        inStock:true
    },
    {
        id:uuid(),
        title:'MacBook Pro M2',
        category: 'electronics',
        image:img4 ,
        price:1199.99,
        inStock:true
    },
    {
        id:uuid(),
        title:'Bottle',
        category: 'accessories',
        image:img5 ,
        price:19.99,
        inStock:false
    },
    {
        id:uuid(),
        title:'Pink New Balance Shoes',
        category: 'clothes',
        image:img6 ,
        price:74.99,
        inStock:true
    },
]

export default function Products() {
    return(
        <>
            <Container maxWidth="md" sx={{background:"white",display:"flex" , flexDirection:'row' , flexWrap:'wrap' , gap:'35px',height:'100vh'}}>
                <SideBar/>
                   <CardSide/>
               <div className="flex flex-row flex-wrap align-middle gap-[15px]">
                 {products.map((t)=>{
                     return(
                         <div key={t.id} className="bg-white h-[380px] w-[250px] object-contain flex align-middle text-middle justify-center flex-col   p-5 gap-3  border-black border-4 rounded-2xl">
                            <img src={t.image} className="h-[170px] w-[370px] object-contain " alt="" />
                            <h2 className="flex text-black font-extrabold text-xl">{t.title} </h2>
                            <h4 className="flex text-black">{t.category}</h4>
                            <h2 className="flex text-black">${t.price}</h2>
                            <button type="submit" className="w-[120px]  h-[40px] text-white text-middle bg-blue-600 rounded-2xl  cursor-pointer">Add To Cart</button>
                        </div>
                    )
                })
            }
            </div>
            </Container>
        </>
    )
}