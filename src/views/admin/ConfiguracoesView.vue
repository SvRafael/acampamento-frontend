<template>
  <div>
    <!-- Cabeçalho -->
    <v-row class="mb-4" align="center">
      <v-col cols="12">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Configurações — {{ acampaStore.paroquiaAtiva?.nome }} ({{ acampaStore.modalidadeLogada }})
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Personalize as regras da sua edição, equipes de trabalho, datas de formação, limite de faltas e pré-requisitos da sua frente.
        </p>
      </v-col>
    </v-row>

    <v-card>
      <v-tabs v-model="abaAtiva" bg-color="secondary" color="white" slider-color="blue-lighten-2">
        <v-tab value="edicao" prepend-icon="mdi-tune">
          Edição, Taxas & Formações
        </v-tab>
        <v-tab value="equipes" prepend-icon="mdi-account-group">
          Equipes de Trabalho ({{ acampaStore.equipesFrenteAtiva.length }})
        </v-tab>
        <v-tab value="modalidades" prepend-icon="mdi-tent">
          Frentes da Paróquia ({{ acampaStore.modalidadesParoquiaAtiva.length }})
        </v-tab>
      </v-tabs>

      <v-window v-model="abaAtiva" class="pa-5">
        <!-- ==================== ABA 1: EDIÇÃO, TAXAS, FALTAS E FORMAÇÕES ==================== -->
        <v-window-item value="edicao">
          <v-alert
            v-if="!acampaStore.edicaoAtiva"
            type="warning"
            variant="tonal"
          >
            Crie uma edição primeiro usando o botão <strong>+</strong> na barra superior para configurar taxas e datas de formação.
          </v-alert>

          <div v-else>
            <v-row>
              <v-col cols="12" lg="6">
                <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
                  Parâmetros Gerais da Edição ({{ acampaStore.edicaoAtiva.nome }})
                </div>

                <v-row>
                  <v-col cols="12" sm="8">
                    <v-text-field
                      v-model="formEdicao.nome"
                      label="Nome da Edição"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>
                  <v-col cols="12" sm="4">
                    <v-select
                      v-model="formEdicao.status"
                      :items="[
                        { title: 'Planejamento', value: 'PLANEJAMENTO' },
                        { title: 'Inscrições Abertas', value: 'INSCRICOES_ABERTAS' },
                        { title: 'Em Andamento', value: 'EM_ANDAMENTO' },
                        { title: 'Encerrado', value: 'ENCERRADO' },
                      ]"
                      label="Status"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-text-field
                      v-model="formEdicao.localEvento"
                      label="Local do Acampamento"
                      prepend-inner-icon="mdi-map-marker"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>

                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="formEdicao.dataInicio"
                      label="Data Início"
                      type="date"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="formEdicao.dataFim"
                      label="Data Fim"
                      type="date"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>

                  <v-col cols="12" sm="4">
                    <v-text-field
                      v-model.number="formEdicao.taxaCampista"
                      label="Taxa Campista (R$)"
                      type="number"
                      step="0.01"
                      prefix="R$"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>
                  <v-col cols="12" sm="4">
                    <v-text-field
                      v-model.number="formEdicao.taxaEquipe"
                      label="Taxa Equipe (R$)"
                      type="number"
                      step="0.01"
                      prefix="R$"
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>
                  <v-col cols="12" sm="4">
                    <v-text-field
                      v-model.number="formEdicao.limiteFaltas"
                      label="Limite Máx. Faltas"
                      type="number"
                      min="1"
                      max="10"
                      prepend-inner-icon="mdi-alert-circle-outline"
                      hint="Gera alerta ao atingir este nº"
                      persistent-hint
                      :disabled="acampaStore.edicaoAtivaEncerrada"
                    />
                  </v-col>
                </v-row>

                <v-btn
                  v-if="!acampaStore.edicaoAtivaEncerrada"
                  color="primary"
                  size="large"
                  prepend-icon="mdi-content-save"
                  class="mt-4"
                  @click="salvarEdicao"
                >
                  Salvar Configurações da Edição
                </v-btn>
              </v-col>

              <!-- Coluna Direita: Datas de Formação -->
              <v-col cols="12" lg="6">
                <v-card variant="outlined" class="pa-4 bg-background">
                  <div class="text-subtitle-1 font-weight-bold text-secondary mb-1">
                    Datas / Encontros de Formação
                  </div>
                  <p class="text-caption text-medium-emphasis mb-3">
                    Informe o nome do encontro e selecione a data. Eles aparecem automaticamente na lista de chamada e na ficha pública dos servos.
                  </p>

                  <v-row v-if="!acampaStore.edicaoAtivaEncerrada" dense class="mb-3" align="center">
                    <v-col cols="12" sm="6">
                      <v-text-field
                        v-model="novaFormacao"
                        label="Nome (ex: 4ª Formação)"
                        density="compact"
                        hide-details
                        @keyup.enter="adicionarFormacao"
                      />
                    </v-col>
                    <v-col cols="9" sm="4">
                      <v-text-field
                        v-model="novaDataFormacao"
                        label="Data"
                        type="date"
                        density="compact"
                        hide-details
                        @keyup.enter="adicionarFormacao"
                      />
                    </v-col>
                    <v-col cols="3" sm="2" class="d-flex justify-end">
                      <v-btn
                        color="primary"
                        icon="mdi-plus"
                        size="small"
                        title="Adicionar formação"
                        :disabled="!novaFormacao.trim() && !novaDataFormacao"
                        @click="adicionarFormacao"
                      />
                    </v-col>
                  </v-row>

                  <v-list density="compact" class="rounded border bg-white">
                    <v-list-item
                      v-for="(item, index) in formEdicao.datasFormacoes"
                      :key="index"
                      :title="item"
                      prepend-icon="mdi-calendar-check"
                    >
                      <template v-if="!acampaStore.edicaoAtivaEncerrada" #append>
                        <v-btn
                          icon="mdi-delete"
                          size="x-small"
                          color="error"
                          variant="text"
                          title="Remover formação"
                          @click="removerFormacao(index)"
                        />
                      </template>
                    </v-list-item>
                    <v-list-item
                      v-if="formEdicao.datasFormacoes.length === 0"
                      title="Nenhuma formação cadastrada"
                      class="text-caption text-medium-emphasis"
                    />
                  </v-list>
                </v-card>
              </v-col>
            </v-row>
          </div>
        </v-window-item>

        <!-- ==================== ABA 2: EQUIPES DE TRABALHO DO ACAMPAMENTO ==================== -->
        <v-window-item value="equipes">
          <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-4">
            <div>
              <div class="text-subtitle-1 font-weight-bold text-secondary">
                Equipes Configuradas para {{ acampaStore.modalidadeLogada }}
              </div>
              <p class="text-caption text-medium-emphasis">
                Adicione, renomeie ou remova equipes conforme a estrutura da sua paróquia.
              </p>
            </div>

            <div class="d-flex ga-2">
              <v-btn
                variant="outlined"
                color="secondary"
                size="small"
                prepend-icon="mdi-restore"
                @click="restaurarPadrao"
              >
                Restaurar 14 Padrão
              </v-btn>
              <v-btn
                color="primary"
                size="small"
                prepend-icon="mdi-plus"
                @click="abrirModalEquipe()"
              >
                Nova Equipe
              </v-btn>
            </div>
          </div>

          <v-table density="comfortable" class="border rounded">
            <thead>
              <tr class="bg-secondary">
                <th class="text-white" style="width: 60px;">Ícone</th>
                <th class="text-white">Nome da Equipe</th>
                <th class="text-white">Código Interno</th>
                <th class="text-white text-center" style="width: 140px;">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="eq in acampaStore.equipesFrenteAtiva" :key="eq.codigo">
                <td>
                  <v-avatar color="primary" variant="tonal" size="34">
                    <v-icon :icon="eq.icone" size="18" />
                  </v-avatar>
                </td>
                <td class="font-weight-bold text-secondary">{{ eq.nome }}</td>
                <td class="text-caption text-medium-emphasis">{{ eq.codigo }}</td>
                <td class="text-center">
                  <v-btn
                    icon="mdi-pencil"
                    size="small"
                    variant="text"
                    color="primary"
                    title="Renomear equipe"
                    @click="abrirModalEquipe(eq)"
                  />
                  <v-btn
                    icon="mdi-delete"
                    size="small"
                    variant="text"
                    color="error"
                    title="Remover equipe"
                    @click="excluirEquipe(eq)"
                  />
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-window-item>

        <!-- ==================== ABA 3: FRENTES / MODALIDADES DA PARÓQUIA ==================== -->
        <v-window-item value="modalidades">
          <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-4">
            <div>
              <div class="text-subtitle-1 font-weight-bold text-secondary">
                Frentes de Acampamento — {{ acampaStore.paroquiaAtiva?.nome }}
              </div>
              <p class="text-caption text-medium-emphasis">
                Você pode configurar o pré-requisito da sua frente ou cadastrar uma nova frente que ainda não exista na paróquia. Frentes de outras direções ficam protegidas contra edição ou exclusão.
              </p>
            </div>

            <v-btn
              color="primary"
              size="small"
              prepend-icon="mdi-plus"
              @click="abrirModalModalidade()"
            >
              Cadastrar Nova Frente
            </v-btn>
          </div>

          <v-table density="comfortable" class="border rounded">
            <thead>
              <tr class="bg-secondary">
                <th class="text-white">Frente / Modalidade</th>
                <th class="text-white">Pré-requisito para Servir</th>
                <th class="text-white text-center">Permissão</th>
                <th class="text-white text-center" style="width: 110px;">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="mod in acampaStore.modalidadesParoquiaAtiva" :key="mod.codigo">
                <td>
                  <div class="font-weight-bold text-secondary">{{ mod.label }}</div>
                  <div class="text-caption text-medium-emphasis">{{ mod.descricao }}</div>
                </td>
                <td class="text-body-2">
                  <v-chip
                    size="small"
                    :color="mod.requisitoCodigo ? 'warning' : 'success'"
                    variant="tonal"
                  >
                    {{ nomeRequisito(mod.requisitoCodigo) }}
                  </v-chip>
                </td>
                <td class="text-center">
                  <v-chip
                    v-if="mod.codigo === acampaStore.modalidadeLogada"
                    size="x-small"
                    color="primary"
                    variant="flat"
                    class="font-weight-bold"
                  >
                    Sua Frente (Ativa)
                  </v-chip>
                  <v-chip
                    v-else
                    size="x-small"
                    color="grey-darken-1"
                    variant="tonal"
                    prepend-icon="mdi-lock"
                  >
                    Outra Direção
                  </v-chip>
                </td>
                <td class="text-center">
                  <v-btn
                    v-if="mod.codigo === acampaStore.modalidadeLogada"
                    icon="mdi-pencil"
                    size="small"
                    variant="text"
                    color="primary"
                    title="Editar regras da sua frente"
                    @click="abrirModalModalidade(mod)"
                  />
                  <span v-else class="text-caption text-medium-emphasis">—</span>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-window-item>
      </v-window>
    </v-card>

    <!-- Modal: Criar / Editar Equipe -->
    <v-dialog v-model="dialogEquipe" max-width="460">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          {{ formEquipe.codigo ? 'Editar Equipe' : 'Nova Equipe de Trabalho' }}
        </v-card-title>
        <v-card-text class="mt-2">
          <v-text-field
            v-model="formEquipe.nome"
            label="Nome da Equipe (ex: Acolhida, Liturgia, Padrinhos)"
            required
            class="mb-2"
          />
          <v-select
            v-model="formEquipe.icone"
            :items="ICONES_EQUIPES_DISPONIVEIS"
            item-title="title"
            item-value="value"
            label="Ícone da Equipe"
          >
            <template #prepend-inner>
              <v-icon :icon="formEquipe.icone" color="primary" />
            </template>
          </v-select>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogEquipe = false">Cancelar</v-btn>
          <v-btn color="primary" :disabled="!formEquipe.nome" @click="salvarEquipe">
            Salvar Equipe
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Modal: Cadastrar Nova Frente / Editar Regras da Frente Ativa -->
    <v-dialog v-model="dialogModalidade" max-width="520">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          {{ editandoModalidade ? 'Editar Regras da Sua Frente' : 'Cadastrar Nova Frente na Paróquia' }}
        </v-card-title>
        <v-card-text class="mt-2">
          <v-text-field
            v-model="formModalidade.label"
            label="Nome da Frente (ex: Acampamento Mariano)"
            required
            class="mb-2"
          />

          <v-select
            v-model="formModalidade.requisitoCodigo"
            :items="opcoesRequisitoModalidade"
            item-title="label"
            item-value="codigo"
            label="Pré-requisito para Servir"
            class="mb-2"
          />

          <v-text-field
            v-model="formModalidade.descricao"
            label="Descrição curta (ex: Aberto para jovens e adultos da paróquia)"
          />
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogModalidade = false">Cancelar</v-btn>
          <v-btn color="primary" :disabled="!formModalidade.label" @click="salvarModalidade">
            Salvar Frente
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
import { ref, watch, computed } from 'vue'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { ICONES_EQUIPES_DISPONIVEIS } from '@/domain/regrasAcampamento'

