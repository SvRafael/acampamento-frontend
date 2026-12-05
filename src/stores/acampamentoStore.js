import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import {
  EQUIPES_PADRAO_14,
  MODALIDADES_PADRAO,
  validarElegibilidade,
} from '@/domain/regrasAcampamento'
import { useAuthStore } from '@/stores/authStore'

const STORAGE_KEY = 'acampamento_saas_v8'

const dadosIniciais = {
    paroquias: [
        {
            id: 'par-rosario-pompeia',
            nome: 'Paróquia Nossa Senhora do Rosário',
            cidade: 'Pompeia/SP',
            diocese: 'Diocese de Marília',
            plano: 'PAROQUIA_COMPLETA',
            limiteFrentes: null,
            configRecebimento: {
                gateway: 'ASAAS',
                chavePix: 'secretaria@paroquiarosario.org.br',
                apiToken: 'asaas_prod_************************',
                repassarTaxaCartao: true,
                maxParcelasCartao: 6,
            },
        },
        {
            id: 'par-saobento-marilia',
            nome: 'Paróquia São Bento',
            cidade: 'Marília/SP',
            diocese: 'Diocese de Marília',
            plano: 'FRENTE_UNICA',
            limiteFrentes: 1,
            configRecebimento: {
                gateway: 'MERCADO_PAGO',
                chavePix: '',
                apiToken: '',
                repassarTaxaCartao: true,
                maxParcelasCartao: 4,
            },
        },
   ],
  modalidadesParoquia: [
    ...MODALIDADES_PADRAO.map((m) => ({ ...m, paroquiaId: 'par-rosario-pompeia' })),
    // São Bento começa apenas com FAC (1/1 no plano Frente Única) para testar o upgrade
    {
      codigo: 'FAC',
      label: 'FAC (Formação de Adolescentes Cristãos)',
      requisitoCodigo: null,
      descricao: 'Entrada livre para adolescentes',
      paroquiaId: 'par-saobento-marilia',
    },
  ],
  equipesConfig: [
    ...EQUIPES_PADRAO_14.map((e, idx) => ({
      ...e,
      ordem: idx + 1,
      paroquiaId: 'par-rosario-pompeia',
      modalidade: 'FAC',
    })),
    ...EQUIPES_PADRAO_14.map((e, idx) => ({
      ...e,
      ordem: idx + 1,
      paroquiaId: 'par-rosario-pompeia',
      modalidade: 'JOAM',
    })),
    ...EQUIPES_PADRAO_14.map((e, idx) => ({
      ...e,
      ordem: idx + 1,
      paroquiaId: 'par-saobento-marilia',
      modalidade: 'FAC',
    })),
  ],
  edicoes: [
    {
      id: 'ed-fac-12',
      paroquiaId: 'par-rosario-pompeia',
      nome: '12º Acampamento FAC',
      modalidade: 'FAC',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2026-10-15',
      dataFim: '2026-10-18',
      taxaCampista: 250.0,
      taxaEquipe: 150.0,
      limiteFaltas: 2,
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      datasFormacoes: [
        '1ª Formação',
        '2ª Formação (25/Jul)',
        'Igreja Viva (01/Ago)',
        '3ª Formação (05/Set)',
        'Vivência (26-27/Set)',
        'Missa Envio (14/Out)',
      ],
    },
    {
      id: 'ed-fac-11',
      paroquiaId: 'par-rosario-pompeia',
      nome: '11º Acampamento FAC',
      modalidade: 'FAC',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2025-10-23',
      dataFim: '2025-10-26',
      taxaCampista: 250.0,
      taxaEquipe: 140.0,
      limiteFaltas: 2,
      status: 'ENCERRADO',
      encerradoEm: '2025-10-27T18:00:00',
      datasFormacoes: ['1ª Formação', '2ª Formação', '3ª Formação', 'Vivência'],
    },
    {
      id: 'ed-joam-08',
      paroquiaId: 'par-rosario-pompeia',
      nome: '8º Acampamento JOAM',
      modalidade: 'JOAM',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2026-11-19',
      dataFim: '2026-11-22',
      taxaCampista: 280.0,
      taxaEquipe: 160.0,
      limiteFaltas: 2,
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      datasFormacoes: ['1ª Formação', '2ª Formação', '3ª Formação', 'Vivência'],
    },
    {
      id: 'ed-fac-sb-04',
      paroquiaId: 'par-saobento-marilia',
      nome: '4º Acampamento FAC - São Bento',
      modalidade: 'FAC',
      localEvento: 'Chácara São José - Marília/SP',
      dataInicio: '2026-09-24',
      dataFim: '2026-09-27',
      taxaCampista: 260.0,
      taxaEquipe: 150.0,
      limiteFaltas: 2,
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      datasFormacoes: ['1ª Formação', '2ª Formação', 'Vivência'],
    },
  ],
  pessoas: [
    {
      id: 'srv-001',
      paroquiasVinculadas: ['par-rosario-pompeia', 'par-saobento-marilia'],
      nomeCompleto: 'Lucas Henrique Almeida',
      cpf: '389.412.788-10',
      sexo: 'M',
      dataNascimento: '1998-05-14',
      whatsapp: '(14) 99712-3401',
      instagram: '@lucasalmeida',
      profissao: 'Engenheiro Civil',
      tipoSanguineo: 'O+',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida', 'Emaús'],
      modalidadeNivelMaximo: 'JUVENIL',
      concluiuCasais: false,
      historicoEquipes: ['2x Manutenção (anteriores)', '1x Anjos (anterior)'],
      talentos: 'Violão, Elétrica, Som',
      tokenAtualizacao: 'tok-lucas-001',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-002',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Mariana Costa Ferreira',
      cpf: '412.890.128-45',
      sexo: 'F',
      dataNascimento: '2001-08-22',
      whatsapp: '(14) 99823-1190',
      instagram: '@maricosta',
      profissao: 'Enfermeira',
      tipoSanguineo: 'A+',
      alergias: 'Dipirona',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida', '7 Jovens do Evangelho'],
      modalidadeNivelMaximo: 'JOAM',
      concluiuCasais: false,
      historicoEquipes: ['2x Anjos (anteriores)', '1x Saúde (anterior)'],
      talentos: 'Canto, Primeiros Socorros',
      tokenAtualizacao: 'tok-mariana-002',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-003',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Pedro Augusto Lima',
      cpf: '512.334.678-09',
      sexo: 'M',
      dataNascimento: '2010-11-03',
      whatsapp: '(14) 99788-4412',
      instagram: '@pedrolima',
      profissao: 'Estudante',
      tipoSanguineo: 'O-',
      alergias: 'Picada de abelha',
      sacramentos: ['Batismo', '1ª Eucaristia'],
      cursosSantoAndre: [],
      modalidadeNivelMaximo: 'MIRIM',
      concluiuCasais: false,
      historicoEquipes: [],
      talentos: 'Recreação, Esportes',
      tokenAtualizacao: 'tok-pedro-003',
      usoImagemAceito: false,
      lgpdAceito: true,
    },
    {
      id: 'srv-004',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Carlos Eduardo Mendes',
      cpf: '298.765.438-11',
      sexo: 'M',
      dataNascimento: '1982-01-19',
      whatsapp: '(14) 99701-5520',
      instagram: '@carlosedu',
      profissao: 'Comerciante',
      tipoSanguineo: 'A-',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida', 'Emaús', 'Moisés'],
      modalidadeNivelMaximo: 'SENIOR',
      concluiuCasais: true,
      historicoEquipes: ['3x Cozinha (anteriores)', '2x Pai e Mãe (anteriores)'],
      talentos: 'Culinária (Masterchef), Liderança',
      tokenAtualizacao: 'tok-carlos-004',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-005',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Gabriel Santos Oliveira',
      cpf: '478.231.908-22',
      sexo: 'M',
      dataNascimento: '2007-03-10',
      whatsapp: '(14) 99654-8821',
      instagram: '@gabrielsantos',
      profissao: 'Estudante',
      tipoSanguineo: 'B+',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida'],
      modalidadeNivelMaximo: 'FAC',
      concluiuCasais: false,
      historicoEquipes: ['1x Logística (anterior)'],
      talentos: 'Informática, Design',
      tokenAtualizacao: 'tok-gabriel-005',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-006',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Juliana Martins Prado',
      cpf: '395.618.204-71',
      sexo: 'F',
      dataNascimento: '1999-09-17',
      whatsapp: '(14) 99741-2208',
      instagram: '@julianaprado',
      profissao: 'Professora',
      tipoSanguineo: 'O+',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida', 'Emaús'],
      modalidadeNivelMaximo: 'JOAM',
      concluiuCasais: false,
      historicoEquipes: ['2x Evangelização (anteriores)', '1x Secretaria (anterior)'],
      talentos: 'Canto, Dinâmicas, Organização',
      tokenAtualizacao: 'tok-juliana-006',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-007',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Rafael Oliveira Costa',
      cpf: '421.908.312-55',
      sexo: 'M',
      dataNascimento: '1994-02-28',
      whatsapp: '(14) 99689-1044',
      instagram: '@rafaelcosta',
      profissao: 'Eletricista',
      tipoSanguineo: 'B-',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida'],
      modalidadeNivelMaximo: 'JUVENIL',
      concluiuCasais: true,
      historicoEquipes: ['3x Manutenção (anteriores)', '1x Logística (anterior)'],
      talentos: 'Som, Iluminação, Elétrica',
      tokenAtualizacao: 'tok-rafael-007',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-008',
      paroquiasVinculadas: ['par-rosario-pompeia'],
      nomeCompleto: 'Beatriz Nogueira Rocha',
      cpf: '469.772.348-60',
      sexo: 'F',
      dataNascimento: '2010-04-30',
      whatsapp: '(14) 99633-7744',
      instagram: '@biarocha',
      profissao: 'Estudante',
      tipoSanguineo: 'A+',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: [],
      modalidadeNivelMaximo: 'FAC',
      concluiuCasais: false,
      historicoEquipes: [],
      talentos: 'Recreação, Comunicação',
      tokenAtualizacao: 'tok-beatriz-008',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
    {
      id: 'srv-sb-001',
      paroquiasVinculadas: ['par-saobento-marilia'],
      nomeCompleto: 'Thiago Ribeiro Nogueira',
      cpf: '333.444.555-66',
      sexo: 'M',
      dataNascimento: '1995-04-12',
      whatsapp: '(14) 99123-4567',
      instagram: '@thiagoribeiro',
      profissao: 'Contador',
      tipoSanguineo: 'O+',
      alergias: 'Nenhuma',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      cursosSantoAndre: ['Nova Vida', 'Emaús'],
      modalidadeNivelMaximo: 'SENIOR',
      concluiuCasais: true,
      historicoEquipes: ['3x Secretaria (anteriores)'],
      talentos: 'Gestão, Violão',
      tokenAtualizacao: 'tok-thiago-sb',
      usoImagemAceito: true,
      lgpdAceito: true,
    },
  ],
  inscricoesEquipe: [
    {
      id: 'ie-01',
      edicaoId: 'ed-fac-12',
      pessoaId: 'srv-001',
      equipeAlocada: 'MANUTENCAO',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P', '2ª Formação (25/Jul)': 'P', 'Igreja Viva (01/Ago)': 'P' },
      valorPago: 150.0,
    },
    {
      id: 'ie-02',
      edicaoId: 'ed-fac-12',
      pessoaId: 'srv-002',
      equipeAlocada: 'ANJOS',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P', '2ª Formação (25/Jul)': 'P', 'Igreja Viva (01/Ago)': 'P' },
      valorPago: 150.0,
    },
    {
      id: 'ie-03',
      edicaoId: 'ed-fac-12',
      pessoaId: 'srv-003',
      equipeAlocada: 'RECREACAO',
      funcao: 'SERVO',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'F', '2ª Formação (25/Jul)': 'F', 'Igreja Viva (01/Ago)': 'P' },
      valorPago: 0.0,
    },
    {
      id: 'ie-04',
      edicaoId: 'ed-fac-12',
      pessoaId: 'srv-004',
      equipeAlocada: 'COZINHA',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P', '2ª Formação (25/Jul)': 'P', 'Igreja Viva (01/Ago)': 'P' },
      valorPago: 150.0,
    },
    {
      id: 'ie-05',
      edicaoId: 'ed-fac-12',
      pessoaId: 'srv-005',
      equipeAlocada: null,
      funcao: 'SERVO',
      servindoOutroAcampamento: true,
      qualOutroAcampamento: '8º JOAM',
      indisponibilidadeDatas: ['2ª Formação (25/Jul)'],
      presencas: { '1ª Formação': 'P', '2ª Formação (25/Jul)': 'F', 'Igreja Viva (01/Ago)': 'P' },
      valorPago: 75.0,
    },
    {
      id: 'ie-hist-11-1',
      edicaoId: 'ed-fac-11',
      pessoaId: 'srv-002',
      equipeAlocada: 'ANJOS',
      funcao: 'SERVO',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P', '2ª Formação': 'P', '3ª Formação': 'P', 'Vivência': 'P' },
      valorPago: 140.0,
    },
    {
      id: 'ie-hist-11-2',
      edicaoId: 'ed-fac-11',
      pessoaId: 'srv-004',
      equipeAlocada: 'COZINHA',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P', '2ª Formação': 'P', '3ª Formação': 'P', 'Vivência': 'P' },
      valorPago: 140.0,
    },
    {
      id: 'ie-joam-01',
      edicaoId: 'ed-joam-08',
      pessoaId: 'srv-001',
      equipeAlocada: 'EVANGELIZACAO',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P' },
      valorPago: 160.0,
    },
    {
      id: 'ie-sb-01',
      edicaoId: 'ed-fac-sb-04',
      pessoaId: 'srv-sb-001',
      equipeAlocada: 'SECRETARIA',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P' },
      valorPago: 150.0,
    },
    {
      id: 'ie-sb-02',
      edicaoId: 'ed-fac-sb-04',
      pessoaId: 'srv-001',
      equipeAlocada: 'MUSICA',
      funcao: 'SERVO',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P' },
      valorPago: 150.0,
    },
  ],
  campistas: [
    {
      id: 'cmp-01',
      paroquiaId: 'par-rosario-pompeia',
      edicaoId: 'ed-fac-12',
      numeroInscricao: 1,
      nomeCompleto: 'Matheus Henrique Mendes',
      cpf: '501.222.333-44',
      dataNascimento: '2012-04-18',
      sexo: 'M',
      nomePai: 'Carlos Eduardo Mendes',
      nomeMae: 'Fernanda Aparecida Mendes',
      telefoneResponsavel: '(14) 99701-5520',
      escola: 'EE Culto à Ciência - 9º Ano',
      sacramentos: ['Batismo', '1ª Eucaristia'],
      fezMirim: true,
      tamanhoCamiseta: 'M',
      familiarTrabalhando: 'Carlos Eduardo Mendes',
      possuiAlertaMedico: false,
      descricaoMedica: 'Nenhuma restrição. Dipirona p/ febre.',
      medicamentosContinuos: [],
      responsavelNome: 'Carlos Eduardo Mendes',
      responsavelRg: '32.456.789-0',
      usoImagemAceito: true,
      autorizacaoAceita: true,
      valorPago: 250.0,
    },
    {
      id: 'cmp-02',
      paroquiaId: 'par-rosario-pompeia',
      edicaoId: 'ed-fac-12',
      numeroInscricao: 2,
      nomeCompleto: 'Sofia Oliveira Andrade',
      cpf: '502.333.444-55',
      dataNascimento: '2011-09-09',
      sexo: 'F',
      nomePai: 'Marcos Andrade',
      nomeMae: 'Patrícia Oliveira',
      telefoneResponsavel: '(14) 99734-1100',
      escola: 'Colégio Objetivo - 1º EM',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      fezMirim: true,
      tamanhoCamiseta: 'P',
      familiarTrabalhando: '',
      possuiAlertaMedico: true,
      descricaoMedica: 'Alergia a amendoim. Bombinha Aerolin SOS.',
      medicamentosContinuos: [{ nome: 'Aerolin Spray', manha: 'SOS', tarde: '', noite: '' }],
      responsavelNome: 'Patrícia Oliveira',
      responsavelRg: '28.901.234-5',
      usoImagemAceito: false,
      autorizacaoAceita: true,
      valorPago: 250.0,
    },
    {
      id: 'cmp-03',
      paroquiaId: 'par-rosario-pompeia',
      edicaoId: 'ed-fac-11',
      numeroInscricao: 1,
      nomeCompleto: 'Beatriz Nogueira Rocha',
      cpf: '469.772.348-60',
      dataNascimento: '2010-04-30',
      sexo: 'F',
      nomePai: 'João Rocha',
      nomeMae: 'Helena Nogueira',
      telefoneResponsavel: '(14) 99633-7744',
      escola: 'EE Culto à Ciência',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      fezMirim: true,
      tamanhoCamiseta: 'M',
      familiarTrabalhando: '',
      possuiAlertaMedico: false,
      descricaoMedica: 'Nenhuma.',
      medicamentosContinuos: [],
      responsavelNome: 'Helena Nogueira',
      responsavelRg: '25.111.222-3',
      usoImagemAceito: true,
      autorizacaoAceita: true,
      valorPago: 250.0,
    },
  ],
  movimentacoes: [
    {
      id: 'fin-01',
      edicaoId: 'ed-fac-12',
      data: '2026-07-05',
      tipo: 'ENTRADA',
      categoria: 'Doação / Patrocínio',
      descricao: 'Doação Empresários Paróquia N. Sra. do Rosário',
      formaPagamento: 'Pix',
      valor: 1500.0,
    },
    {
      id: 'fin-02',
      edicaoId: 'ed-fac-12',
      data: '2026-07-18',
      tipo: 'ENTRADA',
      categoria: 'Cantina / Vendas',
      descricao: 'Venda de Pastel Pós-Missa',
      formaPagamento: 'Dinheiro',
      valor: 840.0,
    },
    {
      id: 'fin-03',
      edicaoId: 'ed-fac-12',
      data: '2026-08-02',
      tipo: 'SAIDA',
      categoria: 'Manutenção / Estrutura',
      descricao: 'Fios elétricos, lâmpadas e lonas Terra Nova',
      formaPagamento: 'Cartão de Débito',
      valor: 485.5,
    },
  ],
  pagamentosOnline: [],
}

