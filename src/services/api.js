import axios from "axios";

const TOKEN_KEY = "acampa_jwt_token";

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Injeta o Bearer Token automaticamente em todas as requisições autenticadas
http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  const isRotaPublica =
    config.url?.startsWith("/auth/") ||
    config.url?.startsWith("/public/") ||
    config.url?.startsWith("/webhooks/");

  if (token && !isRotaPublica) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Padroniza mensagens de erro vindas do ProblemDetail do Spring Boot
http.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const detail =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      "Erro de comunicação com o servidor.";

    if (status === 401 || status === 403) {
      const isLogin = error.config?.url?.includes("/auth/login");
      if (!isLogin) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem("acampa_sessao_usuario");
      }
    }

    return Promise.reject(new Error(detail));
  },
);

export const tokenStorage = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

// ==================== ENDPOINTS AGRUPADOS ====================

export const authApi = {
  listarParoquiasPublicas: () => http.get("/auth/paroquias-publicas").then((r) => r.data),
  login: (payload) => http.post("/auth/login", payload).then((r) => r.data),
  onboarding: (payload) => http.post("/auth/onboarding", payload).then((r) => r.data),
};

export const paroquiaApi = {
  obterMinhaParoquia: () => http.get("/paroquia/me").then((r) => r.data),
  iniciarCheckoutSaas: (payload) =>
    http.post("/paroquia/assinatura/checkout", payload).then((r) => r.data),
  upgradePlano: (novoPlano) =>
    http.post("/paroquia/upgrade-plano", { novoPlano }).then((r) => r.data),
  atualizarRecebimento: (payload) => http.put("/paroquia/recebimento", payload).then((r) => r.data),
};

export const edicoesApi = {
  listar: () => http.get("/edicoes").then((r) => r.data),
  criar: (payload) => http.post("/edicoes", payload).then((r) => r.data),
  atualizar: (id, payload) => http.put(`/edicoes/${id}`, payload).then((r) => r.data),
  finalizar: (id, promoverCampistasParaServos = true) =>
    http.post(`/edicoes/${id}/finalizar`, { promoverCampistasParaServos }).then((r) => r.data),
};

export const equipeApi = {
  listarDaEdicao: (edicaoId) => http.get(`/edicoes/${edicaoId}/equipe`).then((r) => r.data),
  alocarServo: (edicaoId, payload) =>
    http.post(`/edicoes/${edicaoId}/equipe`, payload).then((r) => r.data),
  atualizarAlocacao: (inscricaoId, payload) =>
    http.patch(`/inscricoes-equipe/${inscricaoId}`, payload).then((r) => r.data),
  cortarServo: (inscricaoId) => http.delete(`/inscricoes-equipe/${inscricaoId}`),
  registrarPresenca: (inscricaoId, nomeFormacao, status) =>
    http
      .put(`/inscricoes-equipe/${inscricaoId}/presencas`, { nomeFormacao, status })
      .then((r) => r.data),
};

export const pessoasApi = {
  listarParoquia: () => http.get("/pessoas").then((r) => r.data),
  salvar: (payload) => http.post("/pessoas", payload).then((r) => r.data),
};

export const campistasApi = {
  listarDaEdicao: (edicaoId) => http.get(`/edicoes/${edicaoId}/campistas`).then((r) => r.data),
  listarDaParoquia: () => http.get("/campistas").then((r) => r.data),
  atualizarPagamento: (campistaId, valorPago) =>
    http.patch(`/campistas/${campistaId}/pagamento`, { valorPago }).then((r) => r.data),
};

export const financeiroApi = {
  listarMovimentacoes: (edicaoId) =>
    http.get(`/edicoes/${edicaoId}/movimentacoes`).then((r) => r.data),
  adicionarMovimentacao: (edicaoId, payload) =>
    http.post(`/edicoes/${edicaoId}/movimentacoes`, payload).then((r) => r.data),
  obterResumo: (edicaoId) => http.get(`/edicoes/${edicaoId}/resumo-financeiro`).then((r) => r.data),
};

export const configApi = {
  listarEquipes: () => http.get("/configuracoes/equipes").then((r) => r.data),
  salvarEquipe: (payload) => http.post("/configuracoes/equipes", payload).then((r) => r.data),
  removerEquipe: (codigo) => http.delete(`/configuracoes/equipes/${codigo}`),
  restaurarEquipesPadrao: () =>
    http.post("/configuracoes/equipes/restaurar-padrao").then((r) => r.data),
  salvarModalidade: (payload) =>
    http.post("/configuracoes/modalidades", payload).then((r) => r.data),
};

// ... restante do arquivo src/services/api.js

export const publicoApi = {
  obterEdicao: (edicaoId) => http.get(`/public/edicoes/${edicaoId}`).then((r) => r.data),
  consultarPassaportePorCpf: (cpf) =>
    http
      .get("/public/passaporte", { params: { cpf } })
      .then((r) => r.data)
      .catch(() => null),
  inscreverCampista: (edicaoId, payload) =>
    http.post(`/public/edicoes/${edicaoId}/campistas`, payload).then((r) => r.data),
  inscreverEquipe: (edicaoId, payload) =>
    http.post(`/public/edicoes/${edicaoId}/equipe`, payload).then((r) => r.data),
  consultarPagamentosPorCpf: (edicaoId, cpf) =>
    http.get(`/public/edicoes/${edicaoId}/pagamentos`, { params: { cpf } }).then((r) => r.data),
  criarPagamento: (edicaoId, payload) =>
    http.post(`/public/edicoes/${edicaoId}/pagamentos`, payload).then((r) => r.data),
};

export default http;
