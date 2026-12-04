export const MODALIDADES = {
  NENHUM: { codigo: 'NENHUM', label: 'Nenhum', nivel: 0 },
  MIRIM: { codigo: 'MIRIM', label: 'Mirim', nivel: 1 },
  FAC: { codigo: 'FAC', label: 'FAC', nivel: 2 },
  JOAM: { codigo: 'JOAM', label: 'JOAM', nivel: 3 },
  JUVENIL: { codigo: 'JUVENIL', label: 'Juvenil', nivel: 4 },
  SENIOR: { codigo: 'SENIOR', label: 'Sênior', nivel: 4 },
  ACAMPA_CASAIS: { codigo: 'ACAMPA_CASAIS', label: 'Acampa de Casais', nivel: 4 },
  ACAMPA_2: { codigo: 'ACAMPA_2', label: 'Acampa 2', nivel: 3 },
}

export const LISTA_MODALIDADES = Object.values(MODALIDADES).filter((m) => m.codigo !== 'NENHUM')

/**
 * Escada cumulativa de elegibilidade:
 * - Quem fez MIRIM -> serve no MIRIM
 * - Quem fez FAC -> serve no MIRIM e FAC
 * - Quem fez JOAM -> serve no MIRIM, FAC e JOAM
 * - Quem fez JUVENIL ou SENIOR -> serve em todas as modalidades (Casais exige ter feito Casais)
 */
export function validarElegibilidade(acampamentoMaisAlto, modalidadeEdicaoAlvo, concluiuCasais = false) {
  const servoMod = MODALIDADES[acampamentoMaisAlto] || MODALIDADES.NENHUM
  const alvoMod = MODALIDADES[modalidadeEdicaoAlvo]

  if (!alvoMod || servoMod.nivel === 0) {
    return {
      apto: false,
      motivo: 'Servo não possui acampamento prévio registrado.',
    }
  }

  if (alvoMod.codigo === 'ACAMPA_CASAIS' && !concluiuCasais) {
    return {
      apto: false,
      motivo: 'Para servir no Acampa de Casais é necessário ter concluído o Acampa de Casais.',
    }
  }

  if (servoMod.nivel < alvoMod.nivel) {
    return {
      apto: false,
      motivo: `Fez apenas ${servoMod.label} (Nível ${servoMod.nivel}). Exige ${alvoMod.label} ou superior.`,
    }
  }

  return { apto: true, motivo: 'Apto para servir nesta edição.' }
}

export const EQUIPES_14 = [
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

export const TAMANHOS_CAMISETA = ['14', '16', 'PP', 'P', 'M', 'G', 'GG', 'EGG', 'XG']

export const CURSOS_SANTO_ANDRE = [
  'Nova Vida',
  'Emaús',
  '7 Jovens do Evangelho',
  'Jesus nos 4 Evangelhos',
  'Moisés',
  'João',
  'Enchei-vos / Seminário de Vida',
]

export const CATEGORIAS_FINANCEIRAS = [
  'Taxa Campista',
  'Taxa Equipe',
  'Doação / Patrocínio',
  'Cantina / Vendas',
  'Alimentação / Cozinha',
  'Manutenção / Estrutura',
  'Papelaria / Crachás',
  'Saúde / Farmácia',
  'Transporte / Logística',
  'Liturgia / Evangelização',
  'Outros',
]

export const FORMAS_PAGAMENTO = [
  'Pix',
  'Cartão de Crédito',
  'Cartão de Débito',
  'Dinheiro',
  'Transferência',
]