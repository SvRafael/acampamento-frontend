<template>
  <div>
    <!-- Cabeçalho -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Equipe de Trabalho — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Modalidade: <strong>{{ acampaStore.edicaoAtiva?.modalidade }}</strong> •
          Taxa Equipe: <strong>{{ formatarMoeda(taxaEquipeEdicao) }}</strong>
        </p>
      </v-col>

      <v-col v-if="!acampaStore.edicaoAtivaEncerrada" cols="12" md="5" class="d-flex flex-wrap justify-md-end ga-2">
        <v-btn
          color="secondary"
          variant="outlined"
          prepend-icon="mdi-qrcode"
          @click="copiarLinkGeralPagamento"
        >
          Link Pagamento (Grupo)
        </v-btn>

        <v-btn
          color="primary"
          prepend-icon="mdi-account-plus"
          @click="abrirModalAdicionar"
        >
          Adicionar do Banco Geral
        </v-btn>
      </v-col>
    </v-row>

    

    <!-- Cards de Resumo da Equipe da Edição -->
    <v-row class="mb-4">
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #1E3A8A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">TOTAL NA EDIÇÃO</div>
          <div class="text-h5 font-weight-bold text-primary mt-1">
            {{ servosDaEdicao.length }} servos
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #D97706;">
          <div class="text-caption font-weight-bold text-medium-emphasis">AGUARDANDO DIVISÃO</div>
          <div class="text-h5 font-weight-bold text-warning mt-1">
            {{ totalSemEquipe }} sem equipe
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #16A34A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">PAGAMENTO COMPLETO</div>
          <div class="text-h5 font-weight-bold text-success mt-1">
            {{ totalPagosCompletos }} quitados
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #DC2626;">
          <div class="text-caption font-weight-bold text-medium-emphasis">PARCIAL / PENDENTE</div>
          <div class="text-h5 font-weight-bold text-error mt-1">
            {{ totalComPendenciaFinanceira }} em aberto
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Filtros -->
    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="5">
          <v-text-field
            v-model="busca"
            label="Buscar por nome, CPF, talento ou equipe..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" sm="6" md="4">
          <v-select
            v-model="filtroAlocacao"
            :items="[
              { title: 'Todos os Inscritos na Edição', value: 'TODOS' },
              { title: 'Aguardando Divisão (Sem Equipe)', value: 'SEM_EQUIPE' },
              { title: 'Já Alocados em uma Equipe', value: 'ALOCADOS' },
            ]"
            label="Situação na Divisão"
            hide-details
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filtroPagamento"
            :items="[
              { title: 'Todos os Pagamentos', value: 'TODOS' },
              { title: 'Pagamento Completo', value: 'PAGO' },
              { title: 'Pagamento Parcial', value: 'PARCIAL' },
              { title: 'Pendente (R$ 0,00)', value: 'PENDENTE' },
            ]"
            label="Situação Financeira"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Tabela da Equipe de Trabalho da Edição -->
    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Servo</th>
            <th class="text-white text-center">Elegibilidade</th>
            <th class="text-white text-center">Equipe na Edição</th>
            <th class="text-white">Talentos & Histórico</th>
            <th class="text-white text-center">Valor Pago & Situação</th>
            <th class="text-white text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="servosFiltrados.length === 0">
            <td colspan="6" class="text-center py-6 text-medium-emphasis">
              Nenhum servo encontrado para os filtros selecionados.
            </td>
          </tr>

          <tr
            v-for="membro in servosFiltrados"
            :key="membro.id"
            style="cursor: pointer;"
            @click="abrirFichaServo(membro)"
          >
            <td>
              <div class="font-weight-bold text-secondary">{{ membro.pessoa.nomeCompleto }}</div>
              <div class="text-caption text-medium-emphasis">
                {{ membro.pessoa.whatsapp }} • CPF: {{ membro.pessoa.cpf }}
              </div>
              <div class="d-flex flex-wrap ga-1 mt-1">
                <v-chip
                  v-if="membro.temFilhoCampista"
                  size="x-small"
                  color="error"
                  variant="tonal"
                >
                  Filho(a) Campista
                </v-chip>
                <v-chip
                  v-if="membro.servindoOutroAcampamento"
                  size="x-small"
                  color="warning"
                  variant="tonal"
                >
                  Serve no {{ membro.qualOutroAcampamento || 'Outro Acamp.' }}
                </v-chip>
              </div>
            </td>

            <td class="text-center">
              <v-chip
                size="small"
                :color="membro.elegibilidade.apto ? 'success' : 'error'"
                variant="flat"
                class="font-weight-bold"
              >
                {{ membro.pessoa.modalidadeNivelMaximo }}
              </v-chip>
              <div v-if="!membro.elegibilidade.apto" class="text-caption text-error mt-1">
                Nível insuficiente
              </div>
            </td>

            <td class="text-center">
              <v-chip
                v-if="membro.equipeAlocada"
                size="small"
                color="primary"
                variant="tonal"
                class="font-weight-bold"
              >
                {{ nomeEquipe(membro.equipeAlocada) }}
                <span v-if="membro.funcao === 'COORDENADOR'"> (COORD)</span>
              </v-chip>
              <v-chip
                v-else
                size="small"
                color="warning"
                variant="outlined"
                class="font-weight-bold"
              >
                Aguardando Divisão
              </v-chip>
            </td>

            <td>
              <div class="text-body-2">{{ membro.pessoa.talentos || '-' }}</div>
              <div class="d-flex flex-wrap ga-1 mt-1">
                <v-chip
                  v-for="h in membro.pessoa.historicoEquipes || []"
                  :key="h"
                  size="x-small"
                  color="secondary"
                  variant="outlined"
                >
                  {{ h }}
                </v-chip>
              </div>
            </td>

            <!-- Coluna Valor Pago & Situação -->
            <td class="text-center">
              <div class="font-weight-bold text-body-2 text-secondary">
                {{ formatarMoeda(membro.valorPago) }}
                <span class="text-caption text-medium-emphasis">
                  / {{ formatarMoeda(taxaEquipeEdicao) }}
                </span>
              </div>
              <v-chip
                size="x-small"
                :color="corStatusPagamento(membro.statusPagamento)"
                variant="flat"
                class="font-weight-bold mt-1"
              >
                {{ labelStatusPagamento(membro.statusPagamento) }}
              </v-chip>
            </td>

            <td class="text-center" @click.stop>
              <v-btn
                v-if="!acampaStore.edicaoAtivaEncerrada && membro.statusPagamento !== 'PAGO'"
                size="small"
                color="success"
                variant="tonal"
                icon="mdi-cash-fast"
                title="Copiar link individual de pagamento (WhatsApp)"
                class="mr-1"
                @click="copiarLinkPagamentoServo(membro.pessoa)"
              />

              <v-btn
                size="small"
                color="primary"
                variant="tonal"
                prepend-icon="mdi-account-details"
                class="mr-1"
                @click="abrirFichaServo(membro)"
              >
                Ficha / Remanejar
              </v-btn>

              <v-btn
                v-if="!acampaStore.edicaoAtivaEncerrada"
                size="small"
                color="error"
                variant="text"
                icon="mdi-account-remove"
                title="Cortar desta edição (mantém no Banco Geral)"
                @click="confirmarCorte(membro)"
              />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal 1: Adicionar Servo do Banco Geral para a Equipe de Trabalho da Edição -->
    <v-dialog v-model="dialogAdicionar" max-width="600">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          Adicionar à Equipe de Trabalho ({{ acampaStore.edicaoAtiva?.nome }})
        </v-card-title>
        <v-card-subtitle>
          Busque no Banco Geral da Paróquia. Você pode já definir a equipe ou deixar para dividir depois.
        </v-card-subtitle>

        <v-card-text class="mt-3">
            <v-autocomplete
                v-model="novoMembro.pessoaId"
                :items="opcoesBancoGeral"
                item-title="tituloAutocomplete"
                item-value="id"
                :item-props="(item) => ({ disabled: item.jaNaEdicao })"
                label="Pesquisar Servo no Banco Geral *"
                prepend-inner-icon="mdi-account-search"
                no-data-text="Nenhum servo encontrado no Banco Geral desta paróquia"
                class="mb-2"
            />

          <div v-if="pessoaPreview" class="mb-3">
            <v-alert
              :type="elegibilidadePreview.apto ? 'success' : 'error'"
              variant="tonal"
              density="compact"
              class="mb-2"
            >
              <strong>{{ elegibilidadePreview.apto ? 'Elegível:' : 'Atenção:' }}</strong>
              {{ elegibilidadePreview.motivo }}
            </v-alert>

            <v-card variant="outlined" class="pa-3 bg-background text-caption">
              <div><strong>Talentos:</strong> {{ pessoaPreview.talentos || 'Não informado' }}</div>
              <div>
                <strong>Histórico:</strong>
                {{ (pessoaPreview.historicoEquipes || []).join(', ') || '1º Servir' }}
              </div>
            </v-card>
          </div>

          <v-row>
            <v-col cols="12" sm="7">
              <v-select
                v-model="novoMembro.equipeAlocada"
                :items="opcoesEquipeComAguardando"
                item-title="nome"
                item-value="codigo"
                label="Equipe (Opcional agora)"
              />
            </v-col>
            <v-col cols="12" sm="5">
              <v-select
                v-model="novoMembro.funcao"
                :items="[
                  { title: 'Servo', value: 'SERVO' },
                  { title: 'Coordenador', value: 'COORDENADOR' },
                ]"
                label="Função"
              />
            </v-col>
          </v-row>

          <v-switch
            v-model="novoMembro.servindoOutroAcampamento"
            label="Está servindo em outro acampamento no momento?"
            color="warning"
            hide-details
          />
          <v-text-field
            v-if="novoMembro.servindoOutroAcampamento"
            v-model="novoMembro.qualOutroAcampamento"
            label="Qual acampamento?"
            class="mt-2"
          />
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogAdicionar = false">Cancelar</v-btn>
          <v-btn
            color="primary"
            :disabled="!novoMembro.pessoaId"
            @click="salvarAdicao"
          >
            Adicionar à Edição
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Modal 2: Ficha Completa do Servo + Remanejamento de Equipe + Pagamento -->
    <ModalFichaServoEdicao
      v-model="dialogFichaServo"
      :membro="membroSelecionado"
      :taxa-integral="taxaEquipeEdicao"
      :somente-leitura="acampaStore.edicaoAtivaEncerrada"
      @salvar="salvarEdicaoFicha"
      @cortar="confirmarCorte"
      @copiar-link="copiarLinkAtualizacao"
    />

    <!-- Modal 3: Confirmar Corte da Edição -->
    <v-dialog v-model="dialogCortar" max-width="480">
      <v-card v-if="membroParaCortar" class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-error d-flex align-center">
          <v-icon icon="mdi-account-remove" class="mr-2" />
          Cortar Servo da Edição
        </v-card-title>
        <v-card-text class="mt-2">
          Deseja remover <strong>{{ membroParaCortar.pessoa.nomeCompleto }}</strong> da equipe de trabalho do
          <strong>{{ acampaStore.edicaoAtiva?.nome }}</strong>?
          <v-alert type="info" variant="tonal" density="compact" class="mt-3">
            O cadastro e o histórico desta pessoa <strong>continuarão salvos no Banco Geral</strong> para futuros acampamentos.
          </v-alert>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogCortar = false">Cancelar</v-btn>
          <v-btn color="error" variant="flat" @click="executarCorte">
            Confirmar Corte
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="primary" timeout="3500">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { EQUIPES_14, validarElegibilidade } from '@/domain/regrasAcampamento'
import ModalFichaServoEdicao from '@/components/ModalFichaServoEdicao.vue'

