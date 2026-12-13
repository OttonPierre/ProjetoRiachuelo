import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, clearToken, getToken, isAdmin } from './api';
import icon from './icone.png';

function Layout({ children }) {
  const navigate = useNavigate();
  const token = getToken();
  const [admin, setAdmin] = useState(isAdmin());

  useEffect(() => {
    if (token && localStorage.getItem('is_admin') === null) {
      apiRequest('/api/me/')
        .then((data) => {
          const flag = Boolean(data?.is_admin);
          localStorage.setItem('is_admin', flag ? 'true' : 'false');
          setAdmin(flag);
        })
        .catch(() => setAdmin(false));
    } else {
      setAdmin(isAdmin());
    }
  }, [token]);

  const handleLogout = () => {
    clearToken();
    setAdmin(false);
    navigate('/');
  };

  return (
    <div className="app-container">
      <header className="navbar">
        <Link to="/" className="logo">
          <img src={icon} alt="Projeto Riachuelo Logo" className="logo-img" />
          S.O.S Animais: Riachuelo
        </Link>

        <nav className="nav-links">
          <Link to="/">Início</Link>
          <Link to="/adotar">Adotar</Link>
          <Link to="/desaparecidos">Desaparecidos</Link>
          {token && admin && <Link to="/dashboard">Painel</Link>}
        </nav>

        <div className="nav-action">
          <a
            href="https://ottonpierre.github.io/ProjetoRiachuelo/docs/manual-usuario.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-help"
            title="Manual do Usuário"
          >
            Ajuda
          </a>
          {token ? (
            <button className="btn-primary" onClick={handleLogout}>
              Sair
            </button>
          ) : (
            <Link to="/login" className="btn-primary">
              Entrar
            </Link>
          )}
        </div>
      </header>

      <main>{children}</main>
    </div>
  );
}

export default Layout;
