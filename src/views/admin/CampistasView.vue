<template>
  <div>
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Campistas & Ficha Médica — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Taxa da edição: <strong>R$ {{ acampaStore.edicaoAtiva?.taxaCampista?.toFixed(2) }}</strong> •
          Total: <strong>{{ acampaStore.campistasEdicaoAtiva.length }} inscritos</strong>
        </p>
      </v-col>

      <v-col cols="12" md="5" class="d-flex justify-md-end">
        <v-btn
          color="primary"
          prepend-icon="mdi-content-copy"
          @click="copiarLinkCampista"
        >
          Copiar Link de Inscrição
        </v-btn>
      </v-col>
    </v-row>

    <!-- Filtros -->
    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="5">
          <v-text-field
            v-model="busca"
            label="Buscar por nome do campista, pai, mãe ou escola..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" sm="6" md="4">
          <v-select
            v-model="filtroPagamento"
            :items="['TODOS', 'PAGO', 'PARCIAL', 'PENDENTE']"
            label="Status Pagamento"
            hide-details
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filtroMedico"
            :items="[
              { title: 'Todos', value: 'TODOS' },
              { title: 'Com Alerta Médico', value: 'ALERTA' },
            ]"
            label="Filtro Clínico"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Tabela de Campistas -->
    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Nº</th>
            <th class="text-white">Campista</th>
            <th class="text-white">Responsável / Contato</th>
            <th class="text-white text-center">Camiseta</th>
            <th class="text-white text-center">Saúde (LGPD)</th>
            <th v-if="authStore.isDirecao" class="text-white text-center">Pagamento</th>
            <th class="text-white text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="campistasFiltrados.length === 0">
            <td :colspan="authStore.isDirecao ? 7 : 6" class="text-center py-6 text-medium-emphasis">
              Nenhum campista encontrado com os filtros atuais.
            </td>
          </tr>

          <tr v-for="cmp in campistasFiltrados" :key="cmp.id">
            <td class="font-weight-bold text-primary">#{{ cmp.numeroInscricao }}</td>
            <td>
              <div class="font-weight-bold text-secondary">{{ cmp.nomeCompleto }}</div>
              <div class="text-caption text-medium-emphasis">
                Nasc.: {{ cmp.dataNascimento }} • Sexo: {{ cmp.sexo }}
              </div>
              <v-chip
                v-if="cmp.familiarTrabalhando"
                size="x-small"
                color="info"
                variant="tonal"
                class="mt-1"
              >
                Familiar na equipe: {{ cmp.familiarTrabalhando }}
              </v-chip>
            </td>
            <td>
              <div class="text-body-2">{{ cmp.responsavelNome || cmp.nomeMae || cmp.nomePai }}</div>
              <div class="text-caption text-medium-emphasis">{{ cmp.telefoneResponsavel }}</div>
            </td>
            <td class="text-center">
              <v-chip size="small" color="secondary" variant="outlined">
                {{ cmp.tamanhoCamiseta || '-' }}
              </v-chip>
            </td>
            <td class="text-center">
              <v-chip
                size="small"
                :color="cmp.possuiAlertaMedico ? 'error' : 'success'"
                :variant="cmp.possuiAlertaMedico ? 'flat' : 'tonal'"
                :prepend-icon="cmp.possuiAlertaMedico ? 'mdi-medical-bag' : 'mdi-check'"
              >
                {{ cmp.possuiAlertaMedico ? 'Atenção Médica' : 'Sem restrições' }}
              </v-chip>
            </td>
            <td v-if="authStore.isDirecao" class="text-center">
              <v-chip
                size="small"
                :color="corStatusPagamento(cmp.statusPagamento)"
                variant="tonal"
                class="font-weight-bold"
              >
                {{ cmp.statusPagamento }} (R$ {{ Number(cmp.valorPago || 0).toFixed(2) }})
              </v-chip>
            </td>
            <td class="text-center">
              <v-btn
                size="small"
                color="primary"
                variant="tonal"
                prepend-icon="mdi-eye"
                @click="abrirDetalhes(cmp)"
              >
                Ficha
              </v-btn>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal Detalhes do Campista (Com Bloqueio LGPD para Coordenação comum) -->
    <v-dialog v-model="dialogDetalhes" max-width="640">
      <v-card v-if="campistaSelecionado" class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary d-flex justify-space-between">
          <span>#{{ campistaSelecionado.numeroInscricao }} — {{ campistaSelecionado.nomeCompleto }}</span>
          <v-chip size="small" color="primary">{{ campistaSelecionado.tamanhoCamiseta }}</v-chip>
        </v-card-title>

        <v-card-text class="mt-2">
          <v-row dense class="text-body-2 mb-3">
            <v-col cols="12" sm="6"><strong>Data Nasc.:</strong> {{ campistaSelecionado.dataNascimento }}</v-col>
            <v-col cols="12" sm="6"><strong>Escola:</strong> {{ campistaSelecionado.escola || 'Não informada' }}</v-col>
            <v-col cols="12" sm="6"><strong>Pai:</strong> {{ campistaSelecionado.nomePai || '-' }}</v-col>
            <v-col cols="12" sm="6"><strong>Mãe:</strong> {{ campistaSelecionado.nomeMae || '-' }}</v-col>
            <v-col cols="12" sm="6"><strong>Tel. Responsável:</strong> {{ campistaSelecionado.telefoneResponsavel }}</v-col>
            <v-col cols="12" sm="6"><strong>RG Responsável:</strong> {{ campistaSelecionado.responsavelRg || '-' }}</v-col>
            <v-col cols="12">
              <strong>Sacramentos:</strong>
              {{ (campistaSelecionado.sacramentos || []).join(', ') || 'Nenhum' }} •
              <strong>Fez Mirim:</strong> {{ campistaSelecionado.fezMirim ? 'Sim' : 'Não' }}
            </v-col>
          </v-row>

          <v-divider class="my-3" />

          <!-- Bloco Clínico Protegido pela LGPD -->
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            Informações Clínicas e Medicamentos (LGPD)
          </div>

          <v-alert
            v-if="!podeVerDadosMedicos"
            type="warning"
            variant="tonal"
            icon="mdi-lock"
            density="compact"
          >
            Acesso restrito: apenas os perfis <strong>Direção</strong> e <strong>Saúde</strong> podem visualizar prontuários e medicamentos de menores (LGPD Art. 11 e 14).
          </v-alert>

          <div v-else>
            <v-alert
              :type="campistaSelecionado.possuiAlertaMedico ? 'error' : 'info'"
              variant="tonal"
              density="compact"
              class="mb-2"
            >
              {{ campistaSelecionado.descricaoMedica || 'Nenhuma observação médica registrada.' }}
            </v-alert>

            <div
              v-if="campistaSelecionado.medicamentosContinuos?.length > 0"
              class="mt-2"
            >
              <div class="text-caption font-weight-bold mb-1">Grade de Medicamentos Contínuos:</div>
              <v-table density="compact" class="border">
                <thead>
                  <tr>
                    <th>Medicamento</th>
                    <th>Manhã</th>
                    <th>Tarde</th>
                    <th>Noite</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(med, i) in campistaSelecionado.medicamentosContinuos" :key="i">
                    <td>{{ med.nome }}</td>
                    <td>{{ med.manha || '-' }}</td>
                    <td>{{ med.tarde || '-' }}</td>
                    <td>{{ med.noite || '-' }}</td>
                  </tr>
                </tbody>
              </v-table>
            </div>
          </div>

          <!-- Baixa Financeira (Apenas Direção) -->
          <div v-if="authStore.isDirecao" class="mt-4 pt-3 border-t">
            <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
              Controle Financeiro da Inscrição
            </div>
            <v-text-field
              v-model.number="valorPagoEdicao"
              label="Valor Total Pago (R$)"
              type="number"
              prefix="R$"
              :hint="`Taxa integral: R$ ${acampaStore.edicaoAtiva?.taxaCampista?.toFixed(2)}`"
              persistent-hint
            />
          </div>
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogDetalhes = false">Fechar</v-btn>
          <v-btn v-if="authStore.isDirecao" color="primary" @click="salvarPagamento">
            Salvar Pagamento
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

