import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Hero from './components/Hero'
import './App.css'
import Nav from './components/Nav'
import About from './components/About'
import Products from './components/Product'
import ImgSlider from './components/ImgSlider'
import BestProd from './components/BestProd'
import Map from './components/Map'
import Fotter from './components/Fotter'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Nav/>
   <Hero/>
   <ImgSlider/>
   <About/>
   <Products/>
   <BestProd/>
<Map/>
<Fotter/>
   </>
  )
}

export default App
