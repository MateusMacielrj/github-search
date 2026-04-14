
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Header from './Componentes/Header/header'
import Conteudo from './Componentes/Section/section'
import Rodape from './Componentes/Footer/footer'
import Usuario from './Componentes/Usuario/usuario'

import './App.css'
import './Componentes/Header/header.css'
import './Componentes/Section/section.css'
import './Componentes/Footer/footer.css'
import './Componentes/Usuario/usuario.css'


function App() {
  
  

  return (
    <div className='App'>
     <BrowserRouter>

      <Header />

      <Routes>
        <Route path="/" element={<Conteudo />} />
        <Route path="/usuario/:username" element={<Usuario />} />
      </Routes>

      <Rodape />

    </BrowserRouter>
    </div>
  )
}

export default App
