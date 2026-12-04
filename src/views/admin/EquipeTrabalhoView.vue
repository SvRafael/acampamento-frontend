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
          Gerencie todos os servos confirmados nesta edição antes ou depois da divisão das equipes.
        </p>
      </v-col>

      <v-col cols="12" md="5" class="d-flex flex-wrap justify-md-end ga-2">
        <v-btn
          v-if="authStore.isDirecao"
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
      <v-col cols="12" sm="4">
        <v-card class="pa-4" style="border-left: 4px solid #1E3A8A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">TOTAL NA EDIÇÃO</div>
          <div class="text-h5 font-weight-bold text-primary mt-1">
            {{ servosDaEdicao.length }} servos
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="4">
        <v-card class="pa-4" style="border-left: 4px solid #D97706;">
          <div class="text-caption font-weight-bold text-medium-emphasis">AGUARDANDO DIVISÃO</div>
          <div class="text-h5 font-weight-bold text-warning mt-1">
            {{ totalSemEquipe }} sem equipe
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="4">
        <v-card class="pa-4" style="border-left: 4px solid #16A34A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">JÁ ALOCADOS NAS 14 EQUIPES</div>
          <div class="text-h5 font-weight-bold text-success mt-1">
            {{ totalAlocados }} alocados
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Filtros -->
    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field
            v-model="busca"
            label="Buscar por nome, CPF, talento ou equipe..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" md="6">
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
            <th v-if="authStore.isDirecao" class="text-white text-center">Taxa Equipe</th>
            <th v-if="authStore.isDirecao" class="text-white text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="servosFiltrados.length === 0">
            <td :colspan="authStore.isDirecao ? 6 : 4" class="text-center py-6 text-medium-emphasis">
              Nenhum servo encontrado para os filtros selecionados.
            </td>
          </tr>

          <tr v-for="membro in servosFiltrados" :key="membro.id">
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

            <td v-if="authStore.isDirecao" class="text-center">
              <v-chip
                size="small"
                :color="membro.statusPagamento === 'PAGO' ? 'success' : membro.statusPagamento === 'PARCIAL' ? 'warning' : 'error'"
                variant="tonal"
              >
                {{ membro.statusPagamento }} (R$ {{ Number(membro.valorPago || 0).toFixed(2) }})
              </v-chip>
            </td>

            <td v-if="authStore.isDirecao" class="text-center">
              <v-btn
                size="small"
                color="primary"
                variant="tonal"
                icon="mdi-pencil"
                title="Editar equipe ou pagamento"
                class="mr-1"
                @click="abrirModalEditar(membro)"
              />
              <v-btn
                size="small"
                color="error"
                variant="tonal"
                prepend-icon="mdi-account-remove"
                title="Cortar desta edição (mantém no Banco Geral)"
                @click="confirmarCorte(membro)"
              >
                Cortar
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal: Adicionar Servo do Banco Geral para a Equipe de Trabalho da Edição -->
    <v-dialog v-model="dialogAdicionar" max-width="600">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          Adicionar à Equipe de Trabalho ({{ acampaStore.edicaoAtiva?.nome }})
        </v-card-title>
        <v-card-subtitle>
          Busque no Banco Geral. Você pode já definir a equipe ou deixar para dividir depois.
        </v-card-subtitle>

        <v-card-text class="mt-3">
          <v-autocomplete
            v-model="novoMembro.pessoaId"
            :items="pessoasDisponiveisParaAdicionar"
            :item-title="(p) => `${p.nomeCompleto} (${p.cpf}) — Fez ${p.modalidadeNivelMaximo}`"
            item-value="id"
            label="Pesquisar Servo no Banco Geral *"
            prepend-inner-icon="mdi-account-search"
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

    <!-- Modal: Editar Alocação / Pagamento -->
    <v-dialog v-model="dialogEditar" max-width="520">
      <v-card v-if="membroEditando" class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          {{ membroEditando.pessoa.nomeCompleto }}
        </v-card-title>
        <v-card-text class="mt-2">
          <v-select
            v-model="membroEditando.equipeAlocada"
            :items="opcoesEquipeComAguardando"
            item-title="nome"
            item-value="codigo"
            label="Equipe Alocada"
            class="mb-2"
          />
          <v-select
            v-model="membroEditando.funcao"
            :items="[
              { title: 'Servo', value: 'SERVO' },
              { title: 'Coordenador', value: 'COORDENADOR' },
            ]"
            label="Função"
            class="mb-2"
          />
          <v-text-field
            v-model.number="membroEditando.valorPago"
            label="Valor Pago (R$)"
            type="number"
            prefix="R$"
          />
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogEditar = false">Cancelar</v-btn>
          <v-btn color="primary" @click="salvarEdicao">Salvar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Modal: Confirmar Corte da Edição -->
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

    <v-snackbar v-model="snackbar" color="primary" timeout="3000">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { EQUIPES_14, validarElegibilidade } from '@/domain/regrasAcampamento'

