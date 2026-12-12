import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { getToken, isAdmin } from './api';
import CadastrarPet from './CadastrarPet';
import Dashboard from './Dashboard';
import Layout from './Layout';
import ListaPets from './ListaPets';
import Login from './Login';

function RotaPrivada({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

function RotaAdmin({ children }) {
  if (!getToken()) return <Navigate to="/login" replace />;
  return isAdmin() ? children : <Navigate to="/" replace />;
}

function Home() {
  return (
    <Layout>
      <section className="hero">
        <div className="hero-content">
          <h1>Todo animal merece um <span>lar amoroso.</span></h1>
          <p>
            Junte-se à nossa comunidade para adotar um novo melhor amigo ou ajudar a reunir animais perdidos com suas famílias.
          </p>
          <div className="hero-actions">
            <Link to="/adotar" className="btn-primary">
              Encontrar um Pet
            </Link>
            <Link to="/cadastrar-desaparecido" className="btn-secondary">
              Cadastrar Pet Desaparecido
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Adotar</h3>
          <p>Navegue pela nossa lista de animais adoráveis à espera de uma segunda chance. Encontre seu par perfeito hoje.</p>
        </div>
        <div className="feature-card">
          <h3>Reencontrar</h3>
          <p>Cadastre animais desaparecidos para alertar a comunidade e trazê-los para casa em segurança.</p>
        </div>
        <div className="feature-card">
          <h3>Voluntariado</h3>
          <p>Faça parte da nossa equipe de resgate e faça uma diferença real na vida dos animais.</p>
        </div>
      </section>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/adotar" element={<ListaPets tipo="adocao" />} />
        <Route path="/desaparecidos" element={<ListaPets tipo="desaparecidos" />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaAdmin>
              <Dashboard />
            </RotaAdmin>
          }
        />
        <Route
          path="/cadastrar-adocao"
          element={
            <RotaPrivada>
              <CadastrarPet tipo="adocao" />
            </RotaPrivada>
          }
        />
        <Route
          path="/cadastrar-desaparecido"
          element={
            <RotaPrivada>
              <CadastrarPet tipo="desaparecido" />
            </RotaPrivada>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
