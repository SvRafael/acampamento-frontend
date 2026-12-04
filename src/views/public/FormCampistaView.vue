<template>
  <v-container class="py-6" style="max-width: 860px;">
    <v-card class="overflow-hidden">
      <div class="bg-secondary pa-6 text-white">
        <div class="text-overline text-blue-lighten-3">FICHA DE INSCRIÇÃO DE CAMPISTA</div>
        <h1 class="text-h5 font-weight-bold">{{ edicaoAtual?.nome }}</h1>
        <p class="text-body-2 text-blue-lighten-4 mt-1">
          Local: {{ edicaoAtual?.localEvento }} • Taxa de Inscrição: R$ {{ edicaoAtual?.taxaCampista?.toFixed(2) }}
        </p>
      </div>

      <v-card-text v-if="inscricaoConcluida" class="pa-8 text-center">
        <v-icon icon="mdi-check-circle" color="success" size="64" class="mb-3" />
        <h2 class="text-h5 font-weight-bold text-secondary">Inscrição Registrada com Sucesso!</h2>
        <p class="text-body-1 mt-2">
          Protocolo Nº <strong>#{{ numeroGerado }}</strong> para <strong>{{ form.nomeCompleto }}</strong>.
        </p>
        <v-alert type="info" variant="tonal" class="mt-4 text-left">
          A confirmação final da vaga ocorre após o pagamento da taxa de
          <strong>R$ {{ edicaoAtual?.taxaCampista?.toFixed(2) }}</strong>.
        </v-alert>
      </v-card-text>

      <v-form v-else class="pa-6" @submit.prevent="enviarInscricao">
        <!-- 1. Dados Pessoais -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">1. Dados Pessoais do Campista</h3>
        <v-row>
          <v-col cols="12" md="8">
            <v-text-field v-model="form.nomeCompleto" label="Nome Completo *" required />
          </v-col>
          <v-col cols="12" sm="6" md="4">
            <v-text-field v-model="form.dataNascimento" label="Data de Nascimento *" type="date" required />
          </v-col>
          <v-col cols="6" sm="3">
            <v-select v-model="form.sexo" :items="['M', 'F']" label="Sexo *" required />
          </v-col>
          <v-col cols="6" sm="3">
            <v-text-field v-model="form.altura" label="Altura (ex: 1,65)" />
          </v-col>
          <v-col cols="6" sm="3">
            <v-text-field v-model="form.peso" label="Peso (ex: 58kg)" />
          </v-col>
          <v-col cols="6" sm="3">
            <v-select v-model="form.tamanhoCamiseta" :items="TAMANHOS_CAMISETA" label="Camiseta *" required />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.celularCampista" label="Celular / WhatsApp do Campista" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.escola" label="Escola e Ano Escolar" />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <!-- 2. Filiação e Contatos -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">2. Filiação e Vínculos</h3>
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.nomePai" label="Nome do Pai" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.nomeMae" label="Nome da Mãe *" required />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.telefoneResponsavel" label="Telefone / WhatsApp Responsável *" required />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.familiarTrabalhando"
              label="Algum familiar vai trabalhar na equipe? (Informe o nome)"
            />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <!-- 3. Vida Cristã -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">3. Vida Cristã e Sacramentos</h3>
        <v-row>
          <v-col cols="12">
            <div class="d-flex flex-wrap ga-4">
              <v-checkbox v-model="form.sacramentos" label="Batizado" value="Batismo" hide-details />
              <v-checkbox v-model="form.sacramentos" label="1ª Eucaristia" value="1ª Eucaristia" hide-details />
              <v-checkbox v-model="form.sacramentos" label="Crismado" value="Crisma" hide-details />
              <v-checkbox v-model="form.fezMirim" label="Já fez o Acampamento Mirim" hide-details />
            </div>
          </v-col>
          <v-col cols="12">
            <v-select
              v-model="form.cursosSantoAndre"
              :items="CURSOS_SANTO_ANDRE"
              label="Cursos da Escola Santo André já concluídos"
              multiple
              chips
            />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <!-- 4. Ficha Médica (LGPD) -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-2">4. Ficha Médica (Acesso Restrito à Saúde)</h3>
        <v-switch
          v-model="form.possuiAlertaMedico"
          label="Possui alguma alergia, enfermidade, deficiência ou faz uso de medicamento contínuo?"
          color="error"
        />

        <v-textarea
          v-model="form.descricaoMedica"
          label="Descreva alergias, enfermidades, plano de saúde e analgésico usual (ex: Dipirona / Paracetamol)"
          rows="3"
        />

        <!-- Grade Horária de Medicamentos Contínuos -->
        <div class="mb-4">
          <div class="d-flex justify-space-between align-center mb-2">
            <span class="text-body-2 font-weight-bold">Medicamentos de Uso Contínuo (se houver):</span>
            <v-btn size="small" variant="tonal" color="primary" prepend-icon="mdi-plus" @click="adicionarMedicamento">
              Adicionar Remédio
            </v-btn>
          </div>
          <v-row v-for="(med, idx) in form.medicamentosContinuos" :key="idx" dense>
            <v-col cols="12" sm="5">
              <v-text-field v-model="med.nome" label="Nome do Remédio" density="compact" />
            </v-col>
            <v-col cols="4" sm="2">
              <v-text-field v-model="med.manha" label="Manhã" density="compact" />
            </v-col>
            <v-col cols="4" sm="2">
              <v-text-field v-model="med.tarde" label="Tarde" density="compact" />
            </v-col>
            <v-col cols="4" sm="3" class="d-flex align-center ga-1">
              <v-text-field v-model="med.noite" label="Noite" density="compact" />
              <v-btn icon="mdi-delete" size="x-small" color="error" variant="text" @click="form.medicamentosContinuos.splice(idx, 1)" />
            </v-col>
          </v-row>
        </div>

        <v-divider class="my-4" />

        <!-- 5. Autorização do Responsável e LGPD -->
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">5. Autorização do Responsável Legal & LGPD</h3>
        <v-row>
          <v-col cols="12" sm="7">
            <v-text-field v-model="form.responsavelNome" label="Nome Completo do Responsável Legal *" required />
          </v-col>
          <v-col cols="12" sm="5">
            <v-text-field v-model="form.responsavelRg" label="RG do Responsável *" required />
          </v-col>
        </v-row>

