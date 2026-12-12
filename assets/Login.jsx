import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest, setAuth } from './api';
import Layout from './Layout';

function Login() {
  const navigate = useNavigate();
  const [modoCadastro, setModoCadastro] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cidade, setCidade] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro('');
    setEnviando(true);

    try {
      const url = modoCadastro ? '/api/registrar/' : '/api/login/';
      const payload = modoCadastro
        ? { email, password, first_name: firstName, telefone, cidade }
        : { email, password };

      const data = await apiRequest(url, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (data?.token) {
        setAuth(data);
        navigate(data.is_admin ? '/dashboard' : '/');
      } else {
        setErro('Não foi possível autenticar.');
      }
    } catch (err) {
      setErro(
        modoCadastro
          ? err.message
          : 'E-mail ou senha inválidos.'
      );
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Layout>
      <section className="hero">
        <div className="hero-content">
          <h1>
            {modoCadastro ? 'Criar ' : 'Acesso ao '}
            <span>{modoCadastro ? 'Conta.' : 'Sistema.'}</span>
          </h1>
          <p>
            {modoCadastro
              ? 'Cadastre-se com seu e-mail para divulgar animais para adoção e alertas de desaparecidos.'
              : 'Entre com seu e-mail e senha para acessar sua conta.'}
          </p>
        </div>
      </section>

      <section className="form-section">
        <div className="feature-card form-card" style={{ maxWidth: '480px' }}>
          <form onSubmit={handleSubmit} className="pet-form">
            {erro && <p className="msg-erro">{erro}</p>}

            {modoCadastro && (
              <div className="form-group">
                <label>Nome ou Iniciativa</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Seu nome"
                />
              </div>
            )}

            <div className="form-group">
              <label>E-mail</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
              />
            </div>

            {modoCadastro && (
              <div className="form-row">
                <div className="form-group">
                  <label>WhatsApp</label>
                  <input
                    type="text"
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="(84) 99999-9999"
                  />
                </div>

                <div className="form-group">
                  <label>Cidade</label>
                  <input
                    type="text"
                    value={cidade}
                    onChange={(e) => setCidade(e.target.value)}
                    placeholder="Riachuelo"
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Senha</label>
              <input
                type="password"
                required
                minLength={modoCadastro ? 6 : undefined}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sua senha"
              />
            </div>

            <button type="submit" className="btn-primary" disabled={enviando}>
              {enviando ? 'Aguarde...' : modoCadastro ? 'Criar Conta' : 'Entrar'}
            </button>

            <div style={{ textAlign: 'center' }}>
              <button
                type="button"
                className="link-btn"
                onClick={() => {
                  setModoCadastro(!modoCadastro);
                  setErro('');
                }}
              >
                {modoCadastro ? 'Já tem conta? Entrar' : 'Não tem conta? Cadastre-se'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}

export default Login;
