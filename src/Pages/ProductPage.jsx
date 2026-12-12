import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import { axiosInstance } from '../config/axiosinstance'

const ProductPage = () => {
    const [productsData,setProductsData] =useState([])
    const [isLoading , setIsLoading] =useState(true)

    let getproductData = async () =>{
        try{
            let res =await axiosInstance.get("/products")
            console.log(res);
            setProductsData(res.data)
            setIsLoading(false)
            
        }catch(error){
            console.log('error in products api',error);
            
        }
    }
  useEffect(()=>{
getproductData()
  },[])

  if(isLoading) return <h1 className='text-4xl'>loding products</h1>
  return(
    <div className='grid grid-cols-4 gap-5'>
        {productsData.map((val)=>
        <ProductCard key={val.id} product={val}/>)}
    </div>
  )
}

export default ProductPage
