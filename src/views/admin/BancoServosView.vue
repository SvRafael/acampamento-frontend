<template>
  <div>
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="8">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Banco Único de Servos — {{ acampaStore.paroquiaAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Servos vinculados a esta paróquia, exibindo o histórico unificado de todos os acampamentos feitos e servidos (inclusive em paróquias vizinhas).
        </p>
      </v-col>

      <v-col cols="12" md="4" class="d-flex justify-md-end">
        <v-btn
          color="primary"
          prepend-icon="mdi-account-plus"
          @click="abrirModalNovoServo"
        >
          Cadastrar / Vincular Servo
        </v-btn>
      </v-col>
    </v-row>

    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="7">
          <v-text-field
            v-model="busca"
            label="Buscar por nome, CPF, talento, equipe servida ou paróquia..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" md="5">
          <v-select
            v-model="filtroOrigem"
            :items="[
              { title: 'Todos Vinculados à Paróquia', value: 'TODOS' },
              { title: 'Já Serviram em Equipe', value: 'JA_SERVIRAM' },
              { title: 'Ex-Campistas / 1º Servir', value: 'PRIMEIRO_SERVIR' },
            ]"
            label="Filtrar Histórico"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Nome / Contato</th>
            <th class="text-white">Acampamentos que Fez</th>
            <th class="text-white">Histórico Unificado de Serviço (Equipes & Paróquias)</th>
            <th class="text-white">Talentos</th>
            <th class="text-white text-center" style="width: 170px;">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="pessoasFiltradas.length === 0">
            <td colspan="5" class="text-center py-6 text-medium-emphasis">
              Nenhuma pessoa encontrada no banco desta paróquia.
            </td>
          </tr>

          <tr
            v-for="pessoa in pessoasFiltradas"
            :key="pessoa.id"
            style="cursor: pointer;"
            @click="abrirModalHistorico(pessoa)"
          >
            <td>
              <div class="font-weight-bold text-secondary">{{ pessoa.nomeCompleto }}</div>
              <div class="text-caption text-medium-emphasis">
                CPF: {{ pessoa.cpf }} • {{ pessoa.whatsapp }}
              </div>
            </td>

            <td>
              <div class="d-flex flex-wrap ga-1">
                <v-chip size="x-small" color="primary" variant="flat" class="font-weight-bold">
                  Nível: {{ pessoa.modalidadeNivelMaximo }}
                </v-chip>

                <v-chip
                  v-for="cmp in pessoa.historicoCompleto.comoCampista"
                  :key="cmp.id"
                  size="x-small"
                  color="info"
                  variant="tonal"
                  prepend-icon="mdi-account-school"
                >
                  {{ cmp.edicaoNome }} ({{ cmp.paroquiaNome }})
                </v-chip>
              </div>
            </td>

            <td>
              <div class="d-flex flex-wrap ga-1">
                <v-chip
                  v-for="srv in pessoa.historicoCompleto.comoServo"
                  :key="srv.id"
                  size="x-small"
                  :color="srv.outraParoquia ? 'teal-darken-1' : srv.funcao === 'COORDENADOR' ? 'primary' : 'secondary'"
                  :variant="srv.funcao === 'COORDENADOR' ? 'flat' : 'tonal'"
                >
                  {{ srv.equipeNome }} • {{ srv.edicaoNome }} — {{ srv.paroquiaNome }}
                  <span v-if="srv.funcao === 'COORDENADOR'"> (Coord)</span>
                </v-chip>

                <v-chip
                  v-for="leg in pessoa.historicoCompleto.legadoEquipes"
                  :key="leg"
                  size="x-small"
                  color="secondary"
                  variant="outlined"
                >
                  {{ leg }}
                </v-chip>

                <v-chip
                  v-if="pessoa.historicoCompleto.totalComoServo === 0"
                  size="x-small"
                  color="warning"
                  variant="tonal"
                >
                  Ainda não serviu (1º Servir)
                </v-chip>
              </div>
            </td>

            <td class="text-body-2">{{ pessoa.talentos || '-' }}</td>

            <td class="text-center" @click.stop>
              <v-btn
                size="small"
                variant="tonal"
                color="secondary"
                icon="mdi-history"
                title="Ver histórico completo (Fez & Serviu)"
                class="mr-1"
                @click="abrirModalHistorico(pessoa)"
              />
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

    <!-- Modal 1: Histórico Geral Completo -->
    <v-dialog v-model="dialogHistorico" max-width="820" scrollable>
      <v-card v-if="pessoaHistorico">
        <div class="bg-secondary pa-4 text-white d-flex justify-space-between align-center">
          <div>
            <div class="text-overline text-blue-lighten-3" style="line-height: 1.2;">
              PASSAPORTE ÚNICO & HISTÓRICO DE SERVIÇO
            </div>
            <h3 class="text-h6 font-weight-bold">{{ pessoaHistorico.nomeCompleto }}</h3>
            <div class="text-caption text-blue-lighten-4">
              CPF: {{ pessoaHistorico.cpf }} • {{ pessoaHistorico.whatsapp }}
            </div>
          </div>

          <v-btn
            icon="mdi-close"
            size="small"
            variant="text"
            color="white"
            @click="dialogHistorico = false"
          />
        </div>

        <v-card-text class="pa-5">
          <v-row class="mb-4">
            <v-col cols="12" sm="4">
              <v-card variant="outlined" class="pa-3 text-center bg-background">
                <div class="text-caption font-weight-bold text-medium-emphasis">ACAMP. CONCLUÍDO</div>
                <div class="text-h6 font-weight-bold text-primary mt-1">
                  {{ pessoaHistorico.modalidadeNivelMaximo }}
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" sm="4">
              <v-card variant="outlined" class="pa-3 text-center bg-background">
                <div class="text-caption font-weight-bold text-medium-emphasis">VEZES QUE SERVIU</div>
                <div class="text-h6 font-weight-bold text-secondary mt-1">
                  {{ historicoDetalhado.totalComoServo }}
                </div>
              </v-card>
            </v-col>
            <v-col cols="12" sm="4">
              <v-card variant="outlined" class="pa-3 text-center bg-background">
                <div class="text-caption font-weight-bold text-medium-emphasis">COORDENAÇÕES</div>
                <div class="text-h6 font-weight-bold text-success mt-1">
                  {{ historicoDetalhado.totalCoordenacoes }}
                </div>
              </v-card>
            </v-col>
          </v-row>

          <div class="text-subtitle-2 font-weight-bold text-primary mb-2 d-flex align-center">
            <v-icon icon="mdi-account-school" size="18" class="mr-2" />
            1. Acampamentos que Fez (Como Campista)
          </div>

          <v-table density="compact" class="border rounded mb-5">
            <thead>
              <tr class="bg-background">
                <th>Edição / Acampamento</th>
                <th>Paróquia</th>
                <th>Período</th>
                <th class="text-center">Situação</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="cmp in historicoDetalhado.comoCampista" :key="cmp.id">
                <td>
                  <div class="font-weight-bold text-secondary">{{ cmp.edicaoNome }}</div>
                  <div class="text-caption text-medium-emphasis">{{ cmp.modalidade }}</div>
                </td>
                <td class="text-body-2">{{ cmp.paroquiaNome }}</td>
                <td class="text-caption">{{ cmp.dataInicio || '-' }}</td>
                <td class="text-center">
                  <v-chip
                    size="x-small"
                    :color="cmp.statusEdicao === 'ENCERRADO' ? 'success' : 'primary'"
                    variant="flat"
                  >
                    {{ cmp.statusEdicao === 'ENCERRADO' ? 'Concluído' : 'Inscrito' }}
                  </v-chip>
                </td>
              </tr>

              <tr v-if="historicoDetalhado.comoCampista.length === 0">
                <td colspan="4" class="text-body-2 py-3 px-4">
                  <span class="text-medium-emphasis">Registro cadastrado na ficha:</span>
                  <strong class="text-secondary ml-1">
                    Concluiu {{ pessoaHistorico.modalidadeNivelMaximo }}
                  </strong>
                  <span v-if="pessoaHistorico.concluiuCasais" class="ml-1">
                    e <strong>Acampamento de Casais</strong>
                  </span>
                </td>
              </tr>
            </tbody>
          </v-table>

          <div class="text-subtitle-2 font-weight-bold text-primary mb-2 d-flex align-center">
            <v-icon icon="mdi-account-hard-hat" size="18" class="mr-2" />
            2. Todos os Acampamentos em que Serviu (Todas as Paróquias)
          </div>

          <v-table density="compact" class="border rounded mb-3">
            <thead>
              <tr class="bg-background">
                <th>Edição / Frente</th>
                <th>Paróquia</th>
                <th>Equipe</th>
                <th class="text-center">Função</th>
                <th class="text-center">Faltas</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="historicoDetalhado.comoServo.length === 0">
                <td colspan="5" class="text-center text-caption text-medium-emphasis py-4">
                  Nenhuma participação registrada nas edições do sistema ainda.
                </td>
              </tr>

              <tr v-for="srv in historicoDetalhado.comoServo" :key="srv.id">
                <td>
                  <div class="font-weight-bold text-secondary">{{ srv.edicaoNome }}</div>
                  <div class="text-caption text-medium-emphasis">
                    {{ srv.modalidade }} • {{ srv.dataInicio || '-' }}
                  </div>
                </td>
                <td class="text-body-2">
                  {{ srv.paroquiaNome }}
                  <v-chip
                    v-if="srv.outraParoquia"
                    size="x-small"
                    color="teal-darken-1"
                    variant="tonal"
                    class="ml-1"
                  >
                    Outra Paróquia
                  </v-chip>
                </td>
                <td class="font-weight-medium">{{ srv.equipeNome }}</td>
                <td class="text-center">
                  <v-chip
                    size="x-small"
                    :color="srv.funcao === 'COORDENADOR' ? 'primary' : 'secondary'"
                    :variant="srv.funcao === 'COORDENADOR' ? 'flat' : 'tonal'"
                    class="font-weight-bold"
                  >
                    {{ srv.funcao === 'COORDENADOR' ? 'Coordenador' : 'Servo' }}
                  </v-chip>
                </td>
                <td class="text-center">{{ srv.faltas }}</td>
              </tr>
            </tbody>
          </v-table>

          <div v-if="historicoDetalhado.legadoEquipes.length > 0" class="mt-3">
            <div class="text-caption font-weight-bold text-medium-emphasis mb-1">
              Histórico Anterior ao Sistema:
            </div>
            <div class="d-flex flex-wrap ga-1">
              <v-chip
                v-for="leg in historicoDetalhado.legadoEquipes"
                :key="leg"
                size="small"
                color="secondary"
                variant="outlined"
              >
                {{ leg }}
              </v-chip>
            </div>
          </div>
        </v-card-text>

        <v-divider />

        <v-card-actions class="pa-3 justify-end">
          <v-btn
            color="primary"
            variant="tonal"
            prepend-icon="mdi-pencil"
            @click="dialogHistorico = false; abrirModalEditarServo(pessoaHistorico)"
          >
            Editar Cadastro
          </v-btn>
          <v-btn variant="text" @click="dialogHistorico = false">Fechar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Modal 2: Cadastro / Importação por CPF / Edição Mestre -->
    <v-dialog v-model="dialogServo" max-width="640">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          {{ formServo.id ? 'Editar Cadastro do Servo' : 'Cadastrar ou Vincular Servo pelo CPF' }}
        </v-card-title>
        <v-card-text class="mt-2">
          <v-alert
            v-if="passaporteImportado"
            type="success"
            variant="tonal"
            density="compact"
            class="mb-3"
          >
            Passaporte encontrado! Esta pessoa já possui cadastro em outra paróquia — os dados e o histórico dela foram carregados para vincular à <strong>{{ acampaStore.paroquiaAtiva?.nome }}</strong>.
          </v-alert>

          <v-form ref="formServoRef" @submit.prevent="salvarServo">
            <v-row>
              <v-col cols="12" sm="5">
                <v-text-field
                  :model-value="formServo.cpf"
                  label="CPF *"
                  maxlength="14"
                  :rules="[regraCpfObrigatorio]"
                  required
                  append-inner-icon="mdi-magnify"
                  hint="Digite o CPF para buscar"
                  persistent-hint
                  @update:model-value="(v) => (formServo.cpf = mascaraCpf(v))"
                  @click:append-inner="verificarCpfPassaporte"
                  @blur="verificarCpfPassaporte"
                />
              </v-col>
              <v-col cols="12" sm="7">
                <v-text-field
                  v-model="formServo.nomeCompleto"
                  label="Nome Completo *"
                  :rules="[(v) => !!v?.trim() || 'Informe o nome completo']"
                  required
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select
                  v-model="formServo.sexo"
                  :items="[
                    { title: 'Masculino (M)', value: 'M' },
                    { title: 'Feminino (F)', value: 'F' },
                  ]"
                  label="Sexo *"
                  required
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-text-field
                  :model-value="formServo.whatsapp"
                  label="WhatsApp *"
                  maxlength="15"
                  :rules="[regraTelefoneObrigatorio]"
                  required
                  @update:model-value="(v) => (formServo.whatsapp = mascaraTelefone(v))"
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-text-field v-model="formServo.dataNascimento" label="Data Nascimento" type="date" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="formServo.modalidadeNivelMaximo"
                  :items="acampaStore.modalidadesParoquiaAtiva"
                  item-title="label"
                  item-value="codigo"
                  label="Acampamento Concluído *"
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
                  label="Histórico anterior ao sistema (separado por vírgula)"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-checkbox
                  v-model="formServo.concluiuCasais"
                  label="Concluiu Acampamento de Casais"
                  color="primary"
                  hide-details
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-checkbox
                  v-model="formServo.usoImagemAceito"
                  label="Autoriza uso de imagem e voz"
                  color="primary"
                  hide-details
                />
              </v-col>
            </v-row>

            <div class="d-flex justify-end ga-2 mt-4">
              <v-btn variant="text" @click="dialogServo = false">Cancelar</v-btn>
              <v-btn type="submit" color="primary">Salvar e Vincular à Paróquia</v-btn>
            </div>
          </v-form>
        </v-card-text>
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
import {
  mascaraCpf,
  mascaraTelefone,
  validarCpf,
  regraCpfObrigatorio,
} from '@/utils/validadores'

