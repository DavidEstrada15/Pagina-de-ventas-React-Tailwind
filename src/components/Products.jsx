import React from 'react'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
function Products() {
const [datos, setdatos]= useState([])
  const [cargado, setcargado]= useState(false)
  useEffect(() =>{
      const fetchData= async () =>{
        await fetch("https://fakestoreapi.com/products").then(response => response.json()).then(data =>{
          setdatos(data)
          setcargado(true)
        })
      }
  
      fetchData()
    }, [])
  return (<div className='p-2'><h2 className='text-amber-700 text-3xl place-self-center flex place-items-center gap-5'><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="scale-200 text-yellow-400" viewBox="0 0 16 16">
  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
</svg>OFERTAS DE 2026<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="scale-200 text-yellow-400" viewBox="0 0 16 16">
  <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z"/>
</svg></h2>
      <p className='text-4xl place-self-center'>EXPLORA TUS INTERESES</p>
    <section className='grid grid-cols-4 gap-6 p-20'>
      
      {
      datos.map(dato => (
        <Link to='/Product' key={dato.id} state= {dato}><article className='cursor-pointer'>
          <img className='bg-white w-[10vw] h-[20vh] place-self-center' src={dato.image} alt="" />
          <h2 className='line-clamp-1'>{dato.title}</h2>
          <div className='flex justify-between'>
            <p className='font-bold'>${dato.price}</p>
            <button className='border-3 px-5 py-1 rounded-3xl'>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="scale-150" viewBox="0 0 16 16">
  <path d="M9 5.5a.5.5 0 0 0-1 0V7H6.5a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V8h1.5a.5.5 0 0 0 0-1H9z"/>
  <path d="M.5 1a.5.5 0 0 0 0 1h1.11l.401 1.607 1.498 7.985A.5.5 0 0 0 4 12h1a2 2 0 1 0 0 4 2 2 0 0 0 0-4h7a2 2 0 1 0 0 4 2 2 0 0 0 0-4h1a.5.5 0 0 0 .491-.408l1.5-8A.5.5 0 0 0 14.5 3H2.89l-.405-1.621A.5.5 0 0 0 2 1zm3.915 10L3.102 4h10.796l-1.313 7zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0m7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/>
</svg></button>
          </div>
        </article></Link>
        
      ))
      }</section></div>
  )
}

export default Products