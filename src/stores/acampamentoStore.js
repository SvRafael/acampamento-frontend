import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { EQUIPES_14, MODALIDADES_PADRAO, PLANOS_SAAS } from "@/domain/regrasAcampamento";
import {
  tokenStorage,
  authApi,
  paroquiaApi,
  edicoesApi,
  equipeApi,
  pessoasApi,
  campistasApi,
  financeiroApi,
  configApi,
} from "@/services/api";

const SESSAO_KEY = "acampa_sessao_usuario";

function normalizarParoquia(p, sessaoAtual = null) {
  if (!p) return null;
  const frentesLista = p.frentes?.length ? p.frentes : MODALIDADES_PADRAO;
  return {
    ...p,
    statusAssinatura: p.statusAssinatura || sessaoAtual?.statusAssinatura || "TRIAL",
    cicloCobranca: p.cicloCobranca || sessaoAtual?.cicloCobranca || "ANUAL",
    diasRestantesTrial: p.diasRestantesTrial ?? sessaoAtual?.diasRestantesTrial ?? 5,
    acessoEscritaLiberado: p.acessoEscritaLiberado !== false,
    frentes: frentesLista,
    modalidades: frentesLista,
  };
}

function normalizarEdicao(ed) {
  if (!ed) return null;
  return {
    ...ed,
    titulo: ed.titulo || ed.nome,
    label: ed.label || ed.nome,
  };
}

function normalizarInscricaoEquipe(item) {
  if (!item) return item;
  const presencasLimpas = {};
  Object.entries(item.presencas || {}).forEach(([chave, valor]) => {
    if (valor && valor !== "PENDENTE" && valor !== "LIMPAR") {
      presencasLimpas[chave] = valor;
    }
  });
  return {
    ...item,
    presencas: presencasLimpas,
  };
}