const acampaStore = useAcampamentoStore()

const busca = ref('')
const filtroAlocacao = ref('TODOS')
const filtroPagamento = ref('TODOS')

const taxaEquipeEdicao = computed(() => Number(acampaStore.edicaoAtiva?.taxaEquipe || 0))

const opcoesEquipeComAguardando = [
  { codigo: null, nome: 'Definir depois (Aguardando Divisão)' },
  ...EQUIPES_14.map((e) => ({ codigo: e.codigo, nome: e.nome })),
]

const servosDaEdicao = computed(() => acampaStore.equipeEnriquecidaEdicaoAtiva)

const totalSemEquipe = computed(
  () => servosDaEdicao.value.filter((m) => !m.equipeAlocada).length
)

const totalPagosCompletos = computed(
  () => servosDaEdicao.value.filter((m) => m.statusPagamento === 'PAGO').length
)

const totalComPendenciaFinanceira = computed(
  () => servosDaEdicao.value.filter((m) => m.statusPagamento !== 'PAGO').length
)

const servosFiltrados = computed(() => {
  const termo = (busca.value || '').toLowerCase().trim()
  return servosDaEdicao.value.filter((m) => {
    if (filtroAlocacao.value === 'SEM_EQUIPE' && m.equipeAlocada) return false
    if (filtroAlocacao.value === 'ALOCADOS' && !m.equipeAlocada) return false
    if (filtroPagamento.value !== 'TODOS' && m.statusPagamento !== filtroPagamento.value) return false

    if (termo) {
      const texto = [
        m.pessoa.nomeCompleto,
        m.pessoa.cpf,
        m.pessoa.talentos,
        nomeEquipe(m.equipeAlocada),
      ]
        .join(' ')
        .toLowerCase()
      if (!texto.includes(termo)) return false
    }
    return true
  })
})

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function nomeEquipe(codigo) {
  return EQUIPES_14.find((e) => e.codigo === codigo)?.nome || ''
}