const acampaStore = useAcampamentoStore()

const abaAtiva = ref('edicao')
const snackbar = ref(false)
const textoSnackbar = ref('')

// ==================== ABA 1: EDIÇÃO & FORMAÇÕES ====================
const formEdicao = ref({
  nome: '',
  status: 'INSCRICOES_ABERTAS',
  localEvento: '',
  dataInicio: '',
  dataFim: '',
  taxaCampista: 0,
  taxaEquipe: 0,
  limiteFaltas: 2,
  datasFormacoes: [],
})

const novaFormacao = ref('')
const novaDataFormacao = ref('')

watch(
  () => acampaStore.edicaoAtiva?.id,
  () => {
    const ed = acampaStore.edicaoAtiva
    if (ed) {
      formEdicao.value = {
        nome: ed.nome,
        status: ed.status,
        localEvento: ed.localEvento,
        dataInicio: ed.dataInicio,
        dataFim: ed.dataFim,
        taxaCampista: Number(ed.taxaCampista || 0),
        taxaEquipe: Number(ed.taxaEquipe || 0),
        limiteFaltas: Number(ed.limiteFaltas || 2),
        datasFormacoes: [...(ed.datasFormacoes || [])],
      }
    }
  },
  { immediate: true }
)

function formatarDataBr(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate
  const [ano, mes, dia] = isoDate.split('-')
  return `${dia}/${mes}/${ano}`
}