const authStore = useAuthStore()
const acampaStore = useAcampamentoStore()

const busca = ref('')
const filtroPagamento = ref('TODOS')
const filtroMedico = ref('TODOS')

const podeVerDadosMedicos = computed(() => authStore.isDirecao || authStore.isSaude)

const campistasFiltrados = computed(() => {
  const termo = (busca.value || '').toLowerCase().trim()
  return acampaStore.campistasEdicaoAtiva.filter((c) => {
    if (termo) {
      const alvo = [c.nomeCompleto, c.nomePai, c.nomeMae, c.escola].join(' ').toLowerCase()
      if (!alvo.includes(termo)) return false
    }
    if (filtroPagamento.value !== 'TODOS' && c.statusPagamento !== filtroPagamento.value) {
      return false
    }
    if (filtroMedico.value === 'ALERTA' && !c.possuiAlertaMedico) {
      return false
    }
    return true
  })
})

function corStatusPagamento(status) {
  if (status === 'PAGO') return 'success'
  if (status === 'PARCIAL') return 'warning'
  return 'error'
}

const dialogDetalhes = ref(false)
const campistaSelecionado = ref(null)
const valorPagoEdicao = ref(0)

function abrirDetalhes(cmp) {
  campistaSelecionado.value = cmp
  valorPagoEdicao.value = Number(cmp.valorPago || 0)
  dialogDetalhes.value = true
}

function salvarPagamento() {
  if (!campistaSelecionado.value) return
  acampaStore.atualizarPagamentoCampista(campistaSelecionado.value.id, valorPagoEdicao.value)
  dialogDetalhes.value = false
  textoSnackbar.value = 'Pagamento do campista atualizado!'
  snackbar.value = true
}

const snackbar = ref(false)
const textoSnackbar = ref('')

function copiarLinkCampista() {
  const url = `${window.location.origin}/inscricao/campista/${acampaStore.edicaoAtivaId}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = 'Link público da ficha de campista copiado!'
  snackbar.value = true
}
</script>