export const useAcampamentoStore = defineStore("acampamento", () => {
  const carregando = ref(false);
  const tokenAtual = ref(tokenStorage.get());
  const sessao = ref(JSON.parse(localStorage.getItem(SESSAO_KEY) || "null"));

  const paroquiasPublicas = ref([]);
  const paroquiaAtiva = ref(null);
  const edicoes = ref([]);
  const edicaoAtivaId = ref(null);

  const equipesConfiguradas = ref([]);
  const pessoasParoquia = ref([]);
  const equipeEdicaoAtiva = ref([]);
  const campistasEdicaoAtiva = ref([]);
  const campistasParoquia = ref([]);
  const movimentacoesEdicaoAtiva = ref([]);
  const resumoFinanceiroAtivo = ref({
    arrecadadoCampistas: 0,
    arrecadadoEquipe: 0,
    entradasExtras: 0,
    totalArrecadado: 0,
    totalSaidas: 0,
    saldoLiquido: 0,
    pendenteCampistas: 0,
    pendenteEquipe: 0,
  });

  // ==================== GETTERS & ALIASES DE COMPATIBILIDADE ====================

  const estaAutenticado = computed(() => Boolean(tokenAtual.value && sessao.value));
  const paroquiaAtivaId = computed(() => sessao.value?.paroquiaId || null);
  const modalidadeLogada = computed(() => sessao.value?.modalidadeAtiva || null);

  const paroquias = computed(() => paroquiasPublicas.value || []);
  const paroquia = computed(() => paroquiaAtiva.value);

  const modalidadesParoquiaAtiva = computed(() =>
    paroquiaAtiva.value?.frentes?.length ? paroquiaAtiva.value.frentes : MODALIDADES_PADRAO,
  );
  const modalidades = modalidadesParoquiaAtiva;
  const modalidadesParoquia = modalidadesParoquiaAtiva;
  const modalidadesDaParoquia = modalidadesParoquiaAtiva;
  const frentes = modalidadesParoquiaAtiva;
  const frentesParoquia = modalidadesParoquiaAtiva;
  const frentesDaParoquia = modalidadesParoquiaAtiva;

  const modalidadeAtiva = computed(() => {
    const cod = String(modalidadeLogada.value || "").toUpperCase();
    return (
      modalidadesParoquiaAtiva.value.find((m) => String(m.codigo).toUpperCase() === cod) || {
        codigo: cod || "FAC",
        label: cod || "FAC",
        requisitoCodigo: null,
        descricao: "",
      }
    );
  });
  const modalidadeAtual = modalidadeAtiva;
  const frenteAtiva = modalidadeAtiva;
  const frenteAtual = modalidadeAtiva;
  const frenteLogada = modalidadeAtiva;
  const modalidadeSelecionada = modalidadeAtiva;

  const planoParoquiaAtiva = computed(() => {
    const cod = paroquiaAtiva.value?.plano || sessao.value?.plano || "PAROQUIA_COMPLETA";
    const base = PLANOS_SAAS.find((p) => p.codigo === cod) || {
      codigo: cod,
      nome:
        cod === "FRENTE_UNICA"
          ? "Frente Única"
          : cod === "REDE_FORANIA"
            ? "Rede / Forania"
            : "Paróquia Completa",
      limiteFrentes: cod === "FRENTE_UNICA" ? 1 : null,
    };
    const frentesUsadas = paroquiaAtiva.value?.frentes?.length || 1;
    const limiteFrentes = cod === "FRENTE_UNICA" ? 1 : null;
    const podeAdicionarNovaFrente = limiteFrentes === null || frentesUsadas < limiteFrentes;

    return {
      ...base,
      limiteFrentes,
      frentesUsadas,
      podeAdicionarNovaFrente,
    };
  });
  const planoAtivo = planoParoquiaAtiva;
  const planoAtual = planoParoquiaAtiva;
  const planoSaas = planoParoquiaAtiva;
  const planoParoquia = planoParoquiaAtiva;

  const acessoEscritaLiberado = computed(() => {
    if (!paroquiaAtiva.value) return true;
    return paroquiaAtiva.value.acessoEscritaLiberado !== false;
  });
  const isAcessoEscritaLiberado = acessoEscritaLiberado;

  const edicaoAtiva = computed(() => {
    const ed = edicoes.value.find((e) => e.id === edicaoAtivaId.value) || edicoes.value[0] || null;
    if (!ed) return null;
    return {
      ...ed,
      datasFormacoes: ed.datasFormacoes || [],
      formacoes: ed.datasFormacoes || [],
      campistas: campistasEdicaoAtiva.value || [],
      equipe: equipeEdicaoAtiva.value || [],
      equipes: equipeEdicaoAtiva.value || [],
      servos: equipeEdicaoAtiva.value || [],
      inscricoes: equipeEdicaoAtiva.value || [],
      inscricoesEquipe: equipeEdicaoAtiva.value || [],
      movimentacoes: movimentacoesEdicaoAtiva.value || [],
    };
  });

  const edicaoAtivaEncerrada = computed(
    () => edicaoAtiva.value?.status === "ENCERRADO" || edicaoAtiva.value?.status === "ENCERRADA",
  );

  const edicoesDaFrente = computed(() => edicoes.value || []);
  const edicoesFrenteAtiva = edicoesDaFrente;
  const edicoesDaFrenteAtiva = edicoesDaFrente;
  const edicoesAtivas = edicoesDaFrente;
  const edicoesAtivasDaFrente = edicoesDaFrente;
  const edicoesParoquia = edicoesDaFrente;
  const edicoesDaParoquia = edicoesDaFrente;
  const edicoesParoquiaAtiva = edicoesDaFrente;
  const edicoesDaParoquiaAtiva = edicoesDaFrente;
  const edicoesDisponiveis = edicoesDaFrente;
  const listaEdicoes = edicoesDaFrente;
  const todasEdicoes = edicoesDaFrente;

  // Catálogo das equipes configuradas na paróquia/frente
  const equipes = computed(() =>
    equipesConfiguradas.value?.length ? equipesConfiguradas.value : EQUIPES_14,
  );
  const equipesConfig = equipes;
  const equipesAtivas = equipes;
  const equipesDaFrente = equipes;
  const equipesFrenteAtiva = equipes;
  const equipesDaFrenteAtiva = equipes;
  const equipesAtivasDaFrente = equipes;
  const equipesDaParoquia = equipes;
  const equipesParoquia = equipes;
  const equipesParoquiaAtiva = equipes;
  const equipesDaParoquiaAtiva = equipes;
  const equipesAtivasDaParoquia = equipes;
  const equipesDisponiveis = equipes;
  const equipesConfiguradasAtivas = equipes;
  const equipesConfiguradasDaParoquia = equipes;
  const equipesConfiguradasDaFrente = equipes;
  const catalogoEquipes = equipes;

  // Passaporte Único da Paróquia
  const pessoas = computed(() => pessoasParoquia.value || []);
  const pessoasParoquiaAtiva = pessoas;
  const pessoasDaParoquia = pessoas;
  const bancoServos = pessoas;
  const passaportes = pessoas;

  // Campistas
  const campistasDaEdicaoAtiva = computed(() => campistasEdicaoAtiva.value || []);
  const campistas = campistasDaEdicaoAtiva;
  const campistasAtivos = campistasDaEdicaoAtiva;
  const campistasInscritos = campistasDaEdicaoAtiva;
  const campistasDaEdicao = campistasDaEdicaoAtiva;
  const campistasEdicao = campistasDaEdicaoAtiva;
  const listaCampistas = campistasDaEdicaoAtiva;
  const campistasDaParoquia = computed(() => campistasParoquia.value || []);
  const todosCampistas = campistasDaParoquia;

  // Une os dados da inscrição na edição com os dados pessoais do Passaporte Único
  const equipeEnriquecidaEdicaoAtiva = computed(() => {
    return (equipeEdicaoAtiva.value || []).map((item) => {
      const p = item.pessoa || {};
      const eqObj = equipes.value.find((e) => e.codigo === item.equipeAlocada);
      return {
        ...p,
        ...item,
        pessoa: p,
        nomeEquipe: eqObj ? eqObj.nome : item.equipeAlocada || "Sem equipe definida",
        iconeEquipe: eqObj?.icone || "mdi-account-group",
        isCoordenador: item.funcao === "COORDENADOR",
        apto: item.elegibilidade?.apto ?? true,
        motivoElegibilidade: item.elegibilidade?.motivo || "Apto",
      };
    });
  });

  const equipeDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const equipe = equipeEnriquecidaEdicaoAtiva;
  const equipeDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const equipeEdicao = equipeEnriquecidaEdicaoAtiva;
  const equipesDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const equipesEdicao = equipeEnriquecidaEdicaoAtiva;
  const equipesDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const equipesEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const inscricoes = equipeEnriquecidaEdicaoAtiva;
  const inscricoesDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEdicao = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const inscricoesDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEquipe = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEquipeDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEquipeEdicao = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEquipeEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const inscricoesEquipeDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const inscricoesServos = equipeEnriquecidaEdicaoAtiva;
  const inscricoesServosDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const inscricoesServosDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const servos = equipeEnriquecidaEdicaoAtiva;
  const servosAtivos = equipeEnriquecidaEdicaoAtiva;
  const servosInscritos = equipeEnriquecidaEdicaoAtiva;
  const servosAlocados = equipeEnriquecidaEdicaoAtiva;
  const servosDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const servosEdicao = equipeEnriquecidaEdicaoAtiva;
  const servosDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const servosEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const equipeTrabalho = equipeEnriquecidaEdicaoAtiva;
  const equipesTrabalho = equipeEnriquecidaEdicaoAtiva;
  const equipeTrabalhoDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const equipeTrabalhoDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const alocacoes = equipeEnriquecidaEdicaoAtiva;
  const alocacoesDaEdicao = equipeEnriquecidaEdicaoAtiva;
  const alocacoesDaEdicaoAtiva = equipeEnriquecidaEdicaoAtiva;
  const membrosEquipe = equipeEnriquecidaEdicaoAtiva;
  const listaEquipe = equipeEnriquecidaEdicaoAtiva;
  const listaServos = equipeEnriquecidaEdicaoAtiva;

  // Consolidado por equipe para o Dashboard e Divisão de Equipes
  const resumoEquipes = computed(() => {
    const lista = equipeEnriquecidaEdicaoAtiva.value;
    return equipes.value.map((eq) => {
      const membros = lista.filter((m) => m.equipeAlocada === eq.codigo);
      return {
        codigo: eq.codigo,
        nome: eq.nome,
        icone: eq.icone || "mdi-account-group",
        temCoordenador: membros.some((m) => m.funcao === "COORDENADOR"),
        alocados: membros.length,
        membros,
      };
    });
  });

  // Central de Alertas do Dashboard
  const alertasCriticos = computed(() => {
    if (!edicaoAtiva.value || edicaoAtivaEncerrada.value) return [];
    const alertas = [];

    equipeEnriquecidaEdicaoAtiva.value.forEach((servo) => {
      if (servo.elegibilidade && servo.elegibilidade.apto === false) {
        alertas.push({
          tipo: "error",
          titulo: `Elegibilidade: ${servo.nomeCompleto || "Servo"}`,
          detalhe: servo.elegibilidade.motivo,
        });
      }

      const presencasValores = Object.values(servo.presencas || {});
      const faltas = presencasValores.filter((st) => String(st).startsWith("FALTA")).length;
      if (faltas > 0) {
        alertas.push({
          tipo: "warning",
          titulo: `Falta em Formação: ${servo.nomeCompleto || "Servo"}`,
          detalhe: `${faltas} falta(s) registrada(s) nas reuniões de preparação.`,
        });
      }
    });

    resumoEquipes.value.forEach((eq) => {
      if (eq.alocados > 0 && !eq.temCoordenador) {
        alertas.push({
          tipo: "warning",
          titulo: `Equipe ${eq.nome} sem Coordenador`,
          detalhe: `${eq.alocados} servo(s) alocado(s) aguardando definição de coordenação.`,
        });
      }
    });

    const pendCamp = Number(resumoFinanceiroAtivo.value?.pendenteCampistas || 0);
    const pendEq = Number(resumoFinanceiroAtivo.value?.pendenteEquipe || 0);
    if (pendCamp > 0 || pendEq > 0) {
      alertas.push({
        tipo: "info",
        titulo: "Taxas Pendentes de Recebimento",
        detalhe: `Campistas: ${pendCamp.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })} • Equipe: ${pendEq.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`,
      });
    }

    return alertas;
  });

  const datasFormacoes = computed(() => edicaoAtiva.value?.datasFormacoes || []);
  const formacoes = datasFormacoes;
  const formacoesDaEdicao = datasFormacoes;
  const formacoesDaEdicaoAtiva = datasFormacoes;

  const movimentacoesDaEdicaoAtiva = computed(() => movimentacoesEdicaoAtiva.value || []);
  const movimentacoes = movimentacoesDaEdicaoAtiva;
  const movimentacoesDaEdicao = movimentacoesDaEdicaoAtiva;
  const movimentacoesEdicao = movimentacoesDaEdicaoAtiva;
  const movimentacoesFinanceiras = movimentacoesDaEdicaoAtiva;
  const movimentacoesFinanceirasDaEdicao = movimentacoesDaEdicaoAtiva;
  const movimentacoesFinanceirasDaEdicaoAtiva = movimentacoesDaEdicaoAtiva;
  const lancamentos = movimentacoesDaEdicaoAtiva;
  const lancamentosFinanceiros = movimentacoesDaEdicaoAtiva;
  const transacoes = movimentacoesDaEdicaoAtiva;
  const pagamentos = movimentacoesDaEdicaoAtiva;
  const listaMovimentacoes = movimentacoesDaEdicaoAtiva;

  const resumoFinanceiro = computed(() => resumoFinanceiroAtivo.value);

  function listarModalidadesDaParoquia(paroquiaId) {
    if (!paroquiaId || paroquiaId === "NOVA_PAROQUIA") {
      return MODALIDADES_PADRAO;
    }
    const encontrada =
      paroquiasPublicas.value.find((p) => p.id === paroquiaId) ||
      (paroquiaAtiva.value?.id === paroquiaId ? paroquiaAtiva.value : null);

    return encontrada?.frentes?.length ? encontrada.frentes : MODALIDADES_PADRAO;
  }

  function obterNomeEquipe(codigo) {
    if (!codigo) return "Sem equipe definida";
    const eq = equipes.value.find((e) => e.codigo === codigo);
    return eq ? eq.nome : codigo;
  }

  function obterIconeEquipe(codigo) {
    const eq = equipes.value.find((e) => e.codigo === codigo);
    return eq?.icone || "mdi-account-group";
  }

  // ==================== AUTENTICAÇÃO & SESSÃO ====================

  async function carregarParoquiasPublicas() {
    paroquiasPublicas.value = await authApi.listarParoquiasPublicas();
    return paroquiasPublicas.value;
  }

  async function login(credenciais) {
    const auth = await authApi.login(credenciais);
    aplicarSessao(auth);
    await carregarContextoAutenticado();
    return auth;
  }

  async function onboardingSaas(payload) {
    const auth = await authApi.onboarding(payload);
    aplicarSessao(auth);
    await carregarContextoAutenticado();
    return auth;
  }

  function aplicarSessao(auth) {
    const token = auth?.token || auth?.accessToken;
    tokenStorage.set(token);
    tokenAtual.value = token;
    sessao.value = auth;
    localStorage.setItem(SESSAO_KEY, JSON.stringify(auth));
  }

  function logout() {
    tokenStorage.clear();
    tokenAtual.value = null;
    localStorage.removeItem(SESSAO_KEY);
    sessao.value = null;
    paroquiaAtiva.value = null;
    edicoes.value = [];
    edicaoAtivaId.value = null;
    equipeEdicaoAtiva.value = [];
    campistasEdicaoAtiva.value = [];
    campistasParoquia.value = [];
    pessoasParoquia.value = [];
    movimentacoesEdicaoAtiva.value = [];
  }

  async function carregarContextoAutenticado() {
    if (!estaAutenticado.value || carregando.value) return;
    carregando.value = true;
    try {
      const [paroquiaResp, listaEdicoes, listaEquipes, listaPessoas, todosCampistas] =
        await Promise.all([
          paroquiaApi.obterMinhaParoquia().catch((err) => {
            console.warn("Aviso ao carregar dados da paróquia:", err);
            return sessao.value
              ? {
                  id: sessao.value.paroquiaId,
                  nome: sessao.value.paroquiaNome || "Minha Paróquia",
                  plano: sessao.value.plano || "PAROQUIA_COMPLETA",
                  statusAssinatura: sessao.value.statusAssinatura || "TRIAL",
                  diasRestantesTrial: sessao.value.diasRestantesTrial ?? 5,
                  acessoEscritaLiberado: true,
                  frentes: MODALIDADES_PADRAO,
                }
              : null;
          }),
          edicoesApi.listar().catch(() => []),
          configApi.listarEquipes().catch(() => []),
          pessoasApi.listarParoquia().catch(() => []),
          campistasApi.listarDaParoquia().catch(() => []),
        ]);

      paroquiaAtiva.value = normalizarParoquia(paroquiaResp, sessao.value);
      edicoes.value = (listaEdicoes || []).map(normalizarEdicao);
      equipesConfiguradas.value = listaEquipes || [];
      pessoasParoquia.value = listaPessoas || [];
      campistasParoquia.value = todosCampistas || [];

      if (!edicaoAtivaId.value || !edicoes.value.some((e) => e.id === edicaoAtivaId.value)) {
        edicaoAtivaId.value = edicoes.value[0]?.id || null;
      }

      if (edicaoAtivaId.value) {
        await carregarDadosDaEdicao(edicaoAtivaId.value);
      }
    } finally {
      carregando.value = false;
    }
  }

  async function selecionarEdicao(id) {
    edicaoAtivaId.value = id;
    if (id) {
      await carregarDadosDaEdicao(id);
    }
  }

  async function carregarDadosDaEdicao(edicaoId) {
    const [listaEquipe, listaCampistas, listaMovs, resumo] = await Promise.all([
      equipeApi.listarDaEdicao(edicaoId).catch(() => []),
      campistasApi.listarDaEdicao(edicaoId).catch(() => []),
      financeiroApi.listarMovimentacoes(edicaoId).catch(() => []),
      financeiroApi.obterResumo(edicaoId).catch(() => null),
    ]);
    equipeEdicaoAtiva.value = (listaEquipe || []).map(normalizarInscricaoEquipe);
    campistasEdicaoAtiva.value = listaCampistas || [];
    movimentacoesEdicaoAtiva.value = listaMovs || [];
    if (resumo) resumoFinanceiroAtivo.value = resumo;
  }

  // ==================== EDIÇÕES ====================

  async function criarEdicao(payload) {
    const nova = normalizarEdicao(await edicoesApi.criar(payload));
    edicoes.value.unshift(nova);
    await selecionarEdicao(nova.id);
    return nova;
  }

  async function atualizarEdicao(id, payload) {
    const atualizada = normalizarEdicao(await edicoesApi.atualizar(id, payload));
    const idx = edicoes.value.findIndex((e) => e.id === id);
    if (idx !== -1) edicoes.value[idx] = atualizada;
    if (edicaoAtivaId.value === id) {
      await carregarDadosDaEdicao(id);
    }
    return atualizada;
  }

  async function finalizarEdicao(id, opcoes = true) {
    const promover =
      typeof opcoes === "object" && opcoes !== null
        ? Boolean(opcoes.promoverCampistasParaServos)
        : Boolean(opcoes);
    const res = await edicoesApi.finalizar(id, promover);
    const idx = edicoes.value.findIndex((e) => e.id === id);
    if (idx !== -1) edicoes.value[idx] = normalizarEdicao(res.edicao);
    pessoasParoquia.value = await pessoasApi.listarParoquia();
    return res;
  }

  // ==================== EQUIPE DE TRABALHO & PASSAPORTE ====================

  async function salvarPessoaNoBancoUnico(payload) {
    const salva = await pessoasApi.salvar(payload);
    const idx = pessoasParoquia.value.findIndex((p) => p.id === salva.id);
    if (idx !== -1) {
      pessoasParoquia.value[idx] = salva;
    } else {
      pessoasParoquia.value.push(salva);
    }
    if (edicaoAtivaId.value) {
      equipeEdicaoAtiva.value = await equipeApi.listarDaEdicao(edicaoAtivaId.value);
    }
    return salva;
  }

  async function alocarServoNaEdicao(payload) {
    const edicaoId = payload.edicaoId || edicaoAtivaId.value;
    const inscricao = await equipeApi.alocarServo(edicaoId, payload);
    await carregarDadosDaEdicao(edicaoId);
    return inscricao;
  }

  async function atualizarAlocacaoServo(inscricaoId, payload) {
    const atualizada = normalizarInscricaoEquipe(
      await equipeApi.atualizarAlocacao(inscricaoId, payload),
    );
    const idx = equipeEdicaoAtiva.value.findIndex((i) => i.id === inscricaoId);
    if (idx !== -1) equipeEdicaoAtiva.value[idx] = atualizada;
    if (edicaoAtivaId.value) {
      resumoFinanceiroAtivo.value = await financeiroApi.obterResumo(edicaoAtivaId.value);
    }
    return atualizada;
  }

  async function cortarServoDaEdicao(inscricaoId) {
    await equipeApi.cortarServo(inscricaoId);
    equipeEdicaoAtiva.value = equipeEdicaoAtiva.value.filter((i) => i.id !== inscricaoId);
    if (edicaoAtivaId.value) {
      resumoFinanceiroAtivo.value = await financeiroApi.obterResumo(edicaoAtivaId.value);
    }
  }

  async function registrarPresencaFormacao(inscricaoIdOuPayload, nomeFormacao, status) {
    let id = inscricaoIdOuPayload;
    let formacao = nomeFormacao;
    let st = status;

    if (typeof inscricaoIdOuPayload === "object" && inscricaoIdOuPayload !== null) {
      id = inscricaoIdOuPayload.inscricaoId || inscricaoIdOuPayload.id;
      formacao = inscricaoIdOuPayload.nomeFormacao || inscricaoIdOuPayload.formacao;
      st = inscricaoIdOuPayload.status;
    }

    const statusParaApi = st && String(st).trim() ? String(st).trim() : "PENDENTE";
    const atualizada = normalizarInscricaoEquipe(
      await equipeApi.registrarPresenca(id, formacao, statusParaApi),
    );
    const idx = equipeEdicaoAtiva.value.findIndex((i) => i.id === id);
    if (idx !== -1) equipeEdicaoAtiva.value[idx] = atualizada;
    return atualizada;
  }

  function obterHistoricoCompletoPessoa(pessoaId) {
    const p = pessoasParoquia.value.find((item) => item.id === pessoaId);
    return (
      p?.historicoCompleto || {
        comoCampista: [],
        comoServo: [],
        legadoEquipes: [],
        totalComoCampista: 0,
        totalComoServo: 0,
        totalCoordenacoes: 0,
      }
    );
  }

  // ==================== CAMPISTAS & FINANCEIRO ====================

  async function atualizarPagamentoCampista(campistaId, valorPago) {
    const atualizado = await campistasApi.atualizarPagamento(campistaId, valorPago);
    const idx = campistasEdicaoAtiva.value.findIndex((c) => c.id === campistaId);
    if (idx !== -1) campistasEdicaoAtiva.value[idx] = atualizado;
    if (edicaoAtivaId.value) {
      resumoFinanceiroAtivo.value = await financeiroApi.obterResumo(edicaoAtivaId.value);
    }
    return atualizado;
  }

  async function adicionarMovimentacao(payload) {
    if (!edicaoAtivaId.value) return;
    await financeiroApi.adicionarMovimentacao(edicaoAtivaId.value, payload);
    await carregarDadosDaEdicao(edicaoAtivaId.value);
  }

  // ==================== CONFIGURAÇÕES, ASSINATURA SAAS & RECEBIMENTO ====================

  async function recarregarParoquia() {
    paroquiaAtiva.value = normalizarParoquia(await paroquiaApi.obterMinhaParoquia());
    if (sessao.value && paroquiaAtiva.value) {
      sessao.value.plano = paroquiaAtiva.value.plano;
      sessao.value.limiteFrentes = paroquiaAtiva.value.limiteFrentes;
      sessao.value.statusAssinatura = paroquiaAtiva.value.statusAssinatura;
      sessao.value.diasRestantesTrial = paroquiaAtiva.value.diasRestantesTrial;
      localStorage.setItem(SESSAO_KEY, JSON.stringify(sessao.value));
    }
    return paroquiaAtiva.value;
  }

  async function iniciarCheckoutSaas(payload) {
    const res = await paroquiaApi.iniciarCheckoutSaas(payload);
    await recarregarParoquia();
    return res;
  }

  async function salvarEquipeConfig(payload) {
    await configApi.salvarEquipe(payload);
    equipesConfiguradas.value = await configApi.listarEquipes();
  }

  async function removerEquipeConfig(codigo) {
    await configApi.removerEquipe(codigo);
    equipesConfiguradas.value = await configApi.listarEquipes();
  }

  async function restaurarEquipesPadrao() {
    equipesConfiguradas.value = await configApi.restaurarEquipesPadrao();
  }

  async function salvarModalidadeParoquia(payload) {
    if (!planoParoquiaAtiva.value.podeAdicionarNovaFrente) {
      return { erroLimitePlano: true };
    }
    try {
      await configApi.salvarModalidade(payload);
      await recarregarParoquia();
      return { ok: true };
    } catch (err) {
      if (err.message?.includes("FRENTE_UNICA") || err.message?.includes("plano")) {
        return { erroLimitePlano: true };
      }
      throw err;
    }
  }

  async function fazerUpgradePlano(novoPlano = "PAROQUIA_COMPLETA") {
    paroquiaAtiva.value = normalizarParoquia(await paroquiaApi.upgradePlano(novoPlano));
    if (sessao.value) {
      sessao.value.plano = paroquiaAtiva.value.plano;
      sessao.value.limiteFrentes = paroquiaAtiva.value.limiteFrentes;
      localStorage.setItem(SESSAO_KEY, JSON.stringify(sessao.value));
    }
  }

  async function atualizarConfigRecebimento(payload) {
    await paroquiaApi.atualizarRecebimento(payload);
    await recarregarParoquia();
  }

  return {
    carregando,
    sessao,
    estaAutenticado,
    paroquiaAtivaId,
    modalidadeLogada,
    modalidadeAtiva,
    modalidadeAtual,
    frenteAtiva,
    frenteAtual,
    frenteLogada,
    modalidadeSelecionada,
    planoParoquiaAtiva,
    planoAtivo,
    planoAtual,
    planoSaas,
    planoParoquia,
    acessoEscritaLiberado,
    isAcessoEscritaLiberado,
    paroquias,
    paroquiasPublicas,
    paroquia,
    paroquiaAtiva,
    edicoes,
    edicaoAtivaId,
    edicaoAtiva,
    edicaoAtivaEncerrada,
    edicoesDaFrente,
    edicoesFrenteAtiva,
    edicoesDaFrenteAtiva,
    edicoesAtivas,
    edicoesAtivasDaFrente,
    edicoesParoquia,
    edicoesDaParoquia,
    edicoesParoquiaAtiva,
    edicoesDaParoquiaAtiva,
    edicoesDisponiveis,
    listaEdicoes,
    todasEdicoes,
    modalidades,
    modalidadesParoquia,
    modalidadesDaParoquia,
    modalidadesParoquiaAtiva,
    frentes,
    frentesParoquia,
    frentesDaParoquia,
    equipes,
    equipesConfig,
    equipesAtivas,
    equipesDaFrente,
    equipesFrenteAtiva,
    equipesDaFrenteAtiva,
    equipesAtivasDaFrente,
    equipesDaParoquia,
    equipesParoquia,
    equipesParoquiaAtiva,
    equipesDaParoquiaAtiva,
    equipesAtivasDaParoquia,
    equipesDisponiveis,
    equipesConfiguradas,
    equipesConfiguradasAtivas,
    equipesConfiguradasDaParoquia,
    equipesConfiguradasDaFrente,
    catalogoEquipes,
    pessoas,
    pessoasParoquia,
    pessoasParoquiaAtiva,
    pessoasDaParoquia,
    bancoServos,
    passaportes,
    campistas,
    campistasAtivos,
    campistasInscritos,
    campistasDaEdicao,
    campistasEdicao,
    campistasDaEdicaoAtiva,
    campistasEdicaoAtiva,
    listaCampistas,
    campistasParoquia,
    campistasDaParoquia,
    todosCampistas,
    equipeEnriquecidaEdicaoAtiva,
    equipe,
    equipeDaEdicao,
    equipeEdicao,
    equipeDaEdicaoAtiva,
    equipeEdicaoAtiva,
    equipesDaEdicao,
    equipesEdicao,
    equipesDaEdicaoAtiva,
    equipesEdicaoAtiva,
    inscricoes,
    inscricoesDaEdicao,
    inscricoesEdicao,
    inscricoesEdicaoAtiva,
    inscricoesDaEdicaoAtiva,
    inscricoesEquipe,
    inscricoesEquipeDaEdicao,
    inscricoesEquipeEdicao,
    inscricoesEquipeEdicaoAtiva,
    inscricoesEquipeDaEdicaoAtiva,
    inscricoesServos,
    inscricoesServosDaEdicao,
    inscricoesServosDaEdicaoAtiva,
    servos,
    servosAtivos,
    servosInscritos,
    servosAlocados,
    servosDaEdicao,
    servosEdicao,
    servosDaEdicaoAtiva,
    servosEdicaoAtiva,
    equipeTrabalho,
    equipesTrabalho,
    equipeTrabalhoDaEdicao,
    equipeTrabalhoDaEdicaoAtiva,
    alocacoes,
    alocacoesDaEdicao,
    alocacoesDaEdicaoAtiva,
    membrosEquipe,
    listaEquipe,
    listaServos,
    resumoEquipes,
    alertasCriticos,
    datasFormacoes,
    formacoes,
    formacoesDaEdicao,
    formacoesDaEdicaoAtiva,
    movimentacoes,
    movimentacoesDaEdicao,
    movimentacoesEdicao,
    movimentacoesDaEdicaoAtiva,
    movimentacoesEdicaoAtiva,
    movimentacoesFinanceiras,
    movimentacoesFinanceirasDaEdicao,
    movimentacoesFinanceirasDaEdicaoAtiva,
    lancamentos,
    lancamentosFinanceiros,
    transacoes,
    pagamentos,
    listaMovimentacoes,
    resumoFinanceiro,
    resumoFinanceiroAtivo,
    listarModalidadesDaParoquia,
    obterNomeEquipe,
    nomeEquipe: obterNomeEquipe,
    obterIconeEquipe,
    iconeEquipe: obterIconeEquipe,
    carregarParoquiasPublicas,
    login,
    onboardingSaas,
    logout,
    carregarContextoAutenticado,
    selecionarEdicao,
    carregarDadosDaEdicao,
    criarEdicao,
    atualizarEdicao,
    atualizarConfiguracoesEdicao: atualizarEdicao,
    finalizarEdicao,
    salvarPessoaNoBancoUnico,
    salvarPessoa: salvarPessoaNoBancoUnico,
    alocarServoNaEdicao,
    atualizarAlocacaoServo,
    cortarServoDaEdicao,
    cortarServo: cortarServoDaEdicao,
    removerServoDaEdicao: cortarServoDaEdicao,
    registrarPresencaFormacao,
    registrarPresenca: registrarPresencaFormacao,
    atualizarPresenca: registrarPresencaFormacao,
    obterHistoricoCompletoPessoa,
    atualizarPagamentoCampista,
    adicionarMovimentacao,
    recarregarParoquia,
    iniciarCheckoutSaas,
    salvarEquipeConfig,
    removerEquipeConfig,
    restaurarEquipesPadrao,
    salvarModalidadeParoquia,
    fazerUpgradePlano,
    fazerUpgradePlanoParoquia: fazerUpgradePlano,
    atualizarConfigRecebimento,
    salvarPessoaNoBancoUnico,
    salvarPessoa: salvarPessoaNoBancoUnico,
    alocarServoNaEdicao,
    atualizarAlocacaoServo,
    atualizarAlocacaoEquipe: atualizarAlocacaoServo,
    remanejarServo: atualizarAlocacaoServo,
    cortarServoDaEdicao,
    cortarServo: cortarServoDaEdicao,
    removerServoDaEdicao: cortarServoDaEdicao,
  };
});