const authStore = useAuthStore()
const acampaStore = useAcampamentoStore()

const busca = ref('')
const filtroAlocacao = ref('TODOS')

const opcoesEquipeComAguardando = [
  { codigo: null, nome: 'Definir depois (Aguardando Divisão)' },
  ...EQUIPES_14.map((e) => ({ codigo: e.codigo, nome: e.nome })),
]

const servosDaEdicao = computed(() => {
  if (authStore.isCoordenacao) {
    return acampaStore.equipeEnriquecidaEdicaoAtiva.filter(
      (m) => m.equipeAlocada === authStore.usuario?.equipeCoordenada
    )
  }
  return acampaStore.equipeEnriquecidaEdicaoAtiva
})

const totalSemEquipe = computed(
  () => servosDaEdicao.value.filter((m) => !m.equipeAlocada).length
)

const totalAlocados = computed(
  () => servosDaEdicao.value.filter((m) => Boolean(m.equipeAlocada)).length
)

const servosFiltrados = computed(() => {
  const termo = (busca.value || '').toLowerCase().trim()
  return servosDaEdicao.value.filter((m) => {
    if (filtroAlocacao.value === 'SEM_EQUIPE' && m.equipeAlocada) return false
    if (filtroAlocacao.value === 'ALOCADOS' && !m.equipeAlocada) return false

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

function nomeEquipe(codigo) {
  return EQUIPES_14.find((e) => e.codigo === codigo)?.nome || ''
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

const pessoasDisponiveisParaAdicionar = computed(() => {
  const idsJaNaEdicao = new Set(acampaStore.equipeEnriquecidaEdicaoAtiva.map((m) => m.pessoaId))
  return acampaStore.pessoas.filter((p) => !idsJaNaEdicao.has(p.id))
})

const pessoaPreview = computed(
  () => acampaStore.pessoas.find((p) => p.id === novoMembro.value.pessoaId) || null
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
    edicaoId: acampaStore.edicaoAtivaId,
    ...novoMembro.value,
  })
  dialogAdicionar.value = false
  textoSnackbar.value = 'Servo adicionado à Equipe de Trabalho da edição!'
  snackbar.value = true
}

// Editar
const dialogEditar = ref(false)
const membroEditando = ref(null)

function abrirModalEditar(membro) {
  membroEditando.value = { ...membro }
  dialogEditar.value = true
}

function salvarEdicao() {
  acampaStore.atualizarAlocacaoEquipe(membroEditando.value.id, {
    equipeAlocada: membroEditando.value.equipeAlocada,
    funcao: membroEditando.value.funcao,
    valorPago: Number(membroEditando.value.valorPago || 0),
  })
  dialogEditar.value = false
  textoSnackbar.value = 'Registro atualizado!'
  snackbar.value = true
}

// Cortar da Edição
const dialogCortar = ref(false)
const membroParaCortar = ref(null)

function confirmarCorte(membro) {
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
</script>