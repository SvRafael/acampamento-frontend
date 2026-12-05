<template>
  <v-container class="py-6" style="max-width: 860px;">
    <v-card class="overflow-hidden" elevation="4">
      <div class="bg-secondary pa-6 text-white">
        <div class="text-overline text-blue-lighten-3">
          FICHA DE INSCRIÇÃO PARA SERVIR NA EQUIPE • {{ paroquiaEdicao?.nome }}
        </div>
        <h1 class="text-h5 font-weight-bold">{{ edicaoAtual?.nome }}</h1>
        <p class="text-body-2 text-blue-lighten-4 mt-1">
          Frente: {{ edicaoAtual?.modalidade }} • Taxa Equipe: R$ {{ Number(edicaoAtual?.taxaEquipe || 0).toFixed(2) }}
        </p>
      </div>

      <v-card-text v-if="concluido" class="pa-8 text-center">
        <v-icon icon="mdi-check-circle" color="success" size="68" class="mb-3" />
        <h2 class="text-h5 font-weight-bold text-secondary">Ficha de Servo Enviada!</h2>
        <p class="text-body-1 mt-2">
          Seus dados foram salvos no Passaporte Único e vinculados ao <strong>{{ edicaoAtual?.nome }}</strong>.
        </p>

        <v-btn
          color="primary"
          size="large"
          class="mt-5"
          prepend-icon="mdi-qrcode"
          :to="{
            name: 'PagamentoPublico',
            params: { edicaoId: edicaoAtual?.id },
            query: { cpf: form.cpf },
          }"
        >
          Efetuar Pagamento da Taxa Agora
        </v-btn>
      </v-card-text>

      <v-form v-else ref="formRef" class="pa-6" @submit.prevent="enviarFichaEquipe">
        <!-- Busca no Passaporte Único por CPF -->
        <v-card variant="outlined" class="pa-4 mb-5 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            Já participou ou serviu em algum acampamento? Carregue seus dados pelo CPF:
          </div>
          <v-row align="center">
            <v-col cols="12" sm="8">
              <v-text-field
                :model-value="form.cpf"
                label="Digite seu CPF (000.000.000-00) *"
                maxlength="14"
                :rules="[regraCpfObrigatorio]"
                required
                @update:model-value="(v) => (form.cpf = mascaraCpf(v))"
                @blur="buscarCadastroExistente"
              />
            </v-col>
            <v-col cols="12" sm="4">
              <v-btn
                color="primary"
                block
                size="large"
                prepend-icon="mdi-magnify"
                :disabled="!validarCpf(form.cpf)"
                @click="buscarCadastroExistente"
              >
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
            Passaporte encontrado! Confira seus dados abaixo e atualize o que mudou.
          </v-alert>
        </v-card>

        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">1. Dados Pessoais e Saúde</h3>
        <v-row>
          <v-col cols="12" md="8">
            <v-text-field
              v-model="form.nomeCompleto"
              label="Nome Completo *"
              :rules="[(v) => !!v?.trim() || 'Informe o nome completo']"
              required
            />
          </v-col>
          <v-col cols="12" md="4">
            <v-select
              v-model="form.sexo"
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
              v-model="form.dataNascimento"
              label="Data Nascimento *"
              type="date"
              :rules="[(v) => !!v || 'Informe a data de nascimento']"
              required
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field
              :model-value="form.whatsapp"
              label="WhatsApp *"
              maxlength="15"
              :rules="[regraTelefoneObrigatorio]"
              required
              @update:model-value="(v) => (form.whatsapp = mascaraTelefone(v))"
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-select
              v-model="form.tamanhoCamiseta"
              :items="TAMANHOS_CAMISETA"
              label="Tamanho da Camiseta"
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field v-model="form.instagram" label="Instagram" />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field v-model="form.profissao" label="Profissão" />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field v-model="form.tipoSanguineo" label="Tipo Sanguíneo" />
          </v-col>
          <v-col cols="12">
            <v-text-field v-model="form.alergias" label="Possui algum tipo de alergia? (insetos, alimentos, remédios)" />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">2. Caminhada e Acampamentos Concluídos</h3>
        <v-row>
          <v-col cols="12" sm="7">
            <v-select
              v-model="form.modalidadeNivelMaximo"
              :items="modalidadesDaParoquia"
              item-title="label"
              item-value="codigo"
              label="Acampamento que VOCÊ JÁ FEZ *"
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

        <!-- Termos LGPD e Direito de Imagem -->
        <v-card variant="outlined" class="pa-4 mb-4 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            4. Termos de Privacidade (LGPD) e Direito de Imagem
          </div>

          <v-checkbox
            v-model="form.usoImagemAceito"
            color="primary"
            hide-details
            class="mb-2"
          >
            <template #label>
              <span class="text-body-2">
                <strong>[Opcional]</strong> Autorizo o uso gratuito da minha imagem e voz em fotos e vídeos pastorais
                conforme o
                <router-link
                  :to="{ name: 'TermosLgpd', query: { edicaoId: edicaoAtual?.id }, hash: '#direito-imagem' }"
                  target="_blank"
                  class="text-primary font-weight-bold"
                  @click.stop
                >
                  Termo de Direito de Imagem
                </router-link>.
              </span>
            </template>
          </v-checkbox>

          <v-checkbox
            v-model="form.lgpdAceito"
            color="primary"
            :rules="[(v) => !!v || 'O aceite dos termos é obrigatório']"
            required
          >
            <template #label>
              <span class="text-body-2">
                <strong>[Obrigatório] *</strong> Assumo os compromissos de preparação e concordo com os
                <router-link
                  :to="{ name: 'TermosLgpd', query: { edicaoId: edicaoAtual?.id }, hash: '#politica-lgpd' }"
                  target="_blank"
                  class="text-primary font-weight-bold"
                  @click.stop
                >
                  Termos de Uso e Política de Privacidade (LGPD)
                </router-link>.
              </span>
            </template>
          </v-checkbox>
        </v-card>

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          class="mt-3"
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
import { CURSOS_SANTO_ANDRE, TAMANHOS_CAMISETA } from '@/domain/regrasAcampamento'
import {
  mascaraCpf,
  mascaraTelefone,
  validarCpf,
  regraCpfObrigatorio,
} from '@/utils/validadores'

