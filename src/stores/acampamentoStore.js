import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { EQUIPES_14, MODALIDADES, validarElegibilidade } from '@/domain/regrasAcampamento'
import { useAuthStore } from '@/stores/authStore'

const STORAGE_KEY = 'acampamento_saas_v3'

const dadosIniciais = {
  paroquias: [
    {
      id: 'par-rosario-pompeia',
      nome: 'Paróquia Nossa Senhora do Rosário',
      cidade: 'Pompeia/SP',
      diocese: 'Diocese de Marília',
    },
    {
      id: 'par-saobento-marilia',
      nome: 'Paróquia São Bento',
      cidade: 'Marília/SP',
      diocese: 'Diocese de Marília',
    },
  ],
  edicoes: [
    // ==================== PARÓQUIA N. SRA. DO ROSÁRIO - FRENTE FAC ====================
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
      nome: '11º Acampamento FAC (Histórico)',
      modalidade: 'FAC',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2025-10-23',
      dataFim: '2025-10-26',
      taxaCampista: 250.0,
      taxaEquipe: 140.0,
      status: 'ENCERRADO',
      encerradoEm: '2025-10-27T18:00:00',
      datasFormacoes: ['1ª Formação', '2ª Formação', '3ª Formação', 'Vivência'],
    },
    // ==================== PARÓQUIA N. SRA. DO ROSÁRIO - FRENTE JOAM ====================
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
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      datasFormacoes: ['1ª Formação', '2ª Formação', '3ª Formação', 'Vivência'],
    },
    // ==================== PARÓQUIA SÃO BENTO (OUTRO CLIENTE SAAS) ====================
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
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      datasFormacoes: ['1ª Formação', '2ª Formação', 'Vivência'],
    },
  ],
  // Banco Único de Servos (Compartilhado dentro da Paróquia)
  pessoas: [
    {
      id: 'srv-001',
      paroquiaId: 'par-rosario-pompeia',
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
      historicoEquipes: ['2x Manutenção', '1x Anjos'],
      talentos: 'Violão, Elétrica, Som',
      tokenAtualizacao: 'tok-lucas-001',
      lgpdAceito: true,
    },
    {
      id: 'srv-002',
      paroquiaId: 'par-rosario-pompeia',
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
      historicoEquipes: ['3x Anjos', '1x Saúde'],
      talentos: 'Canto, Primeiros Socorros',
      tokenAtualizacao: 'tok-mariana-002',
      lgpdAceito: true,
    },
    {
      id: 'srv-003',
      paroquiaId: 'par-rosario-pompeia',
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
      lgpdAceito: true,
    },
    {
      id: 'srv-004',
      paroquiaId: 'par-rosario-pompeia',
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
      historicoEquipes: ['4x Cozinha', '2x Pai e Mãe'],
      talentos: 'Culinária (Masterchef), Liderança',
      tokenAtualizacao: 'tok-carlos-004',
      lgpdAceito: true,
    },
    {
      id: 'srv-005',
      paroquiaId: 'par-rosario-pompeia',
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
      historicoEquipes: ['1x Logística'],
      talentos: 'Informática, Design',
      tokenAtualizacao: 'tok-gabriel-005',
      lgpdAceito: true,
    },
    {
      id: 'srv-sb-001',
      paroquiaId: 'par-saobento-marilia',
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
      historicoEquipes: ['3x Secretaria'],
      talentos: 'Gestão, Violão',
      tokenAtualizacao: 'tok-thiago-sb',
      lgpdAceito: true,
    },
  ],
  inscricoesEquipe: [
    // Equipe do 12º FAC (Visível apenas para Direção FAC)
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
    // Histórico do 11º FAC (Encerrado - Visível apenas para Direção FAC)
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
    // Equipe do 8º JOAM (Visível apenas para Direção JOAM)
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
      id: 'ie-joam-02',
      edicaoId: 'ed-joam-08',
      pessoaId: 'srv-004',
      equipeAlocada: 'PAI_E_MAE',
      funcao: 'COORDENADOR',
      servindoOutroAcampamento: false,
      qualOutroAcampamento: '',
      indisponibilidadeDatas: [],
      presencas: { '1ª Formação': 'P' },
      valorPago: 160.0,
    },
    // São Bento (Outro Tenant)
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
  ],
  // Cadastro Geral de Campistas (Compartilhado por Paróquia)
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
      autorizacaoAceita: true,
      valorPago: 250.0,
    },
    {
      id: 'cmp-joam-01',
      paroquiaId: 'par-rosario-pompeia',
      edicaoId: 'ed-joam-08',
      numeroInscricao: 1,
      nomeCompleto: 'Helena Martins Souza',
      cpf: '490.111.222-33',
      dataNascimento: '2006-03-12',
      sexo: 'F',
      nomePai: 'Antônio Souza',
      nomeMae: 'Lúcia Martins',
      telefoneResponsavel: '(14) 99811-4455',
      escola: 'UNIVEM - Direito',
      sacramentos: ['Batismo', '1ª Eucaristia', 'Crisma'],
      fezMirim: true,
      tamanhoCamiseta: 'P',
      familiarTrabalhando: '',
      possuiAlertaMedico: false,
      descricaoMedica: 'Nenhuma.',
      medicamentosContinuos: [],
      responsavelNome: 'Helena Martins Souza',
      responsavelRg: '41.222.333-4',
      autorizacaoAceita: true,
      valorPago: 280.0,
    },
    {
      id: 'cmp-sb-01',
      paroquiaId: 'par-saobento-marilia',
      edicaoId: 'ed-fac-sb-04',
      numeroInscricao: 1,
      nomeCompleto: 'Arthur Lima Vasconcelos',
      cpf: '510.999.888-77',
      dataNascimento: '2012-08-15',
      sexo: 'M',
      nomePai: 'Ricardo Vasconcelos',
      nomeMae: 'Camila Lima',
      telefoneResponsavel: '(14) 99222-1100',
      escola: 'Colégio Cristo Rei',
      sacramentos: ['Batismo', '1ª Eucaristia'],
      fezMirim: false,
      tamanhoCamiseta: 'M',
      familiarTrabalhando: '',
      possuiAlertaMedico: false,
      descricaoMedica: 'Nenhuma.',
      medicamentosContinuos: [],
      responsavelNome: 'Camila Lima',
      responsavelRg: '31.987.654-2',
      autorizacaoAceita: true,
      valorPago: 260.0,
    },
  ],
  movimentacoes: [
    {
      id: 'fin-01',
      edicaoId: 'ed-fac-12',
      data: '2026-07-05',
      tipo: 'ENTRADA',
      categoria: 'Doação / Patrocínio',
      equipe: 'SECRETARIA',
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
      equipe: 'CANTINA',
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
      equipe: 'MANUTENCAO',
      descricao: 'Fios elétricos, lâmpadas e lonas Terra Nova',
      formaPagamento: 'Cartão de Débito',
      valor: 485.5,
    },
    {
      id: 'fin-04',
      edicaoId: 'ed-fac-12',
      data: '2026-09-10',
      tipo: 'SAIDA',
      categoria: 'Alimentação / Cozinha',
      equipe: 'COZINHA',
      descricao: 'Compra antecipada de carnes e não-perecíveis',
      formaPagamento: 'Pix',
      valor: 1150.0,
    },
    {
      id: 'fin-joam-01',
      edicaoId: 'ed-joam-08',
      data: '2026-08-12',
      tipo: 'ENTRADA',
      categoria: 'Doação / Patrocínio',
      equipe: 'SECRETARIA',
      descricao: 'Patrocínio Comunidade JOAM',
      formaPagamento: 'Pix',
      valor: 950.0,
    },
  ],
}

