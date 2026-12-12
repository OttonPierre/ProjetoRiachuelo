import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest } from './api';
import Layout from './Layout';
import PetCard from './PetCard';

function Dashboard() {
  const navigate = useNavigate();
  const [adocoes, setAdocoes] = useState([]);
  const [desaparecidos, setDesaparecidos] = useState([]);
  const [abaAtiva, setAbaAtiva] = useState('adocao');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    apiRequest('/api/dashboard/')
      .then((data) => {
        setAdocoes(data.adocoes || []);
        setDesaparecidos(data.meus_desaparecidos || []);
      })
      .catch((err) => {
        if (err.status === 401) {
          navigate('/login');
          return;
        }
        if (err.status === 403) {
          navigate('/');
          return;
        }
        setErro('Erro ao carregar dados do painel.');
      })
      .finally(() => setCarregando(false));
  }, [navigate]);

  const marcarAdotado = async (id) => {
    try {
      await apiRequest(`/api/adocoes/${id}/adotar/`, { method: 'PATCH' });
      setAdocoes(adocoes.map((item) => (item.id === id ? { ...item, adotado: true } : item)));
    } catch (err) {
      setErro(err.message);
    }
  };

  const excluirAnimal = async (animalId, tipo) => {
    if (!window.confirm('Tem certeza que deseja excluir este registro?')) return;

    try {
      await apiRequest(`/api/animais/${animalId}/`, { method: 'DELETE' });
      if (tipo === 'adocao') {
        setAdocoes(adocoes.filter((item) => item.animal.id !== animalId));
      } else {
        setDesaparecidos(desaparecidos.filter((item) => item.animal.id !== animalId));
      }
    } catch (err) {
      setErro(err.message);
    }
  };

  const totalDisponiveis = adocoes.filter((item) => !item.adotado).length;
  const totalAdotados = adocoes.filter((item) => item.adotado).length;

  return (
    <Layout>
      <section className="hero">
        <div className="hero-content">
          <h1>Painel da <span>Iniciativa.</span></h1>
          <p>
            Gerencie os animais disponíveis para adoção e acompanhe os alertas de desaparecidos.
          </p>
          <div className="hero-actions">
            <Link to="/cadastrar-adocao" className="btn-primary">
              + Cadastrar para Adoção
            </Link>
            <Link to="/cadastrar-desaparecido" className="btn-secondary">
              + Alertar Desaparecido
            </Link>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Disponíveis</h3>
          <p className="kpi-valor">{totalDisponiveis}</p>
          <p>Animais aguardando um lar amoroso.</p>
        </div>
        <div className="feature-card">
          <h3>Adotados</h3>
          <p className="kpi-valor">{totalAdotados}</p>
          <p>Animais que já encontraram uma família.</p>
        </div>
        <div className="feature-card">
          <h3>Desaparecidos</h3>
          <p className="kpi-valor">{desaparecidos.length}</p>
          <p>Alertas de desaparecidos cadastrados.</p>
        </div>
      </section>

      <section className="dashboard-tabs">
        <div className="hero-actions">
          <button
            className={abaAtiva === 'adocao' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setAbaAtiva('adocao')}
          >
            Adoção ({adocoes.length})
          </button>
          <button
            className={abaAtiva === 'desaparecidos' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setAbaAtiva('desaparecidos')}
          >
            Desaparecidos ({desaparecidos.length})
          </button>
        </div>
      </section>

      {erro && <p className="estado-vazio msg-erro">{erro}</p>}
      {carregando && <p className="estado-vazio">Carregando painel...</p>}

      {!carregando && abaAtiva === 'adocao' && (
        adocoes.length === 0 ? (
          <p className="estado-vazio">Nenhum animal cadastrado para adoção.</p>
        ) : (
          <section className="pet-grid">
            {adocoes.map((item) => (
              <PetCard
                key={item.id}
                animal={item.animal}
                badgeTexto={item.adotado ? 'Adotado' : 'Disponível'}
                badgeClasse={item.adotado ? 'pet-badge-neutro' : 'pet-badge-verde'}
              >
                <div className="card-actions">
                  {!item.adotado && (
                    <button
                      className="btn-primary btn-sm"
                      onClick={() => marcarAdotado(item.id)}
                    >
                      Marcar Adotado
                    </button>
                  )}
                  <button
                    className="btn-secondary btn-sm"
                    onClick={() => excluirAnimal(item.animal.id, 'adocao')}
                  >
                    Excluir
                  </button>
                </div>
              </PetCard>
            ))}
          </section>
        )
      )}

      {!carregando && abaAtiva === 'desaparecidos' && (
        desaparecidos.length === 0 ? (
          <p className="estado-vazio">Nenhum alerta de desaparecido cadastrado.</p>
        ) : (
          <section className="pet-grid">
            {desaparecidos.map((item) => (
              <PetCard
                key={item.id}
                animal={item.animal}
                badgeTexto="Desaparecido"
                badgeClasse="pet-badge-alerta"
              >
                <span>
                  Desapareceu em: <strong>{item.data_desaparecimento}</strong>
                </span>
                <span>
                  Contato: <strong>{item.contato}</strong>
                </span>
                <span>{item.descricao_desaparecido}</span>
                <div className="card-actions">
                  <button
                    className="btn-secondary btn-sm"
                    onClick={() => excluirAnimal(item.animal.id, 'desaparecido')}
                  >
                    Excluir
                  </button>
                </div>
              </PetCard>
            ))}
          </section>
        )
      )}
    </Layout>
  );
}

export default Dashboard;
