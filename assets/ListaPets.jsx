import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from './api';
import Layout from './Layout';
import PetCard, { ContatoPet } from './PetCard';

const CONFIG = {
  adocao: {
    endpoint: '/api/adocoes/',
    titulo: 'Animais para ',
    destaque: 'Adoção.',
    subtitulo: 'Conheça os pets que estão esperando por um novo lar amoroso em Riachuelo.',
    ctaTexto: 'Divulgar Pet para Adoção',
    ctaRota: '/cadastrar-adocao',
    vazio: 'Nenhum animal disponível para adoção no momento.',
    erro: 'Não foi possível carregar os animais para adoção.',
    badgeTexto: 'Disponível',
    badgeClasse: 'pet-badge-verde',
    botaoContato: 'Quero Adotar',
  },
  desaparecidos: {
    endpoint: '/api/desaparecidos/',
    titulo: 'Pets ',
    destaque: 'Desaparecidos.',
    subtitulo: 'Ajude a reunir esses animais com suas famílias. Se tiver alguma informação, entre em contato.',
    ctaTexto: 'Alertar Pet Desaparecido',
    ctaRota: '/cadastrar-desaparecido',
    vazio: 'Nenhum alerta de animal desaparecido cadastrado.',
    erro: 'Não foi possível carregar os alertas de desaparecidos.',
    badgeTexto: 'Desaparecido',
    badgeClasse: 'pet-badge-alerta',
    botaoContato: 'Tenho informações',
  },
};

function ListaPets({ tipo }) {
  const cfg = CONFIG[tipo];
  const [itens, setItens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    setCarregando(true);
    setErro('');
    apiRequest(cfg.endpoint)
      .then((data) => setItens(data || []))
      .catch(() => setErro(cfg.erro))
      .finally(() => setCarregando(false));
  }, [cfg.endpoint, cfg.erro]);

  return (
    <Layout>
      <section className="hero">
        <div className="hero-content">
          <h1>
            {cfg.titulo}
            <span>{cfg.destaque}</span>
          </h1>
          <p>{cfg.subtitulo}</p>
          <div className="hero-actions">
            <Link to={cfg.ctaRota} className="btn-primary">
              {cfg.ctaTexto}
            </Link>
          </div>
        </div>
      </section>

      {carregando && <p className="estado-vazio">Carregando...</p>}
      {erro && <p className="estado-vazio msg-erro">{erro}</p>}
      {!carregando && !erro && itens.length === 0 && <p className="estado-vazio">{cfg.vazio}</p>}

      {itens.length > 0 && (
        <section className="pet-grid">
          {itens.map((item) => {
            const mensagem =
              tipo === 'adocao'
                ? `Olá! Tenho interesse em adotar o(a) ${item.animal.nome} pelo S.O.S Animais de Riachuelo.`
                : `Olá! Tenho informações sobre o(a) ${item.animal.nome} (desaparecido) no S.O.S Animais de Riachuelo.`;

            return (
              <PetCard
                key={item.id}
                animal={item.animal}
                badgeTexto={cfg.badgeTexto}
                badgeClasse={cfg.badgeClasse}
              >
                {tipo === 'adocao' ? (
                  <span>
                    Publicado em: <strong>{item.data_publicacao}</strong>
                  </span>
                ) : (
                  <>
                    <span>
                      Desapareceu em: <strong>{item.data_desaparecimento}</strong>
                    </span>
                    <span>{item.descricao_desaparecido}</span>
                  </>
                )}

                <ContatoPet
                  contato={item.contato}
                  textoBotao={cfg.botaoContato}
                  mensagemWhatsapp={mensagem}
                />
              </PetCard>
            );
          })}
        </section>
      )}
    </Layout>
  );
}

export default ListaPets;
