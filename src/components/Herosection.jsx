import React, { useState } from 'react'
import { useEffect } from 'react'
function Herosection() {
  const [datos, setdatos]= useState([])
  const [cargado, setcargado]= useState(false)
  let product1= Math.round(Math.random() * 19)
  let product2= Math.round(Math.random() * 19)
  useEffect(() =>{
    const fetchData= async () =>{
      await fetch("https://fakestoreapi.com/products").then(response => response.json()).then(data =>{
        setdatos(data)
        setcargado(true)
      })
    }

    fetchData()
  }, [])
  return (
    <>
    <section className='bg-red-600 flex place-content-center'>
      <article className='p-20'>
        <h2 className='text-5xl text-yellow-300'>Nuevos comienzos en 2026</h2>
        <h2 className='text-7xl text-white'>HASTA 90% OFF</h2>
        <h3 className=' text-5xl bg-yellow-300 place-self-start text-red-600 p-2 rounded-3xl'>COMPRA YA</h3>
      </article>
      <article className='flex place-content-center'>
        {

          
          cargado == true&&( 
            <div className='flex gap-5 place-content-center p-10'>
         <article className='cursor-pointer'>
          <img className='bg-white w-[15vw] h-[30vh] rounded-1xl' src={datos[product1].image} alt="" />
          <h2 className='bg-white rounded-1xl text-center text-2xl'>{datos[product1].price}$</h2>
          
         </article> 
         <article className='cursor-pointer'>
          <img className='bg-white w-[15vw] h-[30vh] rounded-1xl' g src={datos[product2].image} alt="" />
          <h2 className='bg-white rounded-1xl text-center text-2xl'>{datos[product2].price}$</h2>
         </article>
        </div>
        )
           
          
        
        }
      </article>
    </section>
    </>
  )
}

export default Herosection