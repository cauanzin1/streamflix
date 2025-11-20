import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(`/catalog?search=${encodeURIComponent(query)}`);
  };

  return (
    <header className="header">
      <div className="header-left">
        <Link to="/" className="logo">
          StreamFlix
        </Link>
        <nav className="nav">
          <Link to="/">Início</Link>
          <Link to="/catalog">Catálogo</Link>
          {user && <Link to="/profile">Minha Lista</Link>}
        </nav>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Buscar filmes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </form>

      <div className="header-right">
        {user ? (
          <>
            <span className="user-name">Olá, {user.username}</span>
            <button onClick={logout}>Sair</button>
          </>
        ) : (
          <Link to="/login" className="btn-primary">
            Entrar
          </Link>
        )}
      </div>
    </header>
  );
}
