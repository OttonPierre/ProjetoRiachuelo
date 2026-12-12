import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest, isAdmin } from './api';
import Layout from './Layout';

const ESTADO_INICIAL = {
  nome: '',
  idade: '',
  especie: '',
  raca: '',
  porte: 'M',
  sexo: 'M',
  descricao_animal: '',
  contato: '',
  data_desaparecimento: '',
  descricao_desaparecido: '',
};

function CadastrarPet({ tipo }) {
  const navigate = useNavigate();
  const ehDesaparecido = tipo === 'desaparecido';
  const [dados, setDados] = useState(ESTADO_INICIAL);
  const [foto, setFoto] = useState(null);
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const atualizar = (campo) => (e) => setDados({ ...dados, [campo]: e.target.value });
  const destinoVolta = isAdmin() ? '/dashboard' : ehDesaparecido ? '/desaparecidos' : '/adotar';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setEnviando(true);

    const formData = new FormData();
    const campos = [
      'nome',
      'idade',
      'especie',
      'raca',
      'porte',
      'sexo',
      'contato',
      ...(ehDesaparecido ? ['data_desaparecimento', 'descricao_desaparecido'] : []),
    ];

    campos.forEach((campo) => formData.append(campo, dados[campo]));
    formData.append('descricao_animal', dados.descricao_animal || 'Sem Descrição.');
    if (foto) {
      formData.append('foto', foto);
    }

    try {
      await apiRequest(ehDesaparecido ? '/api/desaparecidos/' : '/api/adocoes/', {
        method: 'POST',
        body: formData,
      });
      navigate(destinoVolta);
    } catch (err) {
      if (err.status === 401) {
        navigate('/login');
        return;
      }
      setErro('Erro ao salvar cadastro. Confira os campos e tente novamente.');
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Layout>
      <section className="hero">
        <div className="hero-content">
          <h1>
            {ehDesaparecido ? 'Alertar Pet ' : 'Cadastrar para '}
            <span>{ehDesaparecido ? 'Desaparecido.' : 'Adoção.'}</span>
          </h1>
          <p>
            {ehDesaparecido
              ? 'Informe os detalhes do animal e onde ele foi visto pela última vez para mobilizar a comunidade.'
              : 'Preencha as informações do animal para divulgá-lo na nossa página de adoção.'}
          </p>
        </div>
      </section>

      <section className="form-section">
        <div className="feature-card form-card">
          <form onSubmit={handleSubmit} className="pet-form">
            {erro && <p className="msg-erro">{erro}</p>}

            {ehDesaparecido && <h3>Dados do Animal</h3>}

            <div className="form-group">
              <label>Nome do Animal</label>
              <input
                type="text"
                maxLength={50}
                required
                value={dados.nome}
                onChange={atualizar('nome')}
                placeholder="Ex: Bob"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Espécie</label>
                <input
                  type="text"
                  maxLength={50}
                  required
                  value={dados.especie}
                  onChange={atualizar('especie')}
                  placeholder="Ex: Cachorro, Gato"
                />
              </div>

              <div className="form-group">
                <label>Raça</label>
                <input
                  type="text"
                  maxLength={50}
                  required
                  value={dados.raca}
                  onChange={atualizar('raca')}
                  placeholder="Ex: SRD (Vira-lata)"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Idade (em anos)</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={dados.idade}
                  onChange={atualizar('idade')}
                  placeholder="Ex: 2"
                />
              </div>

              <div className="form-group">
                <label>Porte</label>
                <select value={dados.porte} onChange={atualizar('porte')}>
                  <option value="MP">Muito Pequeno</option>
                  <option value="P">Pequeno</option>
                  <option value="M">Médio</option>
                  <option value="G">Grande</option>
                  <option value="MG">Muito Grande</option>
                </select>
              </div>

              <div className="form-group">
                <label>Sexo</label>
                <select value={dados.sexo} onChange={atualizar('sexo')}>
                  <option value="M">Masculino</option>
                  <option value="F">Feminino</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Foto do Animal</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFoto(e.target.files[0] || null)}
              />
            </div>

            <div className="form-group">
              <label>{ehDesaparecido ? 'Características Físicas' : 'Descrição do Animal'}</label>
              <textarea
                rows="3"
                maxLength={200}
                value={dados.descricao_animal}
                onChange={atualizar('descricao_animal')}
                placeholder={
                  ehDesaparecido
                    ? 'Cor da pelagem, coleira, marcas...'
                    : 'Conte sobre o temperamento, vacinas, castração...'
                }
              />
            </div>

            {ehDesaparecido && <h3 className="form-divider">Dados do Desaparecimento</h3>}

            <div className={ehDesaparecido ? 'form-row' : 'form-group'}>
              <div className="form-group">
                <label>Telefone / WhatsApp para Contato</label>
                <input
                  type="text"
                  maxLength={50}
                  required
                  value={dados.contato}
                  onChange={atualizar('contato')}
                  placeholder="Ex: (84) 99999-9999"
                />
              </div>

              {ehDesaparecido && (
                <div className="form-group">
                  <label>Data do Desaparecimento</label>
                  <input
                    type="date"
                    required
                    value={dados.data_desaparecimento}
                    onChange={atualizar('data_desaparecimento')}
                  />
                </div>
              )}
            </div>

            {ehDesaparecido && (
              <div className="form-group">
                <label>Detalhes do Ocorrido</label>
                <textarea
                  rows="4"
                  required
                  value={dados.descricao_desaparecido}
                  onChange={atualizar('descricao_desaparecido')}
                  placeholder="Bairro, ponto de referência e como o animal desapareceu..."
                />
              </div>
            )}

            <div className="hero-actions">
              <button type="submit" className="btn-primary" disabled={enviando}>
                {enviando
                  ? 'Salvando...'
                  : ehDesaparecido
                    ? 'Publicar Alerta'
                    : 'Salvar Cadastro'}
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => navigate(destinoVolta)}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}

export default CadastrarPet;
