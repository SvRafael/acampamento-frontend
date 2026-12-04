<template>
  <div>
    <!-- Cabeçalho da Edição Ativa -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Painel Gerencial — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          <v-icon icon="mdi-map-marker" size="16" class="mr-1" />
          {{ acampaStore.edicaoAtiva?.localEvento }} • Período:
          {{ acampaStore.edicaoAtiva?.dataInicio }} a {{ acampaStore.edicaoAtiva?.dataFim }}
        </p>
      </v-col>

      <v-col cols="12" md="5" class="d-flex flex-wrap justify-md-end ga-2">
        <v-btn
          color="primary"
          prepend-icon="mdi-account-hard-hat"
          @click="copiarLinkInscricao('equipe')"
        >
          Link Equipe
        </v-btn>
        <v-btn
          color="secondary"
          variant="outlined"
          prepend-icon="mdi-account-school"
          @click="copiarLinkInscricao('campista')"
        >
          Link Campista
        </v-btn>
      </v-col>
    </v-row>

    <!-- Cards de Indicadores (KPIs) -->
    <v-row class="mb-4">
      <v-col v-if="authStore.isDirecao" cols="12" sm="6" md="4" lg>
        <v-card class="pa-4 h-100" style="border-left: 4px solid #16A34A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">TOTAL ARRECADADO</div>
          <div class="text-h5 font-weight-bold text-success mt-1">
            {{ formatarMoeda(acampaStore.resumoFinanceiro.totalArrecadado) }}
          </div>
          <div class="text-caption text-medium-emphasis mt-1">
            A receber:
            {{
              formatarMoeda(
                acampaStore.resumoFinanceiro.pendenteCampistas +
                  acampaStore.resumoFinanceiro.pendenteEquipe
              )
            }}
          </div>
        </v-card>
      </v-col>

      <v-col v-if="authStore.isDirecao" cols="12" sm="6" md="4" lg>
        <v-card class="pa-4 h-100" style="border-left: 4px solid #1E3A8A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">SALDO LÍQUIDO EM CAIXA</div>
          <div class="text-h5 font-weight-bold text-primary mt-1">
            {{ formatarMoeda(acampaStore.resumoFinanceiro.saldoLiquido) }}
          </div>
          <div class="text-caption text-medium-emphasis mt-1">
            Saídas: {{ formatarMoeda(acampaStore.resumoFinanceiro.totalSaidas) }}
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="4" lg>
        <v-card class="pa-4 h-100" style="border-left: 4px solid #0284C7;">
          <div class="text-caption font-weight-bold text-medium-emphasis">CAMPISTAS INSCRITOS</div>
          <div class="text-h5 font-weight-bold text-secondary mt-1">
            {{ acampaStore.campistasEdicaoAtiva.length }} inscritos
          </div>
          <div class="text-caption text-medium-emphasis mt-1">
            {{ campistasPagos }} pagos • {{ campistasComAlertaMedico }} alerta médico
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="4" lg>
        <v-card class="pa-4 h-100" style="border-left: 4px solid #1E3A8A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">EQUIPE INSCRITOS</div>
          <div class="text-h5 font-weight-bold text-primary mt-1">
            {{ acampaStore.equipeEnriquecidaEdicaoAtiva.length }} inscritos
          </div>
          <div class="text-caption text-medium-emphasis mt-1">
            {{ equipePagos }} pagos • {{ equipesComCoordenador }}/14 com coord.
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="4" lg>
        <v-card class="pa-4 h-100" style="border-left: 4px solid #D97706;">
          <div class="text-caption font-weight-bold text-medium-emphasis">ALERTAS CRÍTICOS</div>
          <div class="text-h5 font-weight-bold text-warning mt-1">
            {{ acampaStore.alertasCriticos.length }} pendências
          </div>
          <div class="text-caption text-medium-emphasis mt-1">
            Elegibilidade, faltas e cobranças
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Conteúdo Principal: Tabela das 14 Equipes + Central de Alertas -->
    <v-row>
      <v-col cols="12" lg="7">
        <v-card class="pa-4">
          <div class="d-flex justify-space-between align-center mb-3">
            <h3 class="text-subtitle-1 font-weight-bold text-secondary">
              Distribuição das 14 Equipes de Trabalho
            </h3>
            <v-btn size="small" color="primary" variant="tonal" to="/app/equipes">
              Gerenciar Divisão
            </v-btn>
          </div>

          <v-table density="compact">
            <thead>
              <tr class="bg-secondary">
                <th class="text-white">Equipe</th>
                <th class="text-white text-center">Coordenador</th>
                <th class="text-white text-center">Alocados</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="eq in acampaStore.resumoEquipes" :key="eq.codigo">
                <td class="font-weight-medium">
                  <v-icon :icon="eq.icone" size="18" color="primary" class="mr-2" />
                  {{ eq.nome }}
                </td>
                <td class="text-center">
                  <v-chip
                    size="x-small"
                    :color="eq.temCoordenador ? 'success' : 'warning'"
                    variant="tonal"
                    class="font-weight-bold"
                  >
                    {{ eq.temCoordenador ? 'Definido' : 'Pendente' }}
                  </v-chip>
                </td>
                <td class="text-center">
                  <v-chip
                    size="small"
                    :color="eq.alocados > 0 ? 'primary' : 'grey'"
                    variant="tonal"
                    class="font-weight-bold"
                  >
                    {{ eq.alocados }}
                  </v-chip>
                </td>
              </tr>
            </tbody>
          </v-table>
        </v-card>
      </v-col>

      <v-col cols="12" lg="5">
        <v-card class="pa-4">
          <div class="d-flex justify-space-between align-center mb-3">
            <h3 class="text-subtitle-1 font-weight-bold text-secondary">
              Alertas de Elegibilidade, Faltas e Cobranças
            </h3>
            <v-chip size="small" color="warning" variant="flat">
              {{ acampaStore.alertasCriticos.length }}
            </v-chip>
          </div>

          <v-alert
            v-if="acampaStore.alertasCriticos.length === 0"
            type="success"
            variant="tonal"
          >
            Nenhuma pendência crítica encontrada nesta edição.
          </v-alert>

          <div v-else class="d-flex flex-column ga-2" style="max-height: 490px; overflow-y: auto;">
            <v-alert
              v-for="(alerta, idx) in acampaStore.alertasCriticos"
              :key="idx"
              :type="alerta.tipo"
              variant="tonal"
              density="compact"
            >
              <div class="font-weight-bold text-body-2">{{ alerta.titulo }}</div>
              <div class="text-caption">{{ alerta.detalhe }}</div>
            </v-alert>
          </div>
        </v-card>
      </v-col>
    </v-row>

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

const snackbar = ref(false)
const textoSnackbar = ref('')

const campistasPagos = computed(
  () => acampaStore.campistasEdicaoAtiva.filter((c) => c.statusPagamento === 'PAGO').length
)

const campistasComAlertaMedico = computed(
  () => acampaStore.campistasEdicaoAtiva.filter((c) => c.possuiAlertaMedico).length
)

const equipePagos = computed(
  () => acampaStore.equipeEnriquecidaEdicaoAtiva.filter((e) => e.statusPagamento === 'PAGO').length
)

const equipesComCoordenador = computed(
  () => acampaStore.resumoEquipes.filter((eq) => eq.temCoordenador).length
)

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function copiarLinkInscricao(tipo) {
  const url = `${window.location.origin}/inscricao/${tipo}/${acampaStore.edicaoAtivaId}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = `Link público de inscrição (${tipo.toUpperCase()}) copiado!`
  snackbar.value = true
}
</script>