import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { EQUIPES_14, validarElegibilidade } from '@/domain/regrasAcampamento'

const STORAGE_KEY = 'acampamento_gestao_v1'

const dadosIniciais = {
  edicoes: [
    {
      id: 'ed-fac-12',
      nome: '12º Acampamento FAC',
      modalidade: 'FAC',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2026-10-15',
      dataFim: '2026-10-18',
      taxaCampista: 250.0,
      taxaEquipe: 150.0,
      status: 'INSCRICOES_ABERTAS',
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
      id: 'ed-joam-08',
      nome: '8º Acampamento JOAM',
      modalidade: 'JOAM',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2026-11-19',
      dataFim: '2026-11-22',
      taxaCampista: 280.0,
      taxaEquipe: 160.0,
      status: 'PLANEJAMENTO',
      datasFormacoes: ['1ª Formação', '2ª Formação', '3ª Formação', 'Vivência'],
    },
    {
      id: 'ed-mirim-06',
      nome: '6º Acampamento Mirim',
      modalidade: 'MIRIM',
      localEvento: 'Terra Nova - Pompeia/SP',
      dataInicio: '2026-09-10',
      dataFim: '2026-09-13',
      taxaCampista: 200.0,
      taxaEquipe: 120.0,
      status: 'INSCRICOES_ABERTAS',
      datasFormacoes: ['1ª Formação', '2ª Formação', 'Vivência'],
    },
  ],
pessoas: [
    {
      id: 'srv-001',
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
      equipeAlocada: 'COMUNICACAO',
      funcao: 'SERVO',
      servindoOutroAcampamento: true,
      qualOutroAcampamento: '8º JOAM',
      indisponibilidadeDatas: ['2ª Formação (25/Jul)'],
      presencas: { '1ª Formação': 'P', '2ª Formação (25/Jul)': 'F', 'Igreja Viva (01/Ago)': 'P' },
      valorPago: 75.0,
    },
  ],
  campistas: [
    {
      id: 'cmp-01',
      edicaoId: 'ed-fac-12',
      numeroInscricao: 1,
      nomeCompleto: 'Matheus Henrique Mendes',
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
      edicaoId: 'ed-fac-12',
      numeroInscricao: 2,
      nomeCompleto: 'Sofia Oliveira Andrade',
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
      id: 'cmp-03',
      edicaoId: 'ed-fac-12',
      numeroInscricao: 3,
      nomeCompleto: 'Enzo Gabriel Costa',
      dataNascimento: '2012-02-25',
      sexo: 'M',
      nomePai: 'Roberto Costa',
      nomeMae: 'Cláudia Costa',
      telefoneResponsavel: '(14) 99621-3300',
      escola: 'EE 1º de Maio - 9º Ano',
      sacramentos: ['Batismo', '1ª Eucaristia'],
      fezMirim: false,
      tamanhoCamiseta: 'G',
      familiarTrabalhando: '',
      possuiAlertaMedico: false,
      descricaoMedica: 'Nenhuma.',
      medicamentosContinuos: [],
      responsavelNome: 'Roberto Costa',
      responsavelRg: '29.112.334-1',
      autorizacaoAceita: true,
      valorPago: 125.0,
    },
    {
      id: 'cmp-04',
      edicaoId: 'ed-fac-12',
      numeroInscricao: 4,
      nomeCompleto: 'Davi Lucas Pereira',
      dataNascimento: '2012-06-02',
      sexo: 'M',
      nomePai: 'Marcos Pereira',
      nomeMae: 'Ana Pereira',
      telefoneResponsavel: '(14) 99767-7700',
      escola: 'Colégio Shunji Nishimura - 9º Ano',
      sacramentos: ['Batismo'],
      fezMirim: false,
      tamanhoCamiseta: 'M',
      familiarTrabalhando: '',
      possuiAlertaMedico: false,
      descricaoMedica: 'Paracetamol para dor de cabeça.',
      medicamentosContinuos: [],
      responsavelNome: 'Marcos Pereira',
      responsavelRg: '30.554.221-8',
      autorizacaoAceita: true,
      valorPago: 0.0,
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
  ],
}

export const useAcampamentoStore = defineStore('acampamento', () => {
  const salvo = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')

  const edicoes = ref(salvo?.edicoes || dadosIniciais.edicoes)
  const edicaoAtivaId = ref(salvo?.edicaoAtivaId || 'ed-fac-12')
  const pessoas = ref(salvo?.pessoas || dadosIniciais.pessoas)
  const inscricoesEquipe = ref(salvo?.inscricoesEquipe || dadosIniciais.inscricoesEquipe)
  const campistas = ref(salvo?.campistas || dadosIniciais.campistas)
  const movimentacoes = ref(salvo?.movimentacoes || dadosIniciais.movimentacoes)

  watch(
    [edicoes, edicaoAtivaId, pessoas, inscricoesEquipe, campistas, movimentacoes],
    () => {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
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

  const edicaoAtiva = computed(
    () => edicoes.value.find((e) => e.id === edicaoAtivaId.value) || edicoes.value[0]
  )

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

  const movimentacoesEdicaoAtiva = computed(() =>
    movimentacoes.value.filter((m) => m.edicaoId === edicaoAtivaId.value)
  )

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
    edicoes.value.push({ id, ...novaEdicao })
    edicaoAtivaId.value = id
  }

  function buscarPessoaPorCpf(cpf) {
    const limpo = (cpf || '').replace(/\D/g, '')
    return pessoas.value.find((p) => (p.cpf || '').replace(/\D/g, '') === limpo) || null
  }

  function salvarPessoaNoBancoUnico(dadosPessoa) {
    const existente = dadosPessoa.id
      ? pessoas.value.find((p) => p.id === dadosPessoa.id)
      : buscarPessoaPorCpf(dadosPessoa.cpf)

    if (existente) {
      Object.assign(existente, dadosPessoa)
      return existente
    }

    const novo = {
      id: `srv-${Date.now()}`,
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
    const alvoEdicaoId = edicaoId || edicaoAtivaId.value
    const jaInscrito = inscricoesEquipe.value.find(
      (ie) => ie.edicaoId === alvoEdicaoId && ie.pessoaId === pessoaId
    )
    if (jaInscrito) {
      if (equipeAlocada !== undefined) {
        jaInscrito.equipeAlocada = equipeAlocada
      }
      if (funcao) {
        jaInscrito.funcao = funcao
      }
      jaInscrito.servindoOutroAcampamento = servindoOutroAcampamento
      jaInscrito.qualOutroAcampamento = qualOutroAcampamento
      return jaInscrito
    }

    const novaInscricao = {
      id: `ie-${Date.now()}`,
      edicaoId: alvoEdicaoId,
      pessoaId,
      equipeAlocada, // null = inscrito na edição, aguardando divisão nas 14 equipes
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

  /**
   * Corta o servo da edição atual do acampamento,
   * mantendo seu cadastro intacto no Banco Único de Servos (pessoas).
   */
  function cortarServoDaEdicao(inscricaoId) {
    const index = inscricoesEquipe.value.findIndex((ie) => ie.id === inscricaoId)
    if (index !== -1) {
      inscricoesEquipe.value.splice(index, 1)
    }
  }

  function atualizarAlocacaoEquipe(inscricaoId, campos) {
    const item = inscricoesEquipe.value.find((ie) => ie.id === inscricaoId)
    if (item) {
      Object.assign(item, campos)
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
    const alvoEdicaoId = dadosCampista.edicaoId || edicaoAtivaId.value
    const totalEdicao = campistas.value.filter((c) => c.edicaoId === alvoEdicaoId).length
    const novo = {
      id: `cmp-${Date.now()}`,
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
    movimentacoes.value.unshift({
      id: `fin-${Date.now()}`,
      edicaoId: edicaoAtivaId.value,
      ...mov,
      valor: Number(mov.valor),
    })
  }

  function resetarDadosDemonstracao() {
    localStorage.removeItem(STORAGE_KEY)
    window.location.reload()
  }

  return {
    edicoes,
    edicaoAtivaId,
    edicaoAtiva,
    pessoas,
    inscricoesEquipe,
    campistas,
    movimentacoes,
    equipeEnriquecidaEdicaoAtiva,
    campistasEdicaoAtiva,
    movimentacoesEdicaoAtiva,
    resumoFinanceiro,
    resumoEquipes,
    alertasCriticos,
    selecionarEdicao,
    criarNovaEdicao,
    buscarPessoaPorCpf,
    salvarPessoaNoBancoUnico,
    alocarServoNaEdicao,
    atualizarAlocacaoEquipe,
    registrarPresencaFormacao,
    registrarCampista,
    atualizarPagamentoCampista,
    adicionarMovimentacaoFinanceira,
    resetarDadosDemonstracao,
  }
})