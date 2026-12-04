<template>
  <v-container class="py-6" style="max-width: 860px;">
    <v-card class="overflow-hidden">
      <div class="bg-secondary pa-6 text-white">
        <div class="text-overline text-blue-lighten-3">FICHA DE INSCRIÇÃO PARA SERVIR NA EQUIPE</div>
        <h1 class="text-h5 font-weight-bold">{{ edicaoAtual?.nome }}</h1>
        <p class="text-body-2 text-blue-lighten-4 mt-1">
          Modalidade: {{ edicaoAtual?.modalidade }} • Taxa Equipe: R$ {{ edicaoAtual?.taxaEquipe?.toFixed(2) }}
        </p>
      </div>

      <v-card-text v-if="concluido" class="pa-8 text-center">
        <v-icon icon="mdi-check-circle" color="success" size="64" class="mb-3" />
        <h2 class="text-h5 font-weight-bold text-secondary">Ficha de Servo Enviada!</h2>
        <p class="text-body-1 mt-2">
          Seus dados foram salvos no Banco Único de Servos e vinculados ao <strong>{{ edicaoAtual?.nome }}</strong>.
        </p>
      </v-card-text>

      <v-form v-else class="pa-6" @submit.prevent="enviarFichaEquipe">
        <!-- Busca Rápida no Banco Único de Servos -->
        <v-card variant="outlined" class="pa-4 mb-5 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            Já serviu em algum acampamento da paróquia?
          </div>
          <v-row align="center">
            <v-col cols="12" sm="8">
              <v-text-field
                v-model="form.cpf"
                label="Digite seu CPF para carregar seus dados anteriores *"
                hide-details
                required
              />
            </v-col>
            <v-col cols="12" sm="4">
              <v-btn color="primary" block prepend-icon="mdi-magnify" @click="buscarCadastroExistente">
                Buscar Cadastro
              </v-btn>
            </v-col>
          </v-row>

          <v-alert
            v-if="cadastroEncontrado"
            type="success"
            variant="tonal"
            density="compact"
            class="mt-3"
          >
            Cadastro encontrado no Banco Único! Confira seus dados abaixo e atualize o que mudou.
          </v-alert>
        </v-card>

        <!-- 1. Dados Pessoais -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">1. Dados Pessoais e Saúde</h3>
        <v-row>
          <v-col cols="12" md="8">
            <v-text-field v-model="form.nomeCompleto" label="Nome Completo *" required />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field v-model="form.dataNascimento" label="Data Nascimento *" type="date" required />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.whatsapp" label="WhatsApp *" required />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.instagram" label="Instagram" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.profissao" label="Profissão" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.tipoSanguineo" label="Tipo Sanguíneo" />
          </v-col>
          <v-col cols="12">
            <v-text-field v-model="form.alergias" label="Possui algum tipo de alergia? (insetos, alimentos, remédios)" />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <!-- 2. Caminhada na Igreja e Elegibilidade -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">2. Caminhada e Acampamentos Concluídos</h3>
        <v-row>
          <v-col cols="12" sm="7">
            <v-select
              v-model="form.modalidadeNivelMaximo"
              :items="LISTA_MODALIDADES"
              item-title="label"
              item-value="codigo"
              label="Acampamento mais alto que VOCÊ JÁ FEZ *"
              required
            />
          </v-col>
          <v-col cols="12" sm="5" class="d-flex align-center">
            <v-checkbox
              v-model="form.concluiuCasais"
              label="Já fiz Acampa de Casais"
              color="primary"
              hide-details
            />
          </v-col>

          <v-col cols="12">
            <div class="d-flex flex-wrap ga-4">
              <v-checkbox v-model="form.sacramentos" label="Batizado" value="Batismo" hide-details />
              <v-checkbox v-model="form.sacramentos" label="1ª Eucaristia" value="1ª Eucaristia" hide-details />
              <v-checkbox v-model="form.sacramentos" label="Crismado" value="Crisma" hide-details />
            </div>
          </v-col>

          <v-col cols="12">
            <v-select
              v-model="form.cursosSantoAndre"
              :items="CURSOS_SANTO_ANDRE"
              label="Cursos da Escola Santo André concluídos"
              multiple
              chips
            />
          </v-col>

          <v-col cols="12">
            <v-text-field
              v-model="form.talentos"
              label="Algo que gostaria que soubéssemos (toco violão, canto, design, culinária, elétrica...)"
            />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <!-- 3. Disponibilidade e Compromissos -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">3. Disponibilidade nas Formações e Vínculos</h3>
        <v-switch
          v-model="form.servindoOutroAcampamento"
          label="Está servindo em algum outro acampamento no momento?"
          color="warning"
        />
        <v-text-field
          v-if="form.servindoOutroAcampamento"
          v-model="form.qualOutroAcampamento"
          label="Qual acampamento e equipe?"
          class="mb-3"
        />

        <div class="text-body-2 font-weight-bold mb-2">
          Marque as datas em que você NÃO terá disponibilidade:
        </div>
        <div class="d-flex flex-wrap ga-3 mb-4">
          <v-checkbox
            v-for="dataF in edicaoAtual?.datasFormacoes || []"
            :key="dataF"
            v-model="form.indisponibilidadeDatas"
            :label="dataF"
            :value="dataF"
            color="warning"
            hide-details
          />
        </div>

        <v-checkbox
          v-model="form.lgpdAceito"
          color="primary"
          required
          label="Assumo os compromissos espirituais de preparação e autorizo o uso dos meus dados cadastrais pela Direção conforme a LGPD."
        />

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          class="mt-4"
          :disabled="!form.lgpdAceito"
        >
          Confirmar Inscrição na Equipe
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { LISTA_MODALIDADES, CURSOS_SANTO_ANDRE } from '@/domain/regrasAcampamento'

