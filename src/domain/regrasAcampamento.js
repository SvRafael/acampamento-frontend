export const EQUIPES_14 = [
  { codigo: "ANJOS", nome: "Anjos", icone: "mdi-account-heart" },
  { codigo: "BARRACAS", nome: "Barracas", icone: "mdi-tent" },
  { codigo: "COMUNICACAO", nome: "Comunicação", icone: "mdi-camera" },
  { codigo: "COZINHA", nome: "Cozinha", icone: "mdi-silverware-fork-knife" },
  { codigo: "EVANGELIZACAO", nome: "Evangelização", icone: "mdi-book-cross" },
  { codigo: "EXTERNA", nome: "Externa", icone: "mdi-car-multiple" },
  { codigo: "GARCONS", nome: "Garçons", icone: "mdi-room-service" },
  { codigo: "LIMPEZA", nome: "Limpeza", icone: "mdi-broom" },
  { codigo: "LOGISTICA", nome: "Logística", icone: "mdi-truck-delivery" },
  { codigo: "MANUTENCAO", nome: "Manutenção", icone: "mdi-tools" },
  { codigo: "MUSICA", nome: "Música", icone: "mdi-music" },
  { codigo: "PAI_E_MAE", nome: "Pai e Mãe", icone: "mdi-human-male-female-child" },
  { codigo: "RECREACAO", nome: "Recreação", icone: "mdi-controller" },
  { codigo: "SECRETARIA", nome: "Secretaria", icone: "mdi-file-document-edit" },
];

export const EQUIPES_PADRAO = EQUIPES_14;

export const ICONES_EQUIPES_DISPONIVEIS = [
  { title: "Coração / Anjos", value: "mdi-account-heart" },
  { title: "Barraca / Acampamento", value: "mdi-tent" },
  { title: "Câmera / Comunicação", value: "mdi-camera" },
  { title: "Talheres / Cozinha", value: "mdi-silverware-fork-knife" },
  { title: "Bíblia / Evangelização", value: "mdi-book-cross" },
  { title: "Carros / Externa", value: "mdi-car-multiple" },
  { title: "Serviço / Garçons", value: "mdi-room-service" },
  { title: "Vassoura / Limpeza", value: "mdi-broom" },
  { title: "Caminhão / Logística", value: "mdi-truck-delivery" },
  { title: "Ferramentas / Manutenção", value: "mdi-tools" },
  { title: "Nota Musical / Música", value: "mdi-music" },
  { title: "Família / Pai e Mãe", value: "mdi-human-male-female-child" },
  { title: "Controle / Recreação", value: "mdi-controller" },
  { title: "Documento / Secretaria", value: "mdi-file-document-edit" },
  { title: "Escudo / Ordem", value: "mdi-shield-cross" },
  { title: "Maleta Médica / Saúde", value: "mdi-medical-bag" },
  { title: "Igreja / Liturgia", value: "mdi-church" },
  { title: "Fogo / Espírito Santo", value: "mdi-fire" },
  { title: "Estrela / Acolhida", value: "mdi-star" },
  { title: "Bandeira / Coordenação", value: "mdi-flag" },
  { title: "Mãos / Intercessão", value: "mdi-hand-heart" },
  { title: "Grupo / Equipe Geral", value: "mdi-account-group" },
];

export const CATEGORIAS_FINANCEIRAS = [
  "Alimentação / Cozinha",
  "Estrutura / Barracas",
  "Som / Música",
  "Materiais / Papelaria",
  "Camisetas / Brindes",
  "Transporte / Combustível",
  "Saúde / Farmácia",
  "Doações / Patrocínios",
  "Promoções / Rifas / Eventos",
  "Taxas / Inscrições",
  "Outros",
];

CATEGORIAS_FINANCEIRAS.ENTRADA = [
  "Doações / Patrocínios",
  "Promoções / Rifas / Eventos",
  "Taxas / Inscrições",
  "Venda de Camisetas / Cantina",
  "Outros",
];

