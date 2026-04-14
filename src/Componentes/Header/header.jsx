import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"

import Lupa from "../../assets/lupa.png"
import GitHub from "../../assets/github.png"

function Header () {

  const [userName, setUserName] = useState("")
  const navigate = useNavigate()
  const location = useLocation()

  const isUsuarioPage = location.pathname.includes("/usuario")

  function buscarUsuario (){
    if (!userName) return 
    navigate(`/usuario/${userName}`)
  }

  function voltarInicio(){
    setUserName("")
    navigate("/")
  }

  return (
    <header>
      <div className="header-container">

        <div className="titulo">
          <img src={GitHub} alt="" />
          <h1>GitHub Explorer</h1>
        </div>

        {/* BOTÃO CENTRAL (SÓ NA PÁGINA USUARIO) */}
        {isUsuarioPage && (
          <div className="home-center">
            <button onClick={voltarInicio}>
              Início
            </button>
          </div>
        )}

        <div className="search-box">
          <div className="input-wrapper">
            <img src={Lupa} alt="buscar" className="search-icon" />

            <input 
              value={userName}
              onChange={(e)=> setUserName(e.target.value)}
              type="text" 
              placeholder="Buscar usuário do GitHub"
            />
          </div>

          <button onClick={buscarUsuario}>
            Buscar
          </button>
        </div>

      </div>
    </header>
  )
}

export default Header