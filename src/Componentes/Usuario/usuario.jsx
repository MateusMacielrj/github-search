import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function Usuario() {

  const { username } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      const response = await fetch(`https://api.github.com/users/${username}`);
      const data = await response.json();

      setUser(data);
    }

    loadUser();
  }, [username]);

  // loading
  if (!user) {
    return <p>Carregando...</p>;
  }

  return (
    <div className="container">
      <div className="profile-card">

        {/* AVATAR */}
        <img src={user.avatar_url} alt="Avatar do usuário" />

        {/* NOME */}
        <h1>{user.name ? user.name : "Sem nome"}</h1>

        {/* USERNAME */}
        <p>@{user.login}</p>

        {/* BIO */}
        <p>
          {user.bio ? user.bio : "Sem bio disponível"}
        </p>

        {/* INFOS EXTRAS */}
        <div className="extra-info">

          {user.location && (
            <p>📍 {user.location}</p>
          )}

          {user.company && (
            <p>🏢 {user.company}</p>
          )}

          {user.blog && (
            <p>
              🌐{" "}
              <a href={user.blog} target="_blank" rel="noreferrer">
                Site
              </a>
            </p>
          )}

        </div>

        {/* STATS */}
        <div className="stats">
          <div>
            <strong>{user.followers}</strong>
            <span>Seguidores</span>
          </div>

          <div>
            <strong>{user.following}</strong>
            <span>Seguindo</span>
          </div>

          <div>
            <strong>{user.public_repos}</strong>
            <span>Repositórios</span>
          </div>
        </div>

        {/* BOTÃO GITHUB */}
        <a
          className="github-btn"
          href={user.html_url}
          target="_blank"
          rel="noreferrer"
        >
          Ver no GitHub
        </a>

      </div>
    </div>
  );
}

export default Usuario;