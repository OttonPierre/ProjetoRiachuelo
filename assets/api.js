export function getToken() {
  return localStorage.getItem('token');
}

export function isAdmin() {
  return localStorage.getItem('is_admin') === 'true';
}

export function setAuth({ token, is_admin }) {
  localStorage.setItem('token', token);
  localStorage.setItem('is_admin', is_admin ? 'true' : 'false');
}

export function clearToken() {
  localStorage.removeItem('token');
  localStorage.removeItem('is_admin');
}

export async function apiRequest(url, options = {}) {
  const token = getToken();
  const headers = { ...(options.headers || {}) };

  if (token) {
    headers.Authorization = `Token ${token}`;
  }

  if (options.body && !(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      clearToken();
    }
    const mensagem = data.erro || data.detail || data.non_field_errors?.[0] || 'Erro na requisição.';
    const erro = new Error(mensagem);
    erro.status = response.status;
    throw erro;
  }

  return data;
}