const route = useRoute()
const acampaStore = useAcampamentoStore()

const edicaoAtual = computed(
  () => acampaStore.edicoes.find((e) => e.id === route.params.edicaoId) || acampaStore.edicaoAtiva
)

const paroquiaEdicao = computed(
  () => acampaStore.paroquias.find((p) => p.id === edicaoAtual.value?.paroquiaId) || acampaStore.paroquiaAtiva
)

const modalidadesDaParoquia = computed(() =>
  acampaStore.listarModalidadesDaParoquia(edicaoAtual.value?.paroquiaId)
)

const formRef = ref(null)
const cadastroEncontrado = ref(false)
const concluido = ref(false)

const regraTelefoneObrigatorio = (v) =>
  (!!v && v.replace(/\D/g, '').length >= 10) || 'Informe um WhatsApp válido com DDD'

const form = ref({
  id: null,
  cpf: '',
  nomeCompleto: '',
  sexo: 'M',
  dataNascimento: '',
  whatsapp: '',
  tamanhoCamiseta: 'M',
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
  usoImagemAceito: false,
  lgpdAceito: false,
})

function buscarCadastroExistente() {
  form.value.cpf = mascaraCpf(form.value.cpf)
  if (!validarCpf(form.value.cpf)) {
    cadastroEncontrado.value = false
    return
  }

  const pessoa = acampaStore.buscarPessoaPorCpf(form.value.cpf)
  if (pessoa) {
    cadastroEncontrado.value = true
    form.value = {
      ...form.value,
      ...pessoa,
      cpf: mascaraCpf(pessoa.cpf),
      whatsapp: mascaraTelefone(pessoa.whatsapp),
      lgpdAceito: false,
    }
  } else {
    cadastroEncontrado.value = false
  }
}

onMounted(() => {
  if (route.query.cpf) {
    form.value.cpf = mascaraCpf(String(route.query.cpf))
    buscarCadastroExistente()
  }
})

async function enviarFichaEquipe() {
  const { valid } = await formRef.value.validate()
  if (!valid) return

  const pessoaSalva = acampaStore.salvarPessoaNoBancoUnico({
    id: form.value.id,
    paroquiaId: edicaoAtual.value?.paroquiaId,
    cpf: form.value.cpf,
    nomeCompleto: form.value.nomeCompleto,
    sexo: form.value.sexo,
    dataNascimento: form.value.dataNascimento,
    whatsapp: form.value.whatsapp,
    tamanhoCamiseta: form.value.tamanhoCamiseta,
    instagram: form.value.instagram,
    profissao: form.value.profissao,
    tipoSanguineo: form.value.tipoSanguineo,
    alergias: form.value.alergias,
    modalidadeNivelMaximo: form.value.modalidadeNivelMaximo,
    concluiuCasais: form.value.concluiuCasais,
    sacramentos: form.value.sacramentos,
    cursosSantoAndre: form.value.cursosSantoAndre,
    talentos: form.value.talentos,
    usoImagemAceito: form.value.usoImagemAceito,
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