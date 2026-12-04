<template>
  <div>
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="8">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Banco Único de Servos (Cadastro Mestre Paroquial)
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Base compartilhada entre Mirim, FAC, JOAM, Juvenil, Sênior e Casais para reaproveitamento sem redigitação.
        </p>
      </v-col>

      <v-col cols="12" md="4" class="d-flex justify-md-end">
        <v-btn
          color="primary"
          prepend-icon="mdi-account-plus"
          @click="abrirModalNovoServo"
        >
          Cadastrar Novo Servo
        </v-btn>
      </v-col>
    </v-row>

    <v-card class="pa-4 mb-4">
      <v-text-field
        v-model="busca"
        label="Buscar por nome, CPF, talento ou modalidade concluída..."
        prepend-inner-icon="mdi-magnify"
        hide-details
        clearable
      />
    </v-card>

    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Nome / Contato</th>
            <th class="text-white">CPF</th>
            <th class="text-white text-center">Acamp. Mais Alto</th>
            <th class="text-white">Talentos</th>
            <th class="text-white">Histórico Equipes</th>
            <th class="text-white text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="pessoa in pessoasFiltradas" :key="pessoa.id">
            <td>
              <div class="font-weight-bold text-secondary">{{ pessoa.nomeCompleto }}</div>
              <div class="text-caption text-medium-emphasis">
                {{ pessoa.whatsapp }} • {{ pessoa.profissao || 'Profissão não inf.' }}
              </div>
            </td>
            <td class="text-body-2">{{ pessoa.cpf }}</td>
            <td class="text-center">
              <v-chip size="small" color="primary" variant="flat" class="font-weight-bold">
                {{ pessoa.modalidadeNivelMaximo }}
              </v-chip>
            </td>
            <td class="text-body-2">{{ pessoa.talentos || '-' }}</td>
            <td>
              <div class="d-flex flex-wrap ga-1">
                <v-chip
                  v-for="h in pessoa.historicoEquipes || []"
                  :key="h"
                  size="x-small"
                  color="secondary"
                  variant="outlined"
                >
                  {{ h }}
                </v-chip>
                <span v-if="!pessoa.historicoEquipes?.length" class="text-caption text-medium-emphasis">
                  Sem histórico
                </span>
              </div>
            </td>
            <td class="text-center">
              <v-btn
                size="small"
                variant="tonal"
                color="info"
                icon="mdi-link-variant"
                title="Copiar link mágico de atualização (WhatsApp)"
                class="mr-1"
                @click="copiarLinkAtualizacao(pessoa)"
              />
              <v-btn
                size="small"
                variant="tonal"
                color="primary"
                icon="mdi-pencil"
                title="Editar cadastro mestre"
                @click="abrirModalEditarServo(pessoa)"
              />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal Cadastro / Edição Mestre -->
    <v-dialog v-model="dialogServo" max-width="640">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          {{ formServo.id ? 'Editar Cadastro Mestre' : 'Novo Servo no Banco Único' }}
        </v-card-title>
        <v-card-text class="mt-2">
          <v-form @submit.prevent="salvarServo">
            <v-row>
              <v-col cols="12" sm="8">
                <v-text-field v-model="formServo.nomeCompleto" label="Nome Completo" required />
              </v-col>
              <v-col cols="12" sm="4">
                <v-text-field v-model="formServo.cpf" label="CPF" required />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="formServo.whatsapp" label="WhatsApp" required />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="formServo.dataNascimento" label="Data Nascimento" type="date" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="formServo.modalidadeNivelMaximo"
                  :items="LISTA_MODALIDADES"
                  item-title="label"
                  item-value="codigo"
                  label="Acampamento Mais Alto Concluído"
                  required
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="formServo.tipoSanguineo" label="Tipo Sanguíneo" />
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="formServo.talentos"
                  label="Talentos (ex: Violão, Canto, Design, Cozinha, Elétrica)"
                />
              </v-col>
              <v-col cols="12">
                <v-text-field
                  v-model="historicoTexto"
                  label="Equipes já servidas (separadas por vírgula, ex: 2x Anjos, 1x Cozinha)"
                />
              </v-col>
              <v-col cols="12">
                <v-checkbox
                  v-model="formServo.concluiuCasais"
                  label="Já concluiu o Acampamento de Casais (libera servir em Casais)"
                  color="primary"
                  hide-details
                />
              </v-col>
            </v-row>

            <div class="d-flex justify-end ga-2 mt-4">
              <v-btn variant="text" @click="dialogServo = false">Cancelar</v-btn>
              <v-btn type="submit" color="primary">Salvar no Banco Único</v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="primary" timeout="3000">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { LISTA_MODALIDADES } from '@/domain/regrasAcampamento'

const acampaStore = useAcampamentoStore()
const busca = ref('')

const pessoasFiltradas = computed(() => {
  const termo = (busca.value || '').toLowerCase().trim()
  if (!termo) return acampaStore.pessoas
  return acampaStore.pessoas.filter((p) =>
    [p.nomeCompleto, p.cpf, p.talentos, p.modalidadeNivelMaximo].join(' ').toLowerCase().includes(termo)
  )
})

const dialogServo = ref(false)
const formServo = ref({})
const historicoTexto = ref('')

function abrirModalNovoServo() {
  formServo.value = {
    nomeCompleto: '',
    cpf: '',
    whatsapp: '',
    dataNascimento: '',
    modalidadeNivelMaximo: 'FAC',
    tipoSanguineo: '',
    talentos: '',
    concluiuCasais: false,
    lgpdAceito: true,
  }
  historicoTexto.value = ''
  dialogServo.value = true
}

function abrirModalEditarServo(pessoa) {
  formServo.value = { ...pessoa }
  historicoTexto.value = (pessoa.historicoEquipes || []).join(', ')
  dialogServo.value = true
}

function salvarServo() {
  const historicoEquipes = historicoTexto.value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  acampaStore.salvarPessoaNoBancoUnico({
    ...formServo.value,
    historicoEquipes,
  })
  dialogServo.value = false
  textoSnackbar.value = 'Cadastro mestre salvo com sucesso!'
  snackbar.value = true
}

const snackbar = ref(false)
const textoSnackbar = ref('')

function copiarLinkAtualizacao(pessoa) {
  const url = `${window.location.origin}/inscricao/equipe/${acampaStore.edicaoAtivaId}?cpf=${encodeURIComponent(pessoa.cpf)}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = `Link de atualização de ${pessoa.nomeCompleto} copiado!`
  snackbar.value = true
}
</script>