function adicionarFormacao() {
  const nome = novaFormacao.value.trim()
  const dataIso = novaDataFormacao.value
  if (!nome && !dataIso) return

  const dataFormatada = dataIso ? formatarDataBr(dataIso) : ''
  const rotuloFinal = nome && dataFormatada
    ? `${nome} (${dataFormatada})`
    : nome || `Formação (${dataFormatada})`

  if (!formEdicao.value.datasFormacoes.includes(rotuloFinal)) {
    formEdicao.value.datasFormacoes.push(rotuloFinal)
    if (acampaStore.edicaoAtiva) {
      acampaStore.atualizarConfiguracoesEdicao(acampaStore.edicaoAtiva.id, {
        datasFormacoes: [...formEdicao.value.datasFormacoes],
      })
    }
    textoSnackbar.value = `Encontro "${rotuloFinal}" adicionado!`
    snackbar.value = true
  }

  novaFormacao.value = ''
  novaDataFormacao.value = ''
}

function removerFormacao(index) {
  formEdicao.value.datasFormacoes.splice(index, 1)
  if (acampaStore.edicaoAtiva) {
    acampaStore.atualizarConfiguracoesEdicao(acampaStore.edicaoAtiva.id, {
      datasFormacoes: [...formEdicao.value.datasFormacoes],
    })
  }
  textoSnackbar.value = 'Encontro removido.'
  snackbar.value = true
}