function corStatusPagamento(status) {
  if (status === 'PAGO') return 'success'
  if (status === 'PARCIAL') return 'warning'
  return 'error'
}

function labelStatusPagamento(status) {
  if (status === 'PAGO') return 'Pagamento Completo'
  if (status === 'PARCIAL') return 'Pagamento Parcial'
  return 'Pendente'
}

// Adicionar do Banco Geral
const dialogAdicionar = ref(false)
const novoMembro = ref({
  pessoaId: null,
  equipeAlocada: null,
  funcao: 'SERVO',
  servindoOutroAcampamento: false,
  qualOutroAcampamento: '',
})

const opcoesBancoGeral = computed(() => {
  const idsJaNaEdicao = new Set(acampaStore.equipeEnriquecidaEdicaoAtiva.map((m) => m.pessoaId))
  return acampaStore.pessoasParoquiaAtiva.map((p) => {
    const jaNaEdicao = idsJaNaEdicao.has(p.id)
    return {
      ...p,
      jaNaEdicao,
      tituloAutocomplete: `${p.nomeCompleto} (${p.cpf}) — Fez ${p.modalidadeNivelMaximo}${
        jaNaEdicao ? ' [Já está nesta edição]' : ''
      }`,
    }
  })
})

const pessoaPreview = computed(
  () => acampaStore.pessoasParoquiaAtiva.find((p) => p.id === novoMembro.value.pessoaId) || null
)

