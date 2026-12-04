<template>
  <div>
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="8">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Frequência nas Formações — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Clique no botão de cada encontro para alternar entre
          <strong class="text-success">P (Presente)</strong>,
          <strong class="text-error">F (Falta)</strong> e
          <strong class="text-warning">J (Justificada)</strong>.
        </p>
      </v-col>
    </v-row>

    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="6">
          <v-text-field
            v-model="busca"
            label="Filtrar servo por nome..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" md="6">
          <v-select
            v-model="filtroStatus"
            :items="[
              { title: 'Todos os Servos', value: 'TODOS' },
              { title: 'Estouro de Faltas (2 ou mais)', value: 'ESTOURO' },
              { title: 'Atenção (1 Falta)', value: 'ATENCAO' },
            ]"
            label="Filtrar Situação de Frequência"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Servo</th>
            <th class="text-white">Equipe</th>
            <th
              v-for="formacao in formacoesDaEdicao"
              :key="formacao"
              class="text-white text-center"
            >
              {{ formacao }}
            </th>
            <th class="text-white text-center">Faltas</th>
            <th class="text-white text-center">Situação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="servosFiltrados.length === 0">
            <td :colspan="formacoesDaEdicao.length + 4" class="text-center py-6 text-medium-emphasis">
              Nenhum servo encontrado.
            </td>
          </tr>

          <tr v-for="membro in servosFiltrados" :key="membro.id">
            <td class="font-weight-bold text-secondary">
              {{ membro.pessoa.nomeCompleto }}
            </td>
            <td>
              <v-chip size="x-small" color="primary" variant="tonal">
                {{ nomeEquipe(membro.equipeAlocada) }}
              </v-chip>
            </td>

            <td
              v-for="formacao in formacoesDaEdicao"
              :key="formacao"
              class="text-center"
            >
              <v-btn
                size="x-small"
                :color="corBotaoPresenca(membro.presencas?.[formacao])"
                :variant="membro.presencas?.[formacao] ? 'flat' : 'outlined'"
                min-width="36"
                @click="alternarPresenca(membro, formacao)"
              >
                {{ membro.presencas?.[formacao] || '-' }}
              </v-btn>
            </td>

            <td class="text-center font-weight-bold">
              {{ membro.faltasNaoJustificadas }}
            </td>

            <td class="text-center">
              <v-chip
                size="small"
                :color="membro.estouroFaltas ? 'error' : membro.faltasNaoJustificadas === 1 ? 'warning' : 'success'"
                variant="flat"
              >
                {{
                  membro.estouroFaltas
                    ? 'Estouro de Faltas'
                    : membro.faltasNaoJustificadas === 1
                    ? '1 Falta'
                    : 'Regular'
                }}
              </v-chip>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { EQUIPES_14 } from '@/domain/regrasAcampamento'

const authStore = useAuthStore()
const acampaStore = useAcampamentoStore()

const busca = ref('')
const filtroStatus = ref('TODOS')

const formacoesDaEdicao = computed(
  () => acampaStore.edicaoAtiva?.datasFormacoes || ['1ª Formação', '2ª Formação', '3ª Formação', 'Vivência']
)

const servosFiltrados = computed(() => {
  const termo = (busca.value || '').toLowerCase().trim()
  return acampaStore.equipeEnriquecidaEdicaoAtiva.filter((m) => {
    if (authStore.isCoordenacao && m.equipeAlocada !== authStore.usuario?.equipeCoordenada) {
      return false
    }
    if (termo && !(m.pessoa.nomeCompleto || '').toLowerCase().includes(termo)) {
      return false
    }
    if (filtroStatus.value === 'ESTOURO' && !m.estouroFaltas) return false
    if (filtroStatus.value === 'ATENCAO' && m.faltasNaoJustificadas !== 1) return false
    return true
  })
})

function nomeEquipe(codigo) {
  if (!codigo) return 'Aguardando divisão'
  const custom = acampaStore.equipesFrenteAtiva.find((e) => e.codigo === codigo)
  if (custom) return custom.nome
  return EQUIPES_14.find((e) => e.codigo === codigo)?.nome || codigo
}

function corBotaoPresenca(status) {
  if (status === 'P') return 'success'
  if (status === 'F') return 'error'
  if (status === 'J') return 'warning'
  return 'grey'
}

function alternarPresenca(membro, formacao) {
  const ordem = [undefined, 'P', 'F', 'J']
  const atual = membro.presencas?.[formacao]
  const proximo = ordem[(ordem.indexOf(atual) + 1) % ordem.length]
  acampaStore.registrarPresencaFormacao(membro.id, formacao, proximo)
}
</script>