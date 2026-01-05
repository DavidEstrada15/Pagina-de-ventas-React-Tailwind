import Home from "./pages/Home.jsx"
import Product from "./pages/Product.jsx"
import './App.css'
import { Routes, Route } from "react-router-dom"
function App() {


  return (
    <>
<Routes>
  <Route path="/" element={<Home></Home>}></Route>
  <Route path="/Product" element={<Product></Product>}></Route>
</Routes>
    </>
  )
}

export default App
