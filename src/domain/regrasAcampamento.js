export const MODALIDADES_PADRAO = [
  { codigo: 'MIRIM', label: 'Acampamento Mirim', requisitoCodigo: null, descricao: 'Entrada livre (crianças/pré-adolescentes)' },
  { codigo: 'FAC', label: 'FAC (Formação de Adolescentes Cristãos)', requisitoCodigo: null, descricao: 'Entrada livre para adolescentes' },
  { codigo: 'JOAM', label: 'JOAM (Jovens Adolescentes em Missão)', requisitoCodigo: 'FAC', descricao: 'Exige ter concluído FAC' },
  { codigo: 'JUVENIL', label: 'Acampamento Juvenil', requisitoCodigo: 'JOAM', descricao: 'Exige ter concluído JOAM' },
  { codigo: 'SENIOR', label: 'Acampamento Sênior', requisitoCodigo: 'JUVENIL', descricao: 'Exige ter concluído Juvenil' },
  { codigo: 'ACAMPA_2', label: 'Acampamento 2 (Aprofundamento)', requisitoCodigo: 'SENIOR', descricao: 'Exige ter concluído Sênior' },
  { codigo: 'ACAMPA_CASAIS', label: 'Acampamento de Casais', requisitoCodigo: 'ACAMPA_CASAIS', descricao: 'Exige ter concluído o próprio Acampamento de Casais' },
]

export const LISTA_MODALIDADES = MODALIDADES_PADRAO

export const EQUIPES_PADRAO_14 = [
  { codigo: 'ANJOS', nome: 'Anjos', icone: 'mdi-account-heart' },
  { codigo: 'PAI_E_MAE', nome: 'Pai e Mãe', icone: 'mdi-human-male-female-child' },
  { codigo: 'BEM_ESTAR', nome: 'Bem Estar', icone: 'mdi-hand-heart' },
  { codigo: 'MANUTENCAO', nome: 'Manutenção', icone: 'mdi-tools' },
  { codigo: 'LOGISTICA', nome: 'Logística', icone: 'mdi-truck-delivery' },
  { codigo: 'RECREACAO', nome: 'Recreação', icone: 'mdi-soccer' },
  { codigo: 'SECRETARIA', nome: 'Secretaria', icone: 'mdi-clipboard-text' },
  { codigo: 'EVANGELIZACAO', nome: 'Evangelização', icone: 'mdi-cross' },
  { codigo: 'CANTINA', nome: 'Cantina', icone: 'mdi-food' },
  { codigo: 'COZINHA', nome: 'Cozinha', icone: 'mdi-silverware-fork-knife' },
  { codigo: 'SAUDE', nome: 'Saúde', icone: 'mdi-medical-bag' },
  { codigo: 'COMUNICACAO', nome: 'Comunicação', icone: 'mdi-camera' },
  { codigo: 'INTERCESSAO', nome: 'Intercessão', icone: 'mdi-hands-pray' },
  { codigo: 'MUSICA', nome: 'Música', icone: 'mdi-guitar-acoustic' },
]

export const EQUIPES_14 = EQUIPES_PADRAO_14

export const ICONES_EQUIPES_DISPONIVEIS = [
  { title: 'Coração / Anjos', value: 'mdi-account-heart' },
  { title: 'Família / Casais', value: 'mdi-human-male-female-child' },
  { title: 'Acolhida / Bem Estar', value: 'mdi-hand-heart' },
  { title: 'Ferramentas / Manutenção', value: 'mdi-tools' },
  { title: 'Transporte / Logística', value: 'mdi-truck-delivery' },
  { title: 'Esportes / Recreação', value: 'mdi-soccer' },
  { title: 'Prancheta / Secretaria', value: 'mdi-clipboard-text' },
  { title: 'Cruz / Evangelização', value: 'mdi-cross' },
  { title: 'Lanche / Cantina', value: 'mdi-food' },
  { title: 'Talheres / Cozinha', value: 'mdi-silverware-fork-knife' },
  { title: 'Maleta / Saúde', value: 'mdi-medical-bag' },
  { title: 'Câmera / Comunicação', value: 'mdi-camera' },
  { title: 'Oração / Intercessão', value: 'mdi-hands-pray' },
  { title: 'Violão / Música', value: 'mdi-guitar-acoustic' },
  { title: 'Estrela / Liturgia', value: 'mdi-star-four-points' },
  { title: 'Escudo / Segurança', value: 'mdi-shield-check' },
]