export const useAcampamentoStore = defineStore('acampamento', () => {
  const authStore = useAuthStore()
  const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')

  const paroquias = ref(salvo?.paroquias || dadosIniciais.paroquias)
  const modalidadesParoquia = ref(salvo?.modalidadesParoquia || dadosIniciais.modalidadesParoquia)
  const equipesConfig = ref(salvo?.equipesConfig || dadosIniciais.equipesConfig)
  const edicoes = ref(salvo?.edicoes || dadosIniciais.edicoes)
  const edicaoAtivaId = ref(salvo?.edicaoAtivaId || 'ed-fac-12')
  const pessoas = ref(salvo?.pessoas || dadosIniciais.pessoas)
  const inscricoesEquipe = ref(salvo?.inscricoesEquipe || dadosIniciais.inscricoesEquipe)
  const campistas = ref(salvo?.campistas || dadosIniciais.campistas)
  const movimentacoes = ref(salvo?.movimentacoes || dadosIniciais.movimentacoes)
  const pagamentosOnline = ref(salvo?.pagamentosOnline || dadosIniciais.pagamentosOnline)

  let sincronizandoStorage = false

  watch(
    [
      paroquias,
      modalidadesParoquia,
      equipesConfig,
      edicoes,
      edicaoAtivaId,
      pessoas,
      inscricoesEquipe,
      campistas,
      movimentacoes,
      pagamentosOnline,
    ],
    () => {
      if (sincronizandoStorage) return
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          paroquias: paroquias.value,
          modalidadesParoquia: modalidadesParoquia.value,
          equipesConfig: equipesConfig.value,
          edicoes: edicoes.value,
          edicaoAtivaId: edicaoAtivaId.value,
          pessoas: pessoas.value,
          inscricoesEquipe: inscricoesEquipe.value,
          campistas: campistas.value,
          movimentacoes: movimentacoes.value,
          pagamentosOnline: pagamentosOnline.value,
        })
      )
    },
    { deep: true }
  )

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        try {
          sincronizandoStorage = true
          const atualizado = JSON.parse(event.newValue)
          if (atualizado.inscricoesEquipe) inscricoesEquipe.value = atualizado.inscricoesEquipe
          if (atualizado.campistas) campistas.value = atualizado.campistas
          if (atualizado.pagamentosOnline) pagamentosOnline.value = atualizado.pagamentosOnline
          if (atualizado.movimentacoes) movimentacoes.value = atualizado.movimentacoes
        } finally {
          sincronizandoStorage = false
        }
      }
    })
  }

  // ==================== ISOLAMENTO POR PARÓQUIA + MODALIDADE + PLANO SAAS ====================

  const paroquiaAtivaId = computed(() => authStore.paroquiaId || 'par-rosario-pompeia')
  const modalidadeLogada = computed(() => authStore.modalidadeAtiva || 'FAC')

  const paroquiaAtiva = computed(
    () => paroquias.value.find((p) => p.id === paroquiaAtivaId.value) || paroquias.value[0]
  )

  function listarModalidadesDaParoquia(paroquiaId) {
    const lista = modalidadesParoquia.value.filter((m) => m.paroquiaId === paroquiaId)
    return lista.length > 0 ? lista : MODALIDADES_PADRAO
  }

  const modalidadesParoquiaAtiva = computed(() =>
    listarModalidadesDaParoquia(paroquiaAtivaId.value)
  )

  const planoParoquiaAtiva = computed(() => {
    const p = paroquiaAtiva.value
    const planoCodigo = p?.plano || 'PAROQUIA_COMPLETA'
    const limite = planoCodigo === 'FRENTE_UNICA' ? (p?.limiteFrentes ?? 1) : null
    const usadas = modalidadesParoquiaAtiva.value.length

    const nomesPlanos = {
      FRENTE_UNICA: 'Frente Única',
      PAROQUIA_COMPLETA: 'Paróquia Completa',
      REDE_FORANIA: 'Rede / Forania',
    }

    return {
      codigo: planoCodigo,
      nome: nomesPlanos[planoCodigo] || 'Paróquia Completa',
      limiteFrentes: limite,
      frentesUsadas: usadas,
      podeAdicionarNovaFrente: limite === null || usadas < limite,
    }
  })

  const equipesFrenteAtiva = computed(() => {
    return equipesConfig.value
      .filter(
        (e) =>
          e.paroquiaId === paroquiaAtivaId.value && e.modalidade === modalidadeLogada.value
      )
      .sort((a, b) => (a.ordem || 0) - (b.ordem || 0))
  })

  const edicoesParoquiaAtiva = computed(() =>
    edicoes.value.filter(
      (e) => e.paroquiaId === paroquiaAtivaId.value && e.modalidade === modalidadeLogada.value
    )
  )

  const edicaoAtiva = computed(() => {
    const lista = edicoesParoquiaAtiva.value
    return lista.find((e) => e.id === edicaoAtivaId.value) || lista[0] || null
  })

  watch(
    [paroquiaAtivaId, modalidadeLogada],
    ([novaParoquia, novaModalidade]) => {
      const jaTemEquipes = equipesConfig.value.some(
        (e) => e.paroquiaId === novaParoquia && e.modalidade === novaModalidade
      )
      if (!jaTemEquipes) {
        EQUIPES_PADRAO_14.forEach((eq, idx) => {
          equipesConfig.value.push({
            ...eq,
            ordem: idx + 1,
            paroquiaId: novaParoquia,
            modalidade: novaModalidade,
          })
        })
      }

      const pertence = edicoes.value.some(
        (e) =>
          e.id === edicaoAtivaId.value &&
          e.paroquiaId === novaParoquia &&
          e.modalidade === novaModalidade
      )
      if (!pertence) {
        const primeira = edicoes.value.find(
          (e) => e.paroquiaId === novaParoquia && e.modalidade === novaModalidade
        )
        edicaoAtivaId.value = primeira ? primeira.id : null
      }
    },
    { immediate: true }
  )

  const edicaoAtivaEncerrada = computed(() => edicaoAtiva.value?.status === 'ENCERRADO')

  // ==================== PASSAPORTE ÚNICO POR CPF + HISTÓRICO CRUZADO ====================

  function obterNomeCurtoParoquia(paroquiaId) {
    const p = paroquias.value.find((item) => item.id === paroquiaId)
    if (!p) return 'Paróquia'
    return p.cidade ? `${p.nome} (${p.cidade})` : p.nome
  }

  function obterHistoricoCompletoPessoa(pessoaId) {
    const pessoa = pessoas.value.find((p) => p.id === pessoaId)
    if (!pessoa) {
      return {
        comoCampista: [],
        comoServo: [],
        legadoEquipes: [],
        totalComoCampista: 0,
        totalComoServo: 0,
        totalCoordenacoes: 0,
      }
    }

    const cpfLimpo = (pessoa.cpf || '').replace(/\D/g, '')
    const nomeNorm = (pessoa.nomeCompleto || '').trim().toLowerCase()

    const comoCampista = campistas.value
      .filter((c) => {
        const cpfCmp = (c.cpf || '').replace(/\D/g, '')
        if (cpfLimpo && cpfCmp) return cpfLimpo === cpfCmp
        return (
          c.paroquiaId === paroquiaAtivaId.value &&
          (c.nomeCompleto || '').trim().toLowerCase() === nomeNorm
        )
      })
      .map((c) => {
        const ed = edicoes.value.find((e) => e.id === c.edicaoId)
        const parId = ed?.paroquiaId || c.paroquiaId
        return {
          id: c.id,
          edicaoId: c.edicaoId,
          edicaoNome: ed?.nome || 'Edição anterior',
          modalidade: ed?.modalidade || '-',
          paroquiaId: parId,
          paroquiaNome: obterNomeCurtoParoquia(parId),
          outraParoquia: parId !== paroquiaAtivaId.value,
          dataInicio: ed?.dataInicio || '',
          dataFim: ed?.dataFim || '',
          localEvento: ed?.localEvento || '',
          statusEdicao: ed?.status || 'ENCERRADO',
          numeroInscricao: c.numeroInscricao,
        }
      })
      .sort((a, b) => (b.dataInicio || '').localeCompare(a.dataInicio || ''))

    const comoServo = inscricoesEquipe.value
      .filter((ie) => ie.pessoaId === pessoa.id)
      .map((ie) => {
        const ed = edicoes.value.find((e) => e.id === ie.edicaoId)
        if (!ed) return null

        const eqObj = equipesConfig.value.find(
          (eq) =>
            eq.paroquiaId === ed.paroquiaId &&
            eq.modalidade === ed.modalidade &&
            eq.codigo === ie.equipeAlocada
        )
        const eqPadrao = EQUIPES_PADRAO_14.find((eq) => eq.codigo === ie.equipeAlocada)
        const faltas = Object.values(ie.presencas || {}).filter((v) => v === 'F').length

        return {
          id: ie.id,
          edicaoId: ie.edicaoId,
          edicaoNome: ed.nome,
          modalidade: ed.modalidade,
          paroquiaId: ed.paroquiaId,
          paroquiaNome: obterNomeCurtoParoquia(ed.paroquiaId),
          outraParoquia: ed.paroquiaId !== paroquiaAtivaId.value,
          dataInicio: ed.dataInicio || '',
          dataFim: ed.dataFim || '',
          localEvento: ed.localEvento || '',
          statusEdicao: ed.status,
          equipeCodigo: ie.equipeAlocada,
          equipeNome:
            eqObj?.nome ||
            eqPadrao?.nome ||
            (ie.equipeAlocada ? ie.equipeAlocada : 'Aguardando divisão'),
          funcao: ie.funcao || 'SERVO',
          faltas,
        }
      })
      .filter(Boolean)
      .sort((a, b) => (b.dataInicio || '').localeCompare(a.dataInicio || ''))

    const legadoEquipes = [...(pessoa.historicoEquipes || [])]
    const totalCoordenacoes = comoServo.filter((s) => s.funcao === 'COORDENADOR').length

    return {
      comoCampista,
      comoServo,
      legadoEquipes,
      totalComoCampista: comoCampista.length,
      totalComoServo: comoServo.length + legadoEquipes.length,
      totalCoordenacoes,
    }
  }

  const pessoasParoquiaAtiva = computed(() =>
    pessoas.value
      .filter((p) => {
        const vinculadas = p.paroquiasVinculadas || (p.paroquiaId ? [p.paroquiaId] : [])
        return vinculadas.includes(paroquiaAtivaId.value)
      })
      .map((p) => ({
        ...p,
        historicoCompleto: obterHistoricoCompletoPessoa(p.id),
      }))
  )

  const campistasParoquiaAtiva = computed(() =>
    campistas.value
      .filter((c) => c.paroquiaId === paroquiaAtivaId.value)
      .map((c) => {
        const edicaoOrigem = edicoes.value.find((e) => e.id === c.edicaoId)
        return {
          ...c,
          nomeEdicaoOrigem: edicaoOrigem?.nome || 'Edição anterior',
          modalidadeOrigem: edicaoOrigem?.modalidade || '-',
        }
      })
  )

  // ==================== DADOS DA EDIÇÃO ATIVA ====================

  const equipeEnriquecidaEdicaoAtiva = computed(() => {
    const edicao = edicaoAtiva.value
    if (!edicao) return []

    const campistasDaEdicao = campistas.value.filter((c) => c.edicaoId === edicao.id)
    const limiteFaltasEdicao = Number(edicao.limiteFaltas || 2)

    return inscricoesEquipe.value
      .filter((ie) => ie.edicaoId === edicao.id)
      .map((ie) => {
        const pessoa = pessoas.value.find((p) => p.id === ie.pessoaId) || {}
        const elegibilidade = validarElegibilidade(
          pessoa.modalidadeNivelMaximo,
          edicao.modalidade,
          pessoa.concluiuCasais,
          modalidadesParoquiaAtiva.value
        )

        const temFilhoCampista = campistasDaEdicao.some((c) => {
          const nomeServo = (pessoa.nomeCompleto || '').toLowerCase()
          return (
            nomeServo &&
            ((c.nomePai || '').toLowerCase().includes(nomeServo) ||
              (c.nomeMae || '').toLowerCase().includes(nomeServo) ||
              (c.familiarTrabalhando || '').toLowerCase().includes(nomeServo))
          )
        })

        const faltasNaoJustificadas = Object.values(ie.presencas || {}).filter((v) => v === 'F').length
        const statusPagamento =
          ie.valorPago >= edicao.taxaEquipe
            ? 'PAGO'
            : ie.valorPago > 0
            ? 'PARCIAL'
            : 'PENDENTE'

        return {
          ...ie,
          pessoa,
          elegibilidade,
          temFilhoCampista,
          faltasNaoJustificadas,
          estouroFaltas: faltasNaoJustificadas >= limiteFaltasEdicao,
          statusPagamento,
        }
      })
  })

  const campistasEdicaoAtiva = computed(() => {
    const edicao = edicaoAtiva.value
    if (!edicao) return []
    return campistas.value
      .filter((c) => c.edicaoId === edicao.id)
      .map((c) => ({
        ...c,
        statusPagamento:
          c.valorPago >= edicao.taxaCampista
            ? 'PAGO'
            : c.valorPago > 0
            ? 'PARCIAL'
            : 'PENDENTE',
      }))
  })

  const movimentacoesEdicaoAtiva = computed(() => {
    if (!edicaoAtiva.value) return []
    return movimentacoes.value.filter((m) => m.edicaoId === edicaoAtiva.value.id)
  })

  const resumoFinanceiro = computed(() => {
    const arrecadadoCampistas = campistasEdicaoAtiva.value.reduce((acc, c) => acc + Number(c.valorPago || 0), 0)
    const arrecadadoEquipe = equipeEnriquecidaEdicaoAtiva.value.reduce((acc, e) => acc + Number(e.valorPago || 0), 0)
    const entradasExtras = movimentacoesEdicaoAtiva.value
      .filter((m) => m.tipo === 'ENTRADA')
      .reduce((acc, m) => acc + Number(m.valor || 0), 0)
    const totalSaidas = movimentacoesEdicaoAtiva.value
      .filter((m) => m.tipo === 'SAIDA')
      .reduce((acc, m) => acc + Number(m.valor || 0), 0)

    const totalArrecadado = arrecadadoCampistas + arrecadadoEquipe + entradasExtras
    const saldoLiquido = totalArrecadado - totalSaidas

    const pendenteCampistas = campistasEdicaoAtiva.value.reduce(
      (acc, c) => acc + Math.max(0, (edicaoAtiva.value?.taxaCampista || 0) - Number(c.valorPago || 0)),
      0
    )
    const pendenteEquipe = equipeEnriquecidaEdicaoAtiva.value.reduce(
      (acc, e) => acc + Math.max(0, (edicaoAtiva.value?.taxaEquipe || 0) - Number(e.valorPago || 0)),
      0
    )

    return {
      arrecadadoCampistas,
      arrecadadoEquipe,
      entradasExtras,
      totalArrecadado,
      totalSaidas,
      saldoLiquido,
      pendenteCampistas,
      pendenteEquipe,
    }
  })

  const resumoEquipes = computed(() => {
    return equipesFrenteAtiva.value.map((eq) => {
      const membros = equipeEnriquecidaEdicaoAtiva.value.filter((m) => m.equipeAlocada === eq.codigo)
      const temCoordenador = membros.some((m) => m.funcao === 'COORDENADOR')
      return {
        ...eq,
        alocados: membros.length,
        temCoordenador,
      }
    })
  })

  const alertasCriticos = computed(() => {
    if (!edicaoAtiva.value || edicaoAtivaEncerrada.value) return []
    const lista = []
    const limiteFaltas = Number(edicaoAtiva.value?.limiteFaltas || 2)

    equipeEnriquecidaEdicaoAtiva.value.forEach((m) => {
      if (!m.elegibilidade.apto) {
        lista.push({
          tipo: 'error',
          titulo: `Elegibilidade: ${m.pessoa.nomeCompleto}`,
          detalhe: m.elegibilidade.motivo,
        })
      }
      if (m.estouroFaltas) {
        lista.push({
          tipo: 'warning',
          titulo: `Estouro de Faltas (${m.faltasNaoJustificadas}/${limiteFaltas}): ${m.pessoa.nomeCompleto}`,
          detalhe: `Atingiu ou ultrapassou o limite de ${limiteFaltas} falta(s) configurada(s).`,
        })
      }
      if (m.temFilhoCampista) {
        lista.push({
          tipo: 'info',
          titulo: `Vínculo Familiar: ${m.pessoa.nomeCompleto}`,
          detalhe: 'Possui filho(a) inscrito(a) como campista nesta edição.',
        })
      }
      if (m.statusPagamento === 'PENDENTE') {
        lista.push({
          tipo: 'warning',
          titulo: `Taxa Equipe Pendente: ${m.pessoa.nomeCompleto}`,
          detalhe: `Valor em aberto: R$ ${edicaoAtiva.value?.taxaEquipe?.toFixed(2)}`,
        })
      }
    })

    campistasEdicaoAtiva.value.forEach((c) => {
      if (c.statusPagamento !== 'PAGO') {
        lista.push({
          tipo: 'warning',
          titulo: `Taxa Campista (${c.statusPagamento}): ${c.nomeCompleto}`,
          detalhe: `Pago R$ ${c.valorPago.toFixed(2)} de R$ ${edicaoAtiva.value?.taxaCampista?.toFixed(2)}`,
        })
      }
    })

    return lista
  })

  // ==================== ONBOARDING SAAS, PLANOS & CONFIGURAÇÕES ====================

  function fazerUpgradePlanoParoquia(novoPlano = 'PAROQUIA_COMPLETA', paroquiaEspecificaId = null) {
    const alvoId = paroquiaEspecificaId || paroquiaAtivaId.value
    const p = paroquias.value.find((item) => item.id === alvoId)
    if (!p) return
    p.plano = novoPlano
    p.limiteFrentes = novoPlano === 'FRENTE_UNICA' ? 1 : null
    p.atualizadoPlanoEm = new Date().toISOString()
  }

  function cadastrarFrenteSaas({
    paroquiaIdExistente,
    novaParoquiaNome,
    novaParoquiaCidade,
    nomeFrente,
    requisitoCodigo = null,
    descricaoFrente = '',
    planoSelecionado = 'PAROQUIA_COMPLETA',
    confirmarUpgradeSeNecessario = false,
  }) {
    let alvoParoquiaId = paroquiaIdExistente
    let alvoParoquiaObj = paroquias.value.find((p) => p.id === alvoParoquiaId)

    if (!alvoParoquiaId || alvoParoquiaId === 'NOVA_PAROQUIA') {
      alvoParoquiaId = `par-${Date.now()}`
      alvoParoquiaObj = {
        id: alvoParoquiaId,
        nome: novaParoquiaNome.trim(),
        cidade: novaParoquiaCidade.trim(),
        diocese: '',
        plano: planoSelecionado,
        limiteFrentes: planoSelecionado === 'FRENTE_UNICA' ? 1 : null,
      }
      paroquias.value.push(alvoParoquiaObj)
    } else if (alvoParoquiaObj) {
      const frentesAtuais = listarModalidadesDaParoquia(alvoParoquiaId)
      const planoAtual = alvoParoquiaObj.plano || 'PAROQUIA_COMPLETA'
      if (planoAtual === 'FRENTE_UNICA' && frentesAtuais.length >= 1) {
        if (!confirmarUpgradeSeNecessario) {
          return { erroLimitePlano: true, paroquiaObj: alvoParoquiaObj }
        }
        fazerUpgradePlanoParoquia('PAROQUIA_COMPLETA', alvoParoquiaId)
      }
    }

    const slug = (nomeFrente || 'FRENTE')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '_')

    const existente = modalidadesParoquia.value.find(
      (m) => m.paroquiaId === alvoParoquiaId && m.codigo === slug
    )

    if (!existente) {
      modalidadesParoquia.value.push({
        codigo: slug,
        label: nomeFrente.trim(),
        requisitoCodigo: requisitoCodigo || null,
        descricao: descricaoFrente.trim() || 'Frente cadastrada na assinatura SaaS',
        paroquiaId: alvoParoquiaId,
      })
    }

    return {
      paroquiaId: alvoParoquiaId,
      paroquiaNome: `${alvoParoquiaObj.nome} - ${alvoParoquiaObj.cidade}`,
      modalidadeCodigo: slug,
    }
  }

  function atualizarConfiguracoesEdicao(edicaoId, dados) {
    const ed = edicoes.value.find((e) => e.id === edicaoId)
    if (ed) {
      Object.assign(ed, dados)
    }
  }

  function salvarEquipeConfig({ codigo, nome, icone }) {
    const existente = equipesConfig.value.find(
      (e) =>
        e.paroquiaId === paroquiaAtivaId.value &&
        e.modalidade === modalidadeLogada.value &&
        e.codigo === codigo
    )
    if (existente) {
      existente.nome = nome
      existente.icone = icone || existente.icone
      return
    }

    const slug = (nome || 'EQUIPE')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '_')
    const novoCodigo = codigo || `${slug}_${Date.now().toString().slice(-4)}`

    equipesConfig.value.push({
      codigo: novoCodigo,
      nome,
      icone: icone || 'mdi-account-group',
      ordem: equipesFrenteAtiva.value.length + 1,
      paroquiaId: paroquiaAtivaId.value,
      modalidade: modalidadeLogada.value,
    })
  }

  function removerEquipeConfig(codigo) {
    const idx = equipesConfig.value.findIndex(
      (e) =>
        e.paroquiaId === paroquiaAtivaId.value &&
        e.modalidade === modalidadeLogada.value &&
        e.codigo === codigo
    )
    if (idx !== -1) {
      equipesConfig.value.splice(idx, 1)
    }
  }

  function restaurarEquipesPadrao() {
    equipesConfig.value = equipesConfig.value.filter(
      (e) =>
        !(e.paroquiaId === paroquiaAtivaId.value && e.modalidade === modalidadeLogada.value)
    )
    EQUIPES_PADRAO_14.forEach((eq, idx) => {
      equipesConfig.value.push({
        ...eq,
        ordem: idx + 1,
        paroquiaId: paroquiaAtivaId.value,
        modalidade: modalidadeLogada.value,
      })
    })
  }

  function salvarModalidadeParoquia({ codigo, label, requisitoCodigo = null, descricao = '' }) {
    const slug = (codigo || label || 'MODALIDADE')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '_')

    const existente = modalidadesParoquia.value.find(
      (m) => m.paroquiaId === paroquiaAtivaId.value && m.codigo === slug
    )
    if (existente) {
      if (existente.codigo !== modalidadeLogada.value) return existente
      existente.label = label
      existente.requisitoCodigo = requisitoCodigo || null
      existente.descricao = descricao
      return existente
    }

    // Bloqueia criação de 2ª frente se a paróquia estiver no plano Frente Única
    if (!planoParoquiaAtiva.value.podeAdicionarNovaFrente) {
      return { erroLimitePlano: true }
    }

    const nova = {
      codigo: slug,
      label,
      requisitoCodigo: requisitoCodigo || null,
      descricao: descricao || 'Frente cadastrada na paróquia',
      paroquiaId: paroquiaAtivaId.value,
    }
    modalidadesParoquia.value.push(nova)
    return nova
  }

  // ==================== ACTIONS OPERACIONAIS ====================

  function selecionarEdicao(id) {
    edicaoAtivaId.value = id
  }

  function criarNovaEdicao(novaEdicao) {
    const id = `ed-${Date.now()}`
    edicoes.value.unshift({
      id,
      paroquiaId: paroquiaAtivaId.value,
      modalidade: modalidadeLogada.value,
      limiteFaltas: 2,
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      ...novaEdicao,
    })
    edicaoAtivaId.value = id
  }

  function finalizarEdicao(edicaoId, { promoverCampistasParaServos = true } = {}) {
    const edicao = edicoes.value.find((e) => e.id === edicaoId)
    if (!edicao || edicao.status === 'ENCERRADO') return

    if (promoverCampistasParaServos) {
      const campistasConcluintes = campistas.value.filter((c) => c.edicaoId === edicao.id)

      campistasConcluintes.forEach((cmp) => {
        const cpfLimpo = (cmp.cpf || '').replace(/\D/g, '')
        const existente = cpfLimpo
          ? pessoas.value.find((p) => (p.cpf || '').replace(/\D/g, '') === cpfLimpo)
          : pessoas.value.find(
              (p) =>
                (p.paroquiasVinculadas || []).includes(edicao.paroquiaId) &&
                p.nomeCompleto.toLowerCase() === cmp.nomeCompleto.toLowerCase()
            )

        if (existente) {
          existente.modalidadeNivelMaximo = edicao.modalidade
          if (edicao.modalidade === 'ACAMPA_CASAIS') {
            existente.concluiuCasais = true
          }
          if (!existente.paroquiasVinculadas) existente.paroquiasVinculadas = []
          if (!existente.paroquiasVinculadas.includes(edicao.paroquiaId)) {
            existente.paroquiasVinculadas.push(edicao.paroquiaId)
          }
        } else {
          pessoas.value.push({
            id: `srv-promo-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            paroquiasVinculadas: [edicao.paroquiaId],
            nomeCompleto: cmp.nomeCompleto,
            cpf: cmp.cpf || `PENDENTE-${cmp.numeroInscricao}`,
            sexo: cmp.sexo || 'M',
            dataNascimento: cmp.dataNascimento,
            whatsapp: cmp.celularCampista || cmp.telefoneResponsavel || '',
            instagram: cmp.redeSocial || '',
            profissao: 'Estudante',
            tipoSanguineo: '',
            alergias: cmp.possuiAlertaMedico ? cmp.descricaoMedica : 'Nenhuma',
            sacramentos: cmp.sacramentos || [],
            cursosSantoAndre: cmp.cursosSantoAndre || [],
            modalidadeNivelMaximo: edicao.modalidade,
            concluiuCasais: edicao.modalidade === 'ACAMPA_CASAIS',
            historicoEquipes: [],
            talentos: '',
            tokenAtualizacao: `tok-${Date.now()}`,
            usoImagemAceito: Boolean(cmp.usoImagemAceito),
            lgpdAceito: true,
          })
        }
      })
    }

    edicao.status = 'ENCERRADO'
    edicao.encerradoEm = new Date().toISOString()
  }

  function buscarPessoaPorCpf(cpf) {
    const limpo = (cpf || '').replace(/\D/g, '')
    if (!limpo) return null
    return pessoas.value.find((p) => (p.cpf || '').replace(/\D/g, '') === limpo) || null
  }

  function salvarPessoaNoBancoUnico(dadosPessoa) {
    const alvoParoquia = dadosPessoa.paroquiaId || paroquiaAtivaId.value
    const existente = dadosPessoa.id
      ? pessoas.value.find((p) => p.id === dadosPessoa.id)
      : buscarPessoaPorCpf(dadosPessoa.cpf)

    const { historicoCompleto, paroquiaId, ...limpo } = dadosPessoa
    const dadosConsentimento = {
      usoImagemAceito: Boolean(dadosPessoa.usoImagemAceito),
      lgpdAceito: dadosPessoa.lgpdAceito !== undefined ? Boolean(dadosPessoa.lgpdAceito) : true,
      dataAceiteTermos: new Date().toISOString(),
    }

    if (existente) {
      Object.assign(existente, limpo, dadosConsentimento)
      if (!existente.paroquiasVinculadas) existente.paroquiasVinculadas = []
      if (alvoParoquia && !existente.paroquiasVinculadas.includes(alvoParoquia)) {
        existente.paroquiasVinculadas.push(alvoParoquia)
      }
      return existente
    }

    const novo = {
      id: `srv-${Date.now()}`,
      paroquiasVinculadas: alvoParoquia ? [alvoParoquia] : [],
      historicoEquipes: [],
      tokenAtualizacao: `tok-${Date.now()}`,
      ...limpo,
      ...dadosConsentimento,
    }
    pessoas.value.push(novo)
    return novo
  }

  function alocarServoNaEdicao({
    edicaoId,
    pessoaId,
    equipeAlocada = null,
    funcao = 'SERVO',
    servindoOutroAcampamento = false,
    qualOutroAcampamento = '',
    indisponibilidadeDatas = [],
  }) {
    const alvoEdicaoId = edicaoId || edicaoAtiva.value?.id
    if (!alvoEdicaoId) return null

    const edObj = edicoes.value.find((e) => e.id === alvoEdicaoId)
    const pessoaObj = pessoas.value.find((p) => p.id === pessoaId)
    if (edObj && pessoaObj) {
      if (!pessoaObj.paroquiasVinculadas) pessoaObj.paroquiasVinculadas = []
      if (!pessoaObj.paroquiasVinculadas.includes(edObj.paroquiaId)) {
        pessoaObj.paroquiasVinculadas.push(edObj.paroquiaId)
      }
    }

    const jaInscrito = inscricoesEquipe.value.find(
      (ie) => ie.edicaoId === alvoEdicaoId && ie.pessoaId === pessoaId
    )
    if (jaInscrito) {
      if (equipeAlocada !== undefined) jaInscrito.equipeAlocada = equipeAlocada
      if (funcao) jaInscrito.funcao = funcao
      jaInscrito.servindoOutroAcampamento = servindoOutroAcampamento
      jaInscrito.qualOutroAcampamento = qualOutroAcampamento
      return jaInscrito
    }

    const novaInscricao = {
      id: `ie-${Date.now()}`,
      edicaoId: alvoEdicaoId,
      pessoaId,
      equipeAlocada,
      funcao,
      servindoOutroAcampamento,
      qualOutroAcampamento,
      indisponibilidadeDatas,
      presencas: {},
      valorPago: 0.0,
    }
    inscricoesEquipe.value.push(novaInscricao)
    return novaInscricao
  }

  function atualizarAlocacaoEquipe(inscricaoId, campos) {
    const item = inscricoesEquipe.value.find((ie) => ie.id === inscricaoId)
    if (item) {
      Object.assign(item, campos)
    }
  }

  function cortarServoDaEdicao(inscricaoId) {
    const index = inscricoesEquipe.value.findIndex((ie) => ie.id === inscricaoId)
    if (index !== -1) {
      inscricoesEquipe.value.splice(index, 1)
    }
  }

  function registrarPresencaFormacao(inscricaoId, nomeFormacao, status) {
    const item = inscricoesEquipe.value.find((ie) => ie.id === inscricaoId)
    if (item) {
      if (!item.presencas) item.presencas = {}
      item.presencas[nomeFormacao] = status
    }
  }

  function registrarCampista(dadosCampista) {
    const alvoEdicaoId = dadosCampista.edicaoId || edicaoAtiva.value?.id
    const edicaoObj = edicoes.value.find((e) => e.id === alvoEdicaoId)
    const totalEdicao = campistas.value.filter((c) => c.edicaoId === alvoEdicaoId).length
    const novo = {
      id: `cmp-${Date.now()}`,
      paroquiaId: edicaoObj?.paroquiaId || paroquiaAtivaId.value,
      edicaoId: alvoEdicaoId,
      numeroInscricao: totalEdicao + 1,
      valorPago: 0.0,
      usoImagemAceito: Boolean(dadosCampista.usoImagemAceito),
      dataAceiteTermos: new Date().toISOString(),
      ...dadosCampista,
    }
    campistas.value.push(novo)
    return novo
  }

  function atualizarPagamentoCampista(campistaId, valorPago) {
    const cmp = campistas.value.find((c) => c.id === campistaId)
    if (cmp) cmp.valorPago = Number(valorPago)
  }

  function adicionarMovimentacaoFinanceira(mov) {
    if (!edicaoAtiva.value) return
    movimentacoes.value.unshift({
      id: `fin-${Date.now()}`,
      edicaoId: edicaoAtiva.value.id,
      ...mov,
      valor: Number(mov.valor),
    })
  }

  // ==================== PAGAMENTOS ONLINE (CHECKOUT PÚBLICO POR CPF) ====================

  function mascararNomeLgpd(nomeCompleto) {
    if (!nomeCompleto) return ''
    return nomeCompleto
      .trim()
      .split(/\s+/)
      .map((parte, idx) => {
        if (idx === 0 || parte.length <= 2) return parte
        return parte[0] + '*'.repeat(Math.min(parte.length - 1, 5))
      })
      .join(' ')
  }

  function consultarInscricaoParaPagamento(edicaoId, cpf) {
    const edicao = edicoes.value.find((e) => e.id === edicaoId)
    const cpfLimpo = (cpf || '').replace(/\D/g, '')
    if (!edicao || cpfLimpo.length < 11) return []

    const resultados = []

    const pessoa = pessoas.value.find((p) => (p.cpf || '').replace(/\D/g, '') === cpfLimpo)
    if (pessoa) {
      const inscEquipe = inscricoesEquipe.value.find(
        (ie) => ie.edicaoId === edicao.id && ie.pessoaId === pessoa.id
      )
      if (inscEquipe) {
        const valorTotal = Number(edicao.taxaEquipe || 0)
        const valorPago = Number(inscEquipe.valorPago || 0)
        const eqObj = equipesConfig.value.find(
          (eq) =>
            eq.paroquiaId === edicao.paroquiaId &&
            eq.modalidade === edicao.modalidade &&
            eq.codigo === inscEquipe.equipeAlocada
        )
        const eqPadrao = EQUIPES_PADRAO_14.find((eq) => eq.codigo === inscEquipe.equipeAlocada)

        resultados.push({
          registroId: inscEquipe.id,
          tipoInscricao: 'EQUIPE',
          rotuloTipo: 'Equipe de Trabalho',
          detalheEquipe: eqObj?.nome || eqPadrao?.nome || 'Aguardando divisão de equipe',
          nomeMascarado: mascararNomeLgpd(pessoa.nomeCompleto),
          cpf: pessoa.cpf,
          valorTotal,
          valorPago,
          saldoRestante: Math.max(0, Number((valorTotal - valorPago).toFixed(2))),
          statusPagamento:
            valorPago >= valorTotal ? 'PAGO' : valorPago > 0 ? 'PARCIAL' : 'PENDENTE',
        })
      }
    }

    const inscCampista = campistas.value.find(
      (c) => c.edicaoId === edicao.id && (c.cpf || '').replace(/\D/g, '') === cpfLimpo
    )
    if (inscCampista) {
      const valorTotal = Number(edicao.taxaCampista || 0)
      const valorPago = Number(inscCampista.valorPago || 0)
      resultados.push({
        registroId: inscCampista.id,
        tipoInscricao: 'CAMPISTA',
        rotuloTipo: `Campista (Inscrição #${inscCampista.numeroInscricao})`,
        detalheEquipe: 'Participante / Campista',
        nomeMascarado: mascararNomeLgpd(inscCampista.nomeCompleto),
        cpf: inscCampista.cpf,
        valorTotal,
        valorPago,
        saldoRestante: Math.max(0, Number((valorTotal - valorPago).toFixed(2))),
        statusPagamento:
          valorPago >= valorTotal ? 'PAGO' : valorPago > 0 ? 'PARCIAL' : 'PENDENTE',
      })
    }

    return resultados
  }

  function registrarPagamentoOnline({
    edicaoId,
    tipoInscricao,
    registroId,
    valorLiquidoPago,
    valorCobradoTotal,
    formaPagamento,
    parcelas = 1,
  }) {
    const edicao = edicoes.value.find((e) => e.id === edicaoId)
    if (!edicao) return null

    const valorAdd = Number(valorLiquidoPago || 0)
    if (valorAdd <= 0) return null

    let novoValorPago = 0
    let valorTotalTaxa = 0

    if (tipoInscricao === 'EQUIPE') {
      const item = inscricoesEquipe.value.find((ie) => ie.id === registroId)
      if (!item) return null
      valorTotalTaxa = Number(edicao.taxaEquipe || 0)
      item.valorPago = Math.min(
        valorTotalTaxa,
        Number((Number(item.valorPago || 0) + valorAdd).toFixed(2))
      )
      novoValorPago = item.valorPago
    } else {
      const cmp = campistas.value.find((c) => c.id === registroId)
      if (!cmp) return null
      valorTotalTaxa = Number(edicao.taxaCampista || 0)
      cmp.valorPago = Math.min(
        valorTotalTaxa,
        Number((Number(cmp.valorPago || 0) + valorAdd).toFixed(2))
      )
      novoValorPago = cmp.valorPago
    }

    const saldoRestante = Math.max(0, Number((valorTotalTaxa - novoValorPago).toFixed(2)))
    const statusAtualizado =
      novoValorPago >= valorTotalTaxa ? 'PAGO' : novoValorPago > 0 ? 'PARCIAL' : 'PENDENTE'

    const comprovante = {
      id: `pgto-${Date.now()}`,
      protocolo: `NSU-${Date.now().toString().slice(-8)}`,
      edicaoId: edicao.id,
      tipoInscricao,
      registroId,
      dataHora: new Date().toISOString(),
      valorLiquidoPago: valorAdd,
      valorCobradoTotal: Number(valorCobradoTotal || valorAdd),
      formaPagamento,
      parcelas,
      novoValorPago,
      saldoRestante,
      statusAtualizado,
    }

    pagamentosOnline.value.unshift(comprovante)
    return comprovante
  }

  function atualizarConfigRecebimentoParoquia(dadosRecebimento) {
    const p = paroquias.value.find((item) => item.id === paroquiaAtivaId.value)
    if (!p) return
    p.configRecebimento = {
      ...(p.configRecebimento || {}),
      ...dadosRecebimento,
    }
  }

  return {
    paroquias,
    paroquiaAtivaId,
    paroquiaAtiva,
    planoParoquiaAtiva,
    modalidadeLogada,
    modalidadesParoquia,
    modalidadesParoquiaAtiva,
    listarModalidadesDaParoquia,
    equipesConfig,
    equipesFrenteAtiva,
    edicoes,
    edicoesParoquiaAtiva,
    edicaoAtivaId,
    edicaoAtiva,
    edicaoAtivaEncerrada,
    pessoas,
    pessoasParoquiaAtiva,
    obterHistoricoCompletoPessoa,
    inscricoesEquipe,
    campistas,
    campistasParoquiaAtiva,
    movimentacoes,
    pagamentosOnline,
    equipeEnriquecidaEdicaoAtiva,
    campistasEdicaoAtiva,
    movimentacoesEdicaoAtiva,
    resumoFinanceiro,
    resumoEquipes,
    alertasCriticos,
    fazerUpgradePlanoParoquia,
    cadastrarFrenteSaas,
    atualizarConfiguracoesEdicao,
    salvarEquipeConfig,
    removerEquipeConfig,
    restaurarEquipesPadrao,
    salvarModalidadeParoquia,
    selecionarEdicao,
    criarNovaEdicao,
    finalizarEdicao,
    buscarPessoaPorCpf,
    salvarPessoaNoBancoUnico,
    alocarServoNaEdicao,
    atualizarAlocacaoEquipe,
    cortarServoDaEdicao,
    registrarPresencaFormacao,
    registrarCampista,
    atualizarPagamentoCampista,
    adicionarMovimentacaoFinanceira,
    consultarInscricaoParaPagamento,
    registrarPagamentoOnline,
    atualizarConfigRecebimentoParoquia
  }
})