const acampaStore = useAcampamentoStore()
const busca = ref('')
const filtroOrigem = ref('TODOS')

const regraTelefoneObrigatorio = (v) =>
  (!!v && v.replace(/\D/g, '').length >= 10) || 'Informe um WhatsApp válido com DDD'

const pessoasFiltradas = computed(() => {
  const termo = (busca.value || '').toLowerCase().trim()

  return acampaStore.pessoasParoquiaAtiva.filter((p) => {
    const jaServiu = p.historicoCompleto.totalComoServo > 0
    if (filtroOrigem.value === 'JA_SERVIRAM' && !jaServiu) return false
    if (filtroOrigem.value === 'PRIMEIRO_SERVIR' && jaServiu) return false

    if (termo) {
      const equipesServidasTexto = p.historicoCompleto.comoServo
        .map((s) => `${s.equipeNome} ${s.edicaoNome} ${s.modalidade} ${s.paroquiaNome}`)
        .join(' ')
      const campistaTexto = p.historicoCompleto.comoCampista
        .map((c) => `${c.edicaoNome} ${c.modalidade} ${c.paroquiaNome}`)
        .join(' ')

      const alvo = [
        p.nomeCompleto,
        p.cpf,
        p.talentos,
        p.modalidadeNivelMaximo,
        equipesServidasTexto,
        campistaTexto,
        ...(p.historicoEquipes || []),
      ]
        .join(' ')
        .toLowerCase()
      if (!alvo.includes(termo)) return false
    }
    return true
  })
})