export const TAMANHOS_CAMISETA = ['PP', 'P', 'M', 'G', 'GG', 'XG', 'EXG']

export const CURSOS_SANTO_ANDRE = [
  'Nova Vida',
  'Emaús',
  'João',
  'Jesus nos 4 Evangelhos',
  'História da Salvação',
  'Moisés',
  '7 Jovens do Evangelho',
  'Dinâmica da Comunidade',
  'Paulo',
  'Apocalipse',
]

export const CATEGORIAS_FINANCEIRAS = [
  'Taxa de Inscrição (Campista)',
  'Taxa de Inscrição (Equipe)',
  'Doação / Patrocínio',
  'Cantina / Vendas',
  'Alimentação / Cozinha',
  'Manutenção / Estrutura',
  'Papelaria / Crachás / Camisetas',
  'Farmácia / Saúde',
  'Transporte / Combustível',
  'Liturgia / Evangelização',
  'Outros',
]

export const FORMAS_PAGAMENTO = [
  'Pix',
  'Dinheiro',
  'Cartão de Crédito',
  'Cartão de Débito',
  'Transferência Bancária',
]

/**
 * Valida elegibilidade percorrendo a cadeia de pré-requisitos configurada na paróquia.
 * Ex: Se Juvenil exige JOAM e JOAM exige FAC, quem fez Juvenil atende automaticamente FAC e JOAM.
 */
export function validarElegibilidade(
  modalidadeConcluidaServo,
  modalidadeAlvo,
  concluiuCasais = false,
  listaModalidadesParoquia = MODALIDADES_PADRAO
) {
  if (!modalidadeAlvo) return { apto: true, motivo: 'Elegível' }

  const mapa = Object.fromEntries(listaModalidadesParoquia.map((m) => [m.codigo, m]))
  const alvoObj = mapa[modalidadeAlvo]

  if (modalidadeAlvo === 'ACAMPA_CASAIS') {
    if (concluiuCasais || modalidadeConcluidaServo === 'ACAMPA_CASAIS') {
      return { apto: true, motivo: 'Elegível (concluiu Acampa de Casais)' }
    }
    return {
      apto: false,
      motivo: 'Bloqueado: apenas quem já concluiu o Acampamento de Casais pode servir nesta frente.',
    }
  }

  // Sem pré-requisito definido = entrada livre
  if (!alvoObj || !alvoObj.requisitoCodigo) {
    return { apto: true, motivo: 'Elegível (entrada livre, sem pré-requisito)' }
  }

  const requisitoExigido = alvoObj.requisitoCodigo

  // Percorre a cadeia de pré-requisitos a partir da modalidade que o servo concluiu
  let cursor = modalidadeConcluidaServo
  const visitados = new Set()

  while (cursor && !visitados.has(cursor)) {
    if (cursor === requisitoExigido) {
      return { apto: true, motivo: 'Elegível conforme pré-requisito concluído' }
    }
    visitados.add(cursor)
    cursor = mapa[cursor]?.requisitoCodigo || null
  }

  const nomeServo = mapa[modalidadeConcluidaServo]?.label || modalidadeConcluidaServo || 'Nenhum'
  const nomeExigido = mapa[requisitoExigido]?.label || requisitoExigido

  return {
    apto: false,
    motivo: `Bloqueado: servo concluiu "${nomeServo}", mas esta frente exige "${nomeExigido}".`,
  }
}