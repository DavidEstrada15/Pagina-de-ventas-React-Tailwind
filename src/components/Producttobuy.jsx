import React from 'react'
import { Link } from 'react-router-dom'
function Producttobuy(props) {
  return (
    <>
    <h2 className='p-5'><Link to='/'>Inicio |</Link>{props.props.category}</h2>
    <main className='flex p-20 gap-5'>
      <div className='flex flex-col gap-10'>
    
    <img src={props.props.image} className='w-[150vw] h-[50vh]' alt="" /></div>
    <div className='flex flex-col gap-5'>
      <h2>{props.props.title}</h2>
      <h2>{props.props.description}</h2>
      <p className='text-3xl'>${props.props.price}</p>
      <article className='flex bg-amber-100 place-items-center p-2 gap-5'>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="scale-200 text-green-500" viewBox="0 0 16 16">
  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
</svg><h2 className='text-green-500'>Envio gratis</h2> <p>|</p>
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="scale-200 text-green-500" viewBox="0 0 16 16">
  <path d="M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06.733.733 0 0 1 1.047 0l3.052 3.093 5.4-6.425z"/>
</svg><h2>$4 dolares de credito por retraso</h2>
      </article>
      <button className='bg-orange-400 place-self-start text-white px-5 py-3 rounded-3xl w-[70%]'>Añadir al carrito</button>
    </div></main>
    </>
  )
}

export default Producttobuy