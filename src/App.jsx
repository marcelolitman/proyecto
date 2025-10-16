import Inicio from './components/Inicio'
import {Routes, Route, Link} from 'react-router-dom'
import Ofertas from './components/Ofertas'
import NavBar from './components/NavBar'
import Detalle from './components/Detalle'
import Header from './components/Header'
import Footer from './components/Footer'


function App() {
 

  return (
    <>
      <Header/>
      <Routes>
          <Route path="/" element={<Inicio/>}/>
          <Route path="/inicio" element={<Inicio/>}/>
          <Route path="/ofertas" element={<Ofertas/>}/>
          <Route path="/detalle/:id" element={<Detalle/>} />          
      </Routes>
      <Footer/>               
      
    </>
  )
}

export default App
