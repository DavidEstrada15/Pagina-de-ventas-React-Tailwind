import React from 'react'
import Headerofferts from '../components/Headerofferts.jsx'
import Header from '../components/Header.jsx'
import { useLocation } from 'react-router-dom'
import Producttobuy from "../components/Producttobuy.jsx"
function Product() 
{const location= useLocation()
  const dato = location.state
  return (
    <>
    <div>
        <div className='top-0 sticky z-20'>
        <Headerofferts></Headerofferts>
        <Header></Header>
        </div>
        <Producttobuy props= {dato}>

        </Producttobuy>
        </div></>
  )
}

export default Product