const dialogHistorico = ref(false)
const pessoaHistorico = ref(null)

const historicoDetalhado = computed(() => {
  if (!pessoaHistorico.value) {
    return {
      comoCampista: [],
      comoServo: [],
      legadoEquipes: [],
      totalComoCampista: 0,
      totalComoServo: 0,
      totalCoordenacoes: 0,
    }
  }
  return acampaStore.obterHistoricoCompletoPessoa(pessoaHistorico.value.id)
})

function abrirModalHistorico(pessoa) {
  pessoaHistorico.value = pessoa
  dialogHistorico.value = true
}

const formServoRef = ref(null)
const dialogServo = ref(false)
const formServo = ref({})
const historicoTexto = ref('')
const passaporteImportado = ref(false)

function abrirModalNovoServo() {
  passaporteImportado.value = false
  formServo.value = {
    nomeCompleto: '',
    cpf: '',
    sexo: 'M',
    whatsapp: '',
    dataNascimento: '',
    modalidadeNivelMaximo: acampaStore.modalidadeLogada || 'FAC',
    tipoSanguineo: '',
    talentos: '',
    concluiuCasais: false,
    usoImagemAceito: true,
    lgpdAceito: true,
  }
  historicoTexto.value = ''
  dialogServo.value = true
}

function verificarCpfPassaporte() {
  formServo.value.cpf = mascaraCpf(formServo.value.cpf)
  if (formServo.value.id || !validarCpf(formServo.value.cpf)) return

  const existente = acampaStore.buscarPessoaPorCpf(formServo.value.cpf)
  if (existente) {
    passaporteImportado.value = true
    formServo.value = {
      ...existente,
      cpf: mascaraCpf(existente.cpf),
      whatsapp: mascaraTelefone(existente.whatsapp),
    }
    historicoTexto.value = (existente.historicoEquipes || []).join(', ')
  }
}

function abrirModalEditarServo(pessoa) {
  passaporteImportado.value = false
  formServo.value = {
    ...pessoa,
    cpf: mascaraCpf(pessoa.cpf),
    whatsapp: mascaraTelefone(pessoa.whatsapp),
  }
  historicoTexto.value = (pessoa.historicoEquipes || []).join(', ')
  dialogServo.value = true
}

async function salvarServo() {
  const { valid } = await formServoRef.value.validate()
  if (!valid) return

  const historicoEquipes = historicoTexto.value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  acampaStore.salvarPessoaNoBancoUnico({
    ...formServo.value,
    paroquiaId: acampaStore.paroquiaAtivaId,
    historicoEquipes,
  })
  dialogServo.value = false
  textoSnackbar.value = 'Servo salvo e vinculado ao banco desta paróquia!'
  snackbar.value = true
}

const snackbar = ref(false)
const textoSnackbar = ref('')

function copiarLinkAtualizacao(pessoa) {
  const url = `${window.location.origin}/inscricao/equipe/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`
  navigator.clipboard.writeText(url)
  textoSnackbar.value = `Link de atualização de ${pessoa.nomeCompleto} copiado!`
  snackbar.value = true
}
</script>