const elegibilidadePreview = computed(() => {
  if (!pessoaPreview.value) return { apto: true, motivo: '' }
  return validarElegibilidade(
    pessoaPreview.value.modalidadeNivelMaximo,
    acampaStore.edicaoAtiva?.modalidade,
    pessoaPreview.value.concluiuCasais
  )
})

function abrirModalAdicionar() {
  novoMembro.value = {
    pessoaId: null,
    equipeAlocada: null,
    funcao: 'SERVO',
    servindoOutroAcampamento: false,
    qualOutroAcampamento: '',
  }
  dialogAdicionar.value = true
}

function salvarAdicao() {
  acampaStore.alocarServoNaEdicao({
    edicaoId: acampaStore.edicaoAtiva?.id,
    ...novoMembro.value,
  })
  dialogAdicionar.value = false
  textoSnackbar.value = 'Servo adicionado à Equipe de Trabalho da edição!'
  snackbar.value = true
}

// Modal Ficha Completa & Remanejamento
const dialogFichaServo = ref(false)
const membroSelecionado = ref(null)

function abrirFichaServo(membro) {
  membroSelecionado.value = membro
  dialogFichaServo.value = true
}

function salvarEdicaoFicha({ inscricaoId, campos }) {
  acampaStore.atualizarAlocacaoEquipe(inscricaoId, campos)
  dialogFichaServo.value = false
  textoSnackbar.value = 'Dados e remanejamento atualizados com sucesso!'
  snackbar.value = true
}

// Cortar da Edição
const dialogCortar = ref(false)
const membroParaCortar = ref(null)

function confirmarCorte(membro) {
  dialogFichaServo.value = false
  membroParaCortar.value = membro
  dialogCortar.value = true
}

function executarCorte() {
  if (!membroParaCortar.value) return
  const nome = membroParaCortar.value.pessoa.nomeCompleto
  acampaStore.cortarServoDaEdicao(membroParaCortar.value.id)
  dialogCortar.value = false
  textoSnackbar.value = `${nome} foi cortado(a) desta edição e permanece salvo(a) no Banco Geral.`
  snackbar.value = true
}

const snackbar = ref(false)
const textoSnackbar = ref('')

function copiarLinkAtualizacao(pessoa) {
  const url = `${window.location.origin}/inscricao/equipe/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = `Link pré-preenchido de ${pessoa.nomeCompleto} copiado!`
  snackbar.value = true
}

function copiarLinkGeralPagamento() {
  const url = `${window.location.origin}/pagamento/${acampaStore.edicaoAtiva?.id}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = 'Link geral de pagamento (consulta por CPF) copiado!'
  snackbar.value = true
}

function copiarLinkPagamentoServo(pessoa) {
  const url = `${window.location.origin}/pagamento/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = `Link de pagamento de ${pessoa.nomeCompleto} copiado!`
  snackbar.value = true
}
</script>