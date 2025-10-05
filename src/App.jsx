import { useState } from 'react'
import './App.css'
import { Route, Routes, useLocation } from 'react-router-dom'
import Mealinfo from './Components/Mealinfo'
import Navbar from './Components/Navbar'
import Signin from './Components/Signpage'
import About from './Components/About'
import Contact from './Components/Contact'
import Mainpage from './Components/Mainpage'
import { Fav, FavProvider } from './Components/Addtofav'

function App() {
  const [count, setCount] = useState(0)
  

  return (
    <>
      <FavProvider>
     <Navbar />
    
      <Routes>
        <Route path='Food-Recipe-App' element={<Mainpage />}/>
        <Route path='/' element={<Mainpage />} />
        <Route path='/:mealid'  element={<Mealinfo />}/>
        <Route path='/favorites' element={<Fav/>}/>
        <Route path='/signpage'   element={<Signin />} />
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        
      </Routes>
      </FavProvider>
    </>
  )
}

export default App
