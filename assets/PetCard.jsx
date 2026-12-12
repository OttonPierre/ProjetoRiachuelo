import { useState } from 'react';

function gerarLinkWhatsapp(contato, mensagem) {
  const digitos = (contato || '').replace(/\D/g, '');
  if (digitos.length < 8) return null;

  const numero = digitos.length <= 11 ? `55${digitos}` : digitos;
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

export function ContatoPet({ contato, textoBotao, mensagemWhatsapp }) {
  const [aberto, setAberto] = useState(false);
  const linkWhatsapp = gerarLinkWhatsapp(contato, mensagemWhatsapp);

  return (
    <>
      <div className="card-actions">
        <button
          type="button"
          className="btn-primary btn-sm"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? 'Fechar Contato' : textoBotao}
        </button>
      </div>

      {aberto && (
        <div className="adocao-contato-box">
          {contato ? (
            <>
              <span>
                Contato: <strong>{contato}</strong>
              </span>
              {linkWhatsapp && (
                <a
                  href={linkWhatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary btn-sm"
                >
                  Conversar no WhatsApp
                </a>
              )}
            </>
          ) : (
            <span>
              Nenhum telefone foi informado neste cadastro. Entre em contato com a iniciativa.
            </span>
          )}
        </div>
      )}
    </>
  );
}

function PetCard({ animal, badgeTexto, badgeClasse = 'pet-badge-verde', children }) {
  const idadeTexto = animal.idade === 1 ? '1 ano' : `${animal.idade} anos`;

  return (
    <article className="pet-card">
      <div className="pet-card-img-box">
        {animal.foto ? (
          <img src={animal.foto} alt={animal.nome} className="pet-card-img" />
        ) : (
          <span className="pet-sem-foto">Sem foto</span>
        )}
      </div>

      <div className="pet-card-body">
        <div className="pet-card-header">
          <h3>{animal.nome}</h3>
          {badgeTexto && <span className={`pet-badge ${badgeClasse}`}>{badgeTexto}</span>}
        </div>

        <p className="pet-meta">
          <strong>{animal.especie}</strong> • {animal.raca}
        </p>

        <div className="pet-tags">
          <span className="pet-tag">{idadeTexto}</span>
          <span className="pet-tag">Porte {animal.porte_display || animal.porte}</span>
          <span className="pet-tag">{animal.sexo_display || animal.sexo}</span>
        </div>

        {animal.descricao_animal && <p className="pet-desc">{animal.descricao_animal}</p>}

        {children && <div className="pet-card-footer">{children}</div>}
      </div>
    </article>
  );
}

export default PetCard;
