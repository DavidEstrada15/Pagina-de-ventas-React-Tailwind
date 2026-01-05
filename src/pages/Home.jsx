import React from 'react'
import Headerofferts from '../components/Headerofferts.jsx'
import Header from '../components/Header.jsx'
import Herosection from "../components/Herosection.jsx"
import Products from "../components/Products.jsx"
import Footer from "../components/Footer.jsx"
function Home() {
  return (
    <>
    <div>
      <div className='top-0 sticky z-20'>
        <Headerofferts></Headerofferts>
        <Header></Header></div>
        <Herosection></Herosection>
        <Products></Products>
        <Footer></Footer>
    </div>
    </>
  )
}

export default Home