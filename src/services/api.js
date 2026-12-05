import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const sessaoSalva = localStorage.getItem('acampamento_auth')
  if (sessaoSalva) {
    try {
      const auth = JSON.parse(sessaoSalva)
      if (auth?.token) {
        config.headers.Authorization = `Bearer ${auth.token}`
      }
      if (auth?.paroquiaId) {
        config.headers['X-Paroquia-Id'] = auth.paroquiaId
      }
      if (auth?.modalidadeAtiva) {
        config.headers['X-Modalidade-Codigo'] = auth.modalidadeAtiva
      }
    } catch {
      // Ignora erro de parse caso storage esteja vazio
    }
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    if (status === 401 && !window.location.pathname.startsWith('/login')) {
      localStorage.removeItem('acampamento_auth')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authService = {
  login: (payload) => api.post('/auth/login', payload),
  onboardingSaas: (payload) => api.post('/auth/onboarding', payload),
}

export const edicoesService = {
  listar: () => api.get('/edicoes'),
  criar: (payload) => api.post('/edicoes', payload),
  atualizar: (id, payload) => api.put(`/edicoes/${id}`, payload),
  finalizar: (id, payload) => api.post(`/edicoes/${id}/finalizar`, payload),
}

export const equipeService = {
  listarEdicao: (edicaoId) => api.get(`/edicoes/${edicaoId}/equipe`),
  alocar: (edicaoId, payload) => api.post(`/edicoes/${edicaoId}/equipe`, payload),
  atualizarAlocacao: (inscricaoId, payload) => api.patch(`/inscricoes-equipe/${inscricaoId}`, payload),
  remover: (inscricaoId) => api.delete(`/inscricoes-equipe/${inscricaoId}`),
  registrarPresenca: (inscricaoId, payload) =>
    api.put(`/inscricoes-equipe/${inscricaoId}/presencas`, payload),
}

export const campistasService = {
  listarEdicao: (edicaoId) => api.get(`/edicoes/${edicaoId}/campistas`),
  inscreverPublico: (edicaoId, payload) => api.post(`/public/edicoes/${edicaoId}/campistas`, payload),
  atualizarPagamento: (campistaId, valorPago) =>
    api.patch(`/campistas/${campistaId}/pagamento`, { valorPago }),
}

export const passaporteService = {
  buscarPorCpf: (cpf) => api.get('/public/passaporte', { params: { cpf } }),
  listarParoquia: () => api.get('/pessoas'),
  salvar: (payload) => api.post('/pessoas', payload),
}

export const pagamentosService = {
  consultarPorCpf: (edicaoId, cpf) =>
    api.get(`/public/edicoes/${edicaoId}/pagamentos`, { params: { cpf } }),
  gerarCobranca: (edicaoId, payload) =>
    api.post(`/public/edicoes/${edicaoId}/pagamentos`, payload),
}

export default api