const route = useRoute()
const acampaStore = useAcampamentoStore()

const edicaoAtual = computed(
  () => acampaStore.edicoes.find((e) => e.id === route.params.edicaoId) || acampaStore.edicaoAtiva
)

const cadastroEncontrado = ref(false)
const concluido = ref(false)

const form = ref({
  id: null,
  cpf: '',
  nomeCompleto: '',
  dataNascimento: '',
  whatsapp: '',
  instagram: '',
  profissao: '',
  tipoSanguineo: '',
  alergias: '',
  modalidadeNivelMaximo: 'FAC',
  concluiuCasais: false,
  sacramentos: [],
  cursosSantoAndre: [],
  talentos: '',
  servindoOutroAcampamento: false,
  qualOutroAcampamento: '',
  indisponibilidadeDatas: [],
  lgpdAceito: false,
})

function buscarCadastroExistente() {
  const pessoa = acampaStore.buscarPessoaPorCpf(form.value.cpf)
  if (pessoa) {
    cadastroEncontrado.value = true
    form.value = {
      ...form.value,
      ...pessoa,
      lgpdAceito: false,
    }
  } else {
    cadastroEncontrado.value = false
  }
}

onMounted(() => {
  if (route.query.cpf) {
    form.value.cpf = String(route.query.cpf)
    buscarCadastroExistente()
  }
})

function enviarFichaEquipe() {
  const pessoaSalva = acampaStore.salvarPessoaNoBancoUnico({
    id: form.value.id,
    cpf: form.value.cpf,
    nomeCompleto: form.value.nomeCompleto,
    dataNascimento: form.value.dataNascimento,
    whatsapp: form.value.whatsapp,
    instagram: form.value.instagram,
    profissao: form.value.profissao,
    tipoSanguineo: form.value.tipoSanguineo,
    alergias: form.value.alergias,
    modalidadeNivelMaximo: form.value.modalidadeNivelMaximo,
    concluiuCasais: form.value.concluiuCasais,
    sacramentos: form.value.sacramentos,
    cursosSantoAndre: form.value.cursosSantoAndre,
    talentos: form.value.talentos,
    lgpdAceito: true,
  })

  acampaStore.alocarServoNaEdicao({
    edicaoId: edicaoAtual.value?.id,
    pessoaId: pessoaSalva.id,
    equipeAlocada: null,
    funcao: 'SERVO',
    servindoOutroAcampamento: form.value.servindoOutroAcampamento,
    qualOutroAcampamento: form.value.qualOutroAcampamento,
    indisponibilidadeDatas: form.value.indisponibilidadeDatas,
  })

  concluido.value = true
}
</script>