CATEGORIAS_FINANCEIRAS.SAIDA = [
  "Alimentação / Cozinha",
  "Estrutura / Barracas",
  "Som / Música",
  "Materiais / Papelaria",
  "Camisetas / Brindes",
  "Transporte / Combustível",
  "Saúde / Farmácia",
  "Outros",
];

export const FORMAS_PAGAMENTO = [
  "Pix",
  "Dinheiro",
  "Cartão de Crédito",
  "Cartão de Débito",
  "Transferência Bancária",
  "Boleto",
];

export const STATUS_PRESENCA = [
  { value: "PRESENTE", title: "Presente", color: "success" },
  { value: "FALTA_JUSTIFICADA", title: "Falta Justificada", color: "warning" },
  { value: "FALTA_INJUSTIFICADA", title: "Falta Injustificada", color: "error" },
  { value: "PENDENTE", title: "Pendente", color: "grey" },
];

export const PLANOS_SAAS = [
  { codigo: "FRENTE_UNICA", nome: "Frente Única", limiteFrentes: 1 },
  { codigo: "PAROQUIA_COMPLETA", nome: "Paróquia Completa", limiteFrentes: null },
  { codigo: "REDE_FORANIA", nome: "Rede / Forania", limiteFrentes: null },
];

export const MODALIDADES_PADRAO = [
  {
    codigo: "MIRIM",
    label: "Acampamento Mirim",
    requisitoCodigo: null,
    descricao: "Pode servir somente no Mirim",
  },
  {
    codigo: "FAC",
    label: "FAC (Formação de Adolescentes Cristãos)",
    requisitoCodigo: "FAC",
    descricao: "Pode servir no FAC e no Mirim",
  },
  {
    codigo: "JOAM",
    label: "JOAM (Jovens Adolescentes em Missão)",
    requisitoCodigo: "JOAM",
    descricao: "Pode servir no JOAM, FAC e Mirim",
  },
  {
    codigo: "JUVENIL",
    label: "Acampamento Juvenil",
    requisitoCodigo: "JUVENIL",
    descricao: "Pode servir no Sênior, Juvenil, JOAM, FAC e Mirim",
  },
  {
    codigo: "SENIOR",
    label: "Acampamento Sênior",
    requisitoCodigo: "JUVENIL",
    descricao: "Pode servir no Sênior, Juvenil, JOAM, FAC e Mirim",
  },
  {
    codigo: "ACAMPA_CASAIS",
    label: "Acampamento de Casais",
    requisitoCodigo: null,
    descricao: "Sem regra padrão definida (configurável)",
  },
  {
    codigo: "ACAMPA_2",
    label: "Acampa 2",
    requisitoCodigo: null,
    descricao: "Sem regra padrão definida (configurável)",
  },
];

export const LISTA_MODALIDADES = MODALIDADES_PADRAO;

export const TAMANHOS_CAMISETA = ["PP", "P", "M", "G", "GG", "XG", "XXG"];

export const SACRAMENTOS = ["Batismo", "1ª Eucaristia", "Crisma", "Matrimônio"];

export const CURSOS_SANTO_ANDRE = [
  "Nova Vida",
  "Emaús",
  "João",
  "Jesus nos Quatro Evangelhos",
  "História da Salvação",
  "Paulo",
  "Apocalipse",
  "Liderança",
];

const RANK_PADRAO = {
  MIRIM: 1,
  FAC: 2,
  JOAM: 3,
  JUVENIL: 4,
  SENIOR: 4,
};

export function normalizarModalidadesConcluidas(entrada, concluiuCasaisLegado = false) {
  const lista = Array.isArray(entrada) ? [...entrada] : entrada ? [entrada] : [];

  if (concluiuCasaisLegado && !lista.some((c) => String(c).toUpperCase() === "ACAMPA_CASAIS")) {
    lista.push("ACAMPA_CASAIS");
  }

  return [...new Set(lista.map((c) => String(c).trim().toUpperCase()).filter(Boolean))];
}

