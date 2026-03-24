const API = (() => {
  const BASE = '/api';

  // En Java usamos Basic Auth (no cookies de sesión)
  let _credentials = null;

  const request = async (method, path, body = null) => {
    const opts = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    // Adjuntar Basic Auth si existen credenciales
    if (_credentials) {
      const b64 = btoa(`${_credentials.email}:${_credentials.password}`);
      opts.headers['Authorization'] = `Basic ${b64}`;
    }

    if (body) {
      opts.body = JSON.stringify(body);
    }

    const res = await fetch(`${BASE}${path}`, opts);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || 'Error en la solicitud.');
    }

    return data;
  };

  return {
    register: (body) => request('POST', '/auth/register', body),

    login: async (body) => {
      const data = await request('POST', '/auth/login', body);
      _credentials = {
        email: body.email,
        password: body.password
      };
      return data;
    },

    logout: () => {
      _credentials = null;
      return Promise.resolve({ status: 'success' });
    },

    me: () => request('GET', '/auth/me'),

    getAll: (params = '') => request('GET', `/passwords${params}`),

    getOne: (id) => request('GET', `/passwords/${id}`),

    create: (body) => request('POST', '/passwords', body),

    update: (id, body) => request('PUT', `/passwords/${id}`, body),

    remove: (id) => request('DELETE', `/passwords/${id}`),

    reveal: (id) => request('GET', `/passwords/${id}/reveal`)
  };
})();