<v-card variant="outlined" class="pa-4 mb-4 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            Autorizações do Responsável Legal (LGPD & Direito de Imagem)
          </div>

          <!-- Uso de Imagem do Campista (Opcional) -->
          <v-checkbox
            v-model="form.usoImagemAceito"
            color="primary"
            hide-details
            class="mb-2"
          >
            <template #label>
              <span class="text-body-2">
                <strong>[Opcional]</strong> Autorizo o uso gratuito da imagem e voz do(a) campista em registros fotográficos
                e vídeos pastorais da paróquia, nos termos do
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

          <!-- Consentimento Obrigatório LGPD (Art. 14) e Participação -->
          <v-checkbox
            v-model="form.autorizacaoAceita"
            color="primary"
            required
            hide-details
          >
            <template #label>
              <span class="text-body-2">
                <strong>[Obrigatório] *</strong> Declaro ser responsável legal pelo(a) inscrito(a), autorizo sua participação
                e atendimento médico emergencial, e concordo com os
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
          class="mt-4"
          :disabled="!form.autorizacaoAceita"
        >
          Finalizar Inscrição do Campista
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { TAMANHOS_CAMISETA, CURSOS_SANTO_ANDRE } from '@/domain/regrasAcampamento'

const route = useRoute()
const acampaStore = useAcampamentoStore()

const edicaoAtual = computed(
  () => acampaStore.edicoes.find((e) => e.id === route.params.edicaoId) || acampaStore.edicaoAtiva
)

const inscricaoConcluida = ref(false)
const numeroGerado = ref(0)

const form = ref({
  nomeCompleto: '',
  dataNascimento: '',
  sexo: 'M',
  altura: '',
  peso: '',
  celularCampista: '',
  escola: '',
  nomePai: '',
  nomeMae: '',
  telefoneResponsavel: '',
  familiarTrabalhando: '',
  sacramentos: [],
  fezMirim: false,
  cursosSantoAndre: [],
  tamanhoCamiseta: 'M',
  possuiAlertaMedico: false,
  descricaoMedica: '',
  medicamentosContinuos: [],
  responsavelNome: '',
  responsavelRg: '',
  autorizacaoAceita: false,
})

function adicionarMedicamento() {
  form.value.medicamentosContinuos.push({ nome: '', manha: '', tarde: '', noite: '' })
}

function enviarInscricao() {
  const criado = acampaStore.registrarCampista({
    edicaoId: edicaoAtual.value?.id,
    ...form.value,
  })
  numeroGerado.value = criado.numeroInscricao
  inscricaoConcluida.value = true
}
</script>