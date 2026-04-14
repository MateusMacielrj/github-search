import Lupa from "../../assets/lupa.png"


function Conteudo () {
    return (
      <section>
        <div className="avatar"><img src={Lupa} alt="" /></div>
        <h2>Busque um usuário</h2>
        <p>Digite o nome de um usuário do GitHub no campo de busca para ver seu perfil e repositórios</p>
      </section>
    )
}

export default Conteudo;