function salvarEdicao() {
  if (!acampaStore.edicaoAtiva) return
  acampaStore.atualizarConfiguracoesEdicao(acampaStore.edicaoAtiva.id, {
    ...formEdicao.value,
    taxaCampista: Number(formEdicao.value.taxaCampista || 0),
    taxaEquipe: Number(formEdicao.value.taxaEquipe || 0),
    limiteFaltas: Number(formEdicao.value.limiteFaltas || 2),
  })
  textoSnackbar.value = 'Configurações da edição salvas com sucesso!'
  snackbar.value = true
}

// ==================== ABA 2: EQUIPES ====================
const dialogEquipe = ref(false)
const formEquipe = ref({ codigo: null, nome: '', icone: 'mdi-account-group' })

function abrirModalEquipe(eq = null) {
  if (eq) {
    formEquipe.value = { codigo: eq.codigo, nome: eq.nome, icone: eq.icone }
  } else {
    formEquipe.value = { codigo: null, nome: '', icone: 'mdi-account-group' }
  }
  dialogEquipe.value = true
}

function salvarEquipe() {
  acampaStore.salvarEquipeConfig(formEquipe.value)
  dialogEquipe.value = false
  textoSnackbar.value = 'Equipe salva na configuração da frente!'
  snackbar.value = true
}

