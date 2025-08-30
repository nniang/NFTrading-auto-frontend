import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/headers'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Contact from './pages/contact'
import Promotion from './pages/promotion'
import Catalogue from './pages/catalogue'
function App() {
 

  return (
    <div className="max-w-[1800px] min-h-screen bg-[#0f172a]">
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/catalogue' element={<Catalogue />}/>
        <Route path='/promotion ' element={<Promotion />}/>
        <Route path='/contact' element={<Contact />}/>
      </Routes>

     
    
    </div>
  )
}

export default App