export function validarElegibilidade(
  modalidadesConcluidasOuLegado,
  modalidadeAlvoEdicao,
  listaModalidadesParoquia = MODALIDADES_PADRAO,
  concluiuCasaisLegado = false,
) {
  if (!modalidadeAlvoEdicao) return { apto: true, motivo: "Apto" };

  // Compatibilidade caso a 3ª posição receba o booleano legado
  const listaFrentes = Array.isArray(listaModalidadesParoquia)
    ? listaModalidadesParoquia
    : MODALIDADES_PADRAO;
  const flagCasais =
    typeof listaModalidadesParoquia === "boolean" ? listaModalidadesParoquia : concluiuCasaisLegado;

  const concluidas = normalizarModalidadesConcluidas(modalidadesConcluidasOuLegado, flagCasais);

  const mapa = new Map();
  listaFrentes.forEach((m) => {
    mapa.set(String(m.codigo).toUpperCase(), m);
  });

  const alvoUpper = String(modalidadeAlvoEdicao).toUpperCase();
  const alvo = mapa.get(alvoUpper);

  if (!alvo || !alvo.requisitoCodigo) {
    return { apto: true, motivo: "Apto" };
  }

  const reqUpper = String(alvo.requisitoCodigo).toUpperCase();
  const nomeReq = mapa.get(reqUpper)?.label || reqUpper;

  if (concluidas.length === 0) {
    return { apto: false, motivo: `Exige ter concluído ${nomeReq}.` };
  }

  // 1. Correspondência direta (ex.: ACAMPA_CASAIS, SENIOR, ou frente personalizada)
  if (concluidas.includes(reqUpper)) {
    return { apto: true, motivo: "Apto" };
  }

  // 2. Hierarquia padrão (quem concluiu JUVENIL/SENIOR pode servir no JOAM, FAC, MIRIM, etc.)
  if (reqUpper !== "SENIOR" && RANK_PADRAO[reqUpper] !== undefined) {
    const atendePorHierarquia = concluidas.some(
      (cod) => RANK_PADRAO[cod] !== undefined && RANK_PADRAO[cod] >= RANK_PADRAO[reqUpper],
    );
    if (atendePorHierarquia) {
      return { apto: true, motivo: "Apto" };
    }
  }

  return {
    apto: false,
    motivo: `Exige ter concluído ${nomeReq} (concluídos: ${concluidas.join(", ")}).`,
  };
}

// ==================== CAMISETAS DA EQUIPE (TEMA & SERVIR) ====================

export const OPCOES_CAMISETA = [
  { label: "Não quero comprar", value: "NAO_COMPRAR" },
  ...TAMANHOS_CAMISETA.map((tam) => ({ label: tam, value: tam })),
];

export function comprouCamiseta(tamanho) {
  return Boolean(tamanho && tamanho !== "NAO_COMPRAR");
}

export function formatarTamanhoCamiseta(codigo) {
  if (!codigo || codigo === "NAO_COMPRAR") return "Não adquirida";
  const encontrada = OPCOES_CAMISETA.find((o) => o.value === codigo);
  return encontrada ? encontrada.label : codigo;
}

export function calcularTotalInscricaoEquipe(edicao, tamanhoTema, tamanhoServir) {
  const taxaBase = Number(edicao?.valorEquipe ?? edicao?.valorInscricaoEquipe ?? 0);
  const precoTema = comprouCamiseta(tamanhoTema) ? Number(edicao?.valorCamisetaTema ?? 0) : 0;
  const precoServir = comprouCamiseta(tamanhoServir) ? Number(edicao?.valorCamisetaServir ?? 0) : 0;

  return {
    taxaBase,
    precoTema,
    precoServir,
    total: taxaBase + precoTema + precoServir,
  };
}
