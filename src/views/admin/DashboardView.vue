<template>
  <div>
    <!-- Cabeçalho da Edição Ativa -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Painel Gerencial — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          <v-icon icon="mdi-map-marker" size="16" class="mr-1" />
          {{ acampaStore.edicaoAtiva?.localEvento }} • Período:
          {{ acampaStore.edicaoAtiva?.dataInicio }} a {{ acampaStore.edicaoAtiva?.dataFim }}
        </p>
      </v-col>

      <v-col
        v-if="!acampaStore.edicaoAtivaEncerrada"
        cols="12"
        md="6"
        class="d-flex flex-wrap justify-md-end ga-2"
      >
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
        <v-btn
          v-if="authStore.isDirecao"
          color="success"
          variant="tonal"
          prepend-icon="mdi-flag-checkered"
          @click="dialogFinalizar = true"
        >
          Finalizar Acampamento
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
              Distribuição da Equipes de Trabalho
            </h3>
            <v-btn size="small" color="primary" variant="tonal" to="/app/equipes">
              {{ acampaStore.edicaoAtivaEncerrada ? 'Ver Equipes' : 'Gerenciar Divisão' }}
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
            v-if="acampaStore.edicaoAtivaEncerrada"
            type="info"
            variant="tonal"
          >
            Edição encerrada. Nenhum alerta operacional pendente.
          </v-alert>

          <v-alert
            v-else-if="acampaStore.alertasCriticos.length === 0"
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

    <!-- Modal: Finalizar Acampamento -->
    <v-dialog v-model="dialogFinalizar" max-width="560">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary d-flex align-center">
          <v-icon icon="mdi-flag-checkered" color="success" class="mr-2" />
          Finalizar {{ acampaStore.edicaoAtiva?.nome }}
        </v-card-title>

        <v-card-text class="mt-2">
          <p class="text-body-2 mb-3">
            Ao finalizar este acampamento, os dados ficarão arquivados para consulta histórica (equipes, campistas e caixa) e você poderá iniciar a próxima edição limpa.
          </p>

          <v-alert type="info" variant="tonal" density="compact" class="mb-3">
            <strong>Consolidação Automática:</strong> Todos os servos alocados nas 14 equipes receberão este serviço em seu histórico permanente do Banco Único da Paróquia.
          </v-alert>

          <v-checkbox
            v-model="promoverCampistas"
            color="primary"
            hide-details
            label="Promover automaticamente os campistas desta edição para o Banco de Servos da Paróquia (já habilitando-os para servir nos próximos acampamentos)"
          />
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogFinalizar = false">Cancelar</v-btn>
          <v-btn color="success" variant="flat" @click="confirmarFinalizacao">
            Confirmar Encerramento
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="primary" timeout="4000">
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
const dialogFinalizar = ref(false)
const promoverCampistas = ref(true)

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
  const url = `${window.location.origin}/inscricao/${tipo}/${acampaStore.edicaoAtiva?.id}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = `Link público de inscrição (${tipo.toUpperCase()}) copiado!`
  snackbar.value = true
}

function confirmarFinalizacao() {
  const nome = acampaStore.edicaoAtiva?.nome
  acampaStore.finalizarEdicao(acampaStore.edicaoAtiva?.id, {
    promoverCampistasParaServos: promoverCampistas.value,
  })
  dialogFinalizar.value = false
  textoSnackbar.value = `${nome} finalizado com sucesso! Histórico consolidado no Banco da Paróquia.`
  snackbar.value = true
}
</script>