function excluirEquipe(eq) {
  acampaStore.removerEquipeConfig(eq.codigo)
  textoSnackbar.value = `Equipe "${eq.nome}" removida.`
  snackbar.value = true
}

function restaurarPadrao() {
  acampaStore.restaurarEquipesPadrao()
  textoSnackbar.value = 'As 14 equipes padrão foram restauradas!'
  snackbar.value = true
}

// ==================== ABA 3: FRENTES / MODALIDADES ====================
const dialogModalidade = ref(false)
const editandoModalidade = ref(false)
const formModalidade = ref({
  codigo: null,
  label: '',
  requisitoCodigo: null,
  descricao: '',
})

const opcoesRequisitoModalidade = computed(() => [
  { codigo: null, label: 'Nenhum (Entrada livre)' },
  ...acampaStore.modalidadesParoquiaAtiva.map((m) => ({
    codigo: m.codigo,
    label: `Exige ter concluído ${m.label}`,
  })),
])

function nomeRequisito(codigo) {
  if (!codigo) return 'Entrada livre (sem restrição)'
  const enc = acampaStore.modalidadesParoquiaAtiva.find((m) => m.codigo === codigo)
  return enc ? `Exige ${enc.label}` : `Exige ${codigo}`
}

function abrirModalModalidade(mod = null) {
  if (mod) {
    editandoModalidade.value = true
    formModalidade.value = { ...mod }
  } else {
    editandoModalidade.value = false
    formModalidade.value = {
      codigo: null,
      label: '',
      requisitoCodigo: null,
      descricao: '',
    }
  }
  dialogModalidade.value = true
}

function salvarModalidade() {
  acampaStore.salvarModalidadeParoquia(formModalidade.value)
  dialogModalidade.value = false
  textoSnackbar.value = editandoModalidade.value
    ? 'Regras da sua frente atualizadas!'
    : 'Nova frente cadastrada! Já está disponível na tela de Login para a direção dela.'
  snackbar.value = true
}
</script>