export const useAcampamentoStore = defineStore('acampamento', () => {
  const authStore = useAuthStore()
  const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')

  const paroquias = ref(salvo?.paroquias || dadosIniciais.paroquias)
  const edicoes = ref(salvo?.edicoes || dadosIniciais.edicoes)
  const edicaoAtivaId = ref(salvo?.edicaoAtivaId || 'ed-fac-12')
  const pessoas = ref(salvo?.pessoas || dadosIniciais.pessoas)
  const inscricoesEquipe = ref(salvo?.inscricoesEquipe || dadosIniciais.inscricoesEquipe)
  const campistas = ref(salvo?.campistas || dadosIniciais.campistas)
  const movimentacoes = ref(salvo?.movimentacoes || dadosIniciais.movimentacoes)

  watch(
    [paroquias, edicoes, edicaoAtivaId, pessoas, inscricoesEquipe, campistas, movimentacoes],
    () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          paroquias: paroquias.value,
          edicoes: edicoes.value,
          edicaoAtivaId: edicaoAtivaId.value,
          pessoas: pessoas.value,
          inscricoesEquipe: inscricoesEquipe.value,
          campistas: campistas.value,
          movimentacoes: movimentacoes.value,
        })
      )
    },
    { deep: true }
  )

  // ==================== ISOLAMENTO POR PARÓQUIA + MODALIDADE ====================

  const paroquiaAtivaId = computed(() => authStore.paroquiaId || 'par-rosario-pompeia')
  const modalidadeLogada = computed(() => authStore.modalidadeAtiva || 'FAC')

  const paroquiaAtiva = computed(
    () => paroquias.value.find((p) => p.id === paroquiaAtivaId.value) || paroquias.value[0]
  )

  // Edições visíveis: apenas da mesma Paróquia E da mesma Modalidade da Direção logada
  const edicoesParoquiaAtiva = computed(() =>
    edicoes.value.filter(
      (e) => e.paroquiaId === paroquiaAtivaId.value && e.modalidade === modalidadeLogada.value
    )
  )

  const edicaoAtiva = computed(() => {
    const lista = edicoesParoquiaAtiva.value
    return lista.find((e) => e.id === edicaoAtivaId.value) || lista[0] || null
  })

  // Sincroniza a edição ativa sempre que trocar de Paróquia ou de Frente/Modalidade no login
  watch(
    [paroquiaAtivaId, modalidadeLogada],
    ([novaParoquia, novaModalidade]) => {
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

  // Banco Único de Servos: compartilhado em toda a Paróquia (para validar elegibilidade entre frentes)
  const pessoasParoquiaAtiva = computed(() =>
    pessoas.value.filter((p) => p.paroquiaId === paroquiaAtivaId.value)
  )

  // Cadastro Geral de Campistas: compartilhado em toda a Paróquia (exceção solicitada)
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

  // ==================== DADOS EXCLUSIVOS DA EDIÇÃO ATIVA ====================

  const equipeEnriquecidaEdicaoAtiva = computed(() => {
    const edicao = edicaoAtiva.value
    if (!edicao) return []

    const campistasDaEdicao = campistas.value.filter((c) => c.edicaoId === edicao.id)

    return inscricoesEquipe.value
      .filter((ie) => ie.edicaoId === edicao.id)
      .map((ie) => {
        const pessoa = pessoas.value.find((p) => p.id === ie.pessoaId) || {}
        const elegibilidade = validarElegibilidade(
          pessoa.modalidadeNivelMaximo,
          edicao.modalidade,
          pessoa.concluiuCasais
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
          estouroFaltas: faltasNaoJustificadas >= 2,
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
    return EQUIPES_14.map((eq) => {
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
          titulo: `Estouro de Faltas: ${m.pessoa.nomeCompleto}`,
          detalhe: `${m.faltasNaoJustificadas} faltas não justificadas nas formações.`,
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

  // ==================== ACTIONS ====================

  function selecionarEdicao(id) {
    edicaoAtivaId.value = id
  }

  function criarNovaEdicao(novaEdicao) {
    const id = `ed-${Date.now()}`
    edicoes.value.unshift({
      id,
      paroquiaId: paroquiaAtivaId.value,
      modalidade: modalidadeLogada.value, // Sempre vinculada à modalidade da Direção logada
      status: 'INSCRICOES_ABERTAS',
      encerradoEm: null,
      ...novaEdicao,
    })
    edicaoAtivaId.value = id
  }

  function finalizarEdicao(edicaoId, { promoverCampistasParaServos = true } = {}) {
    const edicao = edicoes.value.find((e) => e.id === edicaoId)
    if (!edicao || edicao.status === 'ENCERRADO') return

    const inscritosEdicao = inscricoesEquipe.value.filter(
      (ie) => ie.edicaoId === edicao.id && ie.equipeAlocada
    )

    inscritosEdicao.forEach((ie) => {
      const pessoa = pessoas.value.find((p) => p.id === ie.pessoaId)
      const nomeEq = EQUIPES_14.find((eq) => eq.codigo === ie.equipeAlocada)?.nome
      if (pessoa && nomeEq) {
        if (!pessoa.historicoEquipes) pessoa.historicoEquipes = []
        const registro = `${nomeEq} (${edicao.nome})`
        if (!pessoa.historicoEquipes.includes(registro)) {
          pessoa.historicoEquipes.push(registro)
        }
      }
    })

    if (promoverCampistasParaServos) {
      const campistasConcluintes = campistas.value.filter((c) => c.edicaoId === edicao.id)
      const nivelNovo = MODALIDADES[edicao.modalidade]?.nivel || 0

      campistasConcluintes.forEach((cmp) => {
        const cpfLimpo = (cmp.cpf || '').replace(/\D/g, '')
        const existente = cpfLimpo
          ? pessoas.value.find(
              (p) =>
                p.paroquiaId === edicao.paroquiaId &&
                (p.cpf || '').replace(/\D/g, '') === cpfLimpo
            )
          : pessoas.value.find(
              (p) =>
                p.paroquiaId === edicao.paroquiaId &&
                p.nomeCompleto.toLowerCase() === cmp.nomeCompleto.toLowerCase()
            )

        if (existente) {
          const nivelAtual = MODALIDADES[existente.modalidadeNivelMaximo]?.nivel || 0
          if (nivelNovo > nivelAtual) {
            existente.modalidadeNivelMaximo = edicao.modalidade
          }
          if (edicao.modalidade === 'ACAMPA_CASAIS') {
            existente.concluiuCasais = true
          }
        } else {
          pessoas.value.push({
            id: `srv-promo-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            paroquiaId: edicao.paroquiaId,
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
            lgpdAceito: true,
          })
        }
      })
    }

    edicao.status = 'ENCERRADO'
    edicao.encerradoEm = new Date().toISOString()
  }

  function buscarPessoaPorCpf(cpf, paroquiaEspecificaId = null) {
    const alvoParoquia = paroquiaEspecificaId || paroquiaAtivaId.value
    const limpo = (cpf || '').replace(/\D/g, '')
    if (!limpo) return null
    return (
      pessoas.value.find(
        (p) =>
          p.paroquiaId === alvoParoquia && (p.cpf || '').replace(/\D/g, '') === limpo
      ) || null
    )
  }

  function salvarPessoaNoBancoUnico(dadosPessoa) {
    const alvoParoquia = dadosPessoa.paroquiaId || paroquiaAtivaId.value
    const existente = dadosPessoa.id
      ? pessoas.value.find((p) => p.id === dadosPessoa.id)
      : buscarPessoaPorCpf(dadosPessoa.cpf, alvoParoquia)

    if (existente) {
      Object.assign(existente, dadosPessoa)
      return existente
    }

    const novo = {
      id: `srv-${Date.now()}`,
      paroquiaId: alvoParoquia,
      historicoEquipes: [],
      tokenAtualizacao: `tok-${Date.now()}`,
      ...dadosPessoa,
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

  return {
    paroquias,
    paroquiaAtivaId,
    paroquiaAtiva,
    modalidadeLogada,
    edicoes,
    edicoesParoquiaAtiva,
    edicaoAtivaId,
    edicaoAtiva,
    edicaoAtivaEncerrada,
    pessoas,
    pessoasParoquiaAtiva,
    inscricoesEquipe,
    campistas,
    campistasParoquiaAtiva,
    movimentacoes,
    equipeEnriquecidaEdicaoAtiva,
    campistasEdicaoAtiva,
    movimentacoesEdicaoAtiva,
    resumoFinanceiro,
    resumoEquipes,
    alertasCriticos,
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
  }
})