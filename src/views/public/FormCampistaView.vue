<template>
  <v-container class="py-6" style="max-width: 880px">
    <v-card class="overflow-hidden" elevation="4">
      <!-- Cabeçalho -->
      <div class="bg-secondary pa-6 text-white">
        <div class="text-overline text-blue-lighten-3">
          FICHA DE INSCRIÇÃO DE CAMPISTA • {{ paroquiaEdicao?.nome }}
        </div>
        <h1 class="text-h5 font-weight-bold">{{ edicaoAtual?.nome }}</h1>
        <p class="text-body-2 text-blue-lighten-4 mt-1">
          Frente: {{ edicaoAtual?.modalidade }} • Local: {{ edicaoAtual?.localEvento }} • Taxa: R$
          {{ Number(edicaoAtual?.taxaCampista || 0).toFixed(2) }}
        </p>
      </div>

      <!-- Tela de Confirmação -->
      <v-card-text v-if="concluido" class="pa-8 text-center">
        <v-icon icon="mdi-check-circle" color="success" size="68" class="mb-3" />
        <h2 class="text-h5 font-weight-bold text-secondary">Inscrição Realizada com Sucesso!</h2>
        <p class="text-body-1 mt-2">
          Inscrição <strong>#{{ inscricaoGerada?.numeroInscricao }}</strong> registrada para
          <strong>{{ inscricaoGerada?.nomeCompleto }}</strong> no
          <strong>{{ edicaoAtual?.nome }}</strong
          >.
        </p>
        <p class="text-body-2 text-medium-emphasis mt-2">
          Acompanhe as orientações da secretaria paroquial pelo WhatsApp cadastrado.
        </p>

        <v-btn
          v-if="inscricaoGerada?.cpf"
          color="primary"
          size="large"
          class="mt-5"
          prepend-icon="mdi-qrcode"
          :to="{
            name: 'PagamentoPublico',
            params: { edicaoId: edicaoAtual?.id },
            query: { cpf: inscricaoGerada.cpf },
          }"
        >
          Efetuar Pagamento da Taxa Agora
        </v-btn>
      </v-card-text>

      <!-- Formulário Público -->
      <v-form v-else ref="formRef" class="pa-6" @submit.prevent="enviarInscricao">
        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">
          1. Identificação do(a) Campista
        </h3>
        <v-row>
          <v-col cols="12" md="8">
            <v-text-field
              v-model="form.nomeCompleto"
              label="Nome Completo do(a) Campista *"
              :rules="[(v) => !!v?.trim() || 'Informe o nome completo']"
              required
            />
          </v-col>

          <v-col cols="12" md="4">
            <v-text-field
              :model-value="form.cpf"
              label="CPF do Campista (Opcional)"
              maxlength="14"
              :rules="[regraCpfOpcional]"
              hint="Facilita pagamento online e histórico futuro"
              persistent-hint
              @update:model-value="(v) => (form.cpf = mascaraCpf(v))"
            />
          </v-col>

          <v-col cols="12" sm="4">
            <v-text-field
              v-model="form.dataNascimento"
              label="Data de Nascimento *"
              type="date"
              :rules="[(v) => !!v || 'Informe a data de nascimento']"
              required
            />
          </v-col>

          <v-col cols="12" sm="4">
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
            <v-select
              v-model="form.tamanhoCamiseta"
              :items="TAMANHOS_CAMISETA"
              label="Tamanho da Camiseta *"
              required
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              :model-value="form.celularCampista"
              label="WhatsApp do(a) Campista (se possuir)"
              maxlength="15"
              :rules="[regraTelefoneOpcional]"
              @update:model-value="(v) => (form.celularCampista = mascaraTelefone(v))"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field v-model="form.escola" label="Escola / Série ou Faculdade" />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">
          2. Filiação e Contato do Responsável
        </h3>
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.nomePai" label="Nome do Pai" />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field v-model="form.nomeMae" label="Nome da Mãe" />
          </v-col>

          <v-col cols="12" sm="5">
            <v-text-field
              v-model="form.responsavelNome"
              label="Nome do Responsável Legal *"
              :rules="[(v) => !!v?.trim() || 'Informe o nome do responsável']"
              required
            />
          </v-col>
          <v-col cols="12" sm="3">
            <v-text-field
              v-model="form.responsavelRg"
              label="RG do Responsável *"
              :rules="[(v) => !!v?.trim() || 'Informe o RG']"
              required
            />
          </v-col>
          <v-col cols="12" sm="4">
            <v-text-field
              :model-value="form.telefoneResponsavel"
              label="WhatsApp do Responsável *"
              maxlength="15"
              :rules="[regraTelefoneObrigatorio]"
              required
              @update:model-value="(v) => (form.telefoneResponsavel = mascaraTelefone(v))"
            />
          </v-col>

          <v-col cols="12">
            <v-text-field
              v-model="form.familiarTrabalhando"
              label="Possui algum familiar servindo na equipe desta edição? (Informe o nome)"
              hint="Ajuda a direção a evitar conflitos de equipe"
              persistent-hint
            />
          </v-col>
        </v-row>

        <v-divider class="my-4" />

        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">3. Caminhada Cristã</h3>
        <div class="d-flex flex-wrap ga-4 mb-2">
          <v-checkbox v-model="form.sacramentos" label="Batizado" value="Batismo" hide-details />
          <v-checkbox
            v-model="form.sacramentos"
            label="1ª Eucaristia"
            value="1ª Eucaristia"
            hide-details
          />
          <v-checkbox v-model="form.sacramentos" label="Crismado" value="Crisma" hide-details />
          <v-checkbox
            v-model="form.fezMirim"
            label="Já fez Acampamento Mirim"
            color="primary"
            hide-details
          />
        </div>

        <v-divider class="my-4" />

        <h3 class="text-subtitle-1 font-weight-bold text-primary mb-3">
          4. Ficha Médica e Medicamentos (Sigilo LGPD)
        </h3>
        <v-switch
          v-model="form.possuiAlertaMedico"
          label="Possui alergia alimentar/medicamentosa, asma, diabetes ou restrição médica?"
          color="error"
        />

        <v-textarea
          v-model="form.descricaoMedica"
          label="Descreva alergias, restrições ou cuidados médicos importantes"
          rows="2"
          class="mb-3"
        />

        <!-- Medicamentos Contínuos -->
        <v-card variant="outlined" class="pa-4 mb-5 bg-background">
          <div class="d-flex justify-space-between align-center mb-2">
            <span class="text-subtitle-2 font-weight-bold text-secondary">
              Medicamentos de Uso Contínuo (Horários)
            </span>
            <v-btn
              size="small"
              color="primary"
              variant="tonal"
              prepend-icon="mdi-plus"
              @click="adicionarMedicamento"
            >
              Adicionar Remédio
            </v-btn>
          </div>

          <div
            v-if="form.medicamentosContinuos.length === 0"
            class="text-caption text-medium-emphasis"
          >
            Nenhum medicamento contínuo informado.
          </div>

          <v-row
            v-for="(med, idx) in form.medicamentosContinuos"
            :key="idx"
            dense
            align="center"
            class="mt-2"
          >
            <v-col cols="12" sm="4">
              <v-text-field
                v-model="med.nome"
                label="Nome do Remédio"
                density="compact"
                hide-details
              />
            </v-col>
            <v-col cols="4" sm="2">
              <v-text-field
                v-model="med.manha"
                label="Manhã"
                placeholder="08:00"
                density="compact"
                hide-details
              />
            </v-col>
            <v-col cols="4" sm="2">
              <v-text-field
                v-model="med.tarde"
                label="Tarde"
                placeholder="14:00"
                density="compact"
                hide-details
              />
            </v-col>
            <v-col cols="3" sm="3">
              <v-text-field
                v-model="med.noite"
                label="Noite"
                placeholder="21:00"
                density="compact"
                hide-details
              />
            </v-col>
            <v-col cols="1" class="text-right">
              <v-btn
                icon="mdi-delete"
                size="x-small"
                color="error"
                variant="text"
                @click="removerMedicamento(idx)"
              />
            </v-col>
          </v-row>
        </v-card>

        <!-- Consentimentos LGPD & Direito de Imagem -->
        <v-card variant="outlined" class="pa-4 mb-4 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            5. Autorizações do Responsável Legal (LGPD & Direito de Imagem)
          </div>

          <v-checkbox v-model="form.usoImagemAceito" color="primary" hide-details class="mb-2">
            <template #label>
              <span class="text-body-2">
                <strong>[Opcional]</strong> Autorizo o uso gratuito da imagem e voz do(a) campista
                em registros fotográficos e vídeos pastorais da paróquia, nos termos do
                <router-link
                  :to="{
                    name: 'TermosLgpd',
                    query: { edicaoId: edicaoAtual?.id },
                    hash: '#direito-imagem',
                  }"
                  target="_blank"
                  class="text-primary font-weight-bold"
                  @click.stop
                >
                  Termo de Direito de Imagem </router-link
                >.
              </span>
            </template>
          </v-checkbox>

          <v-checkbox
            v-model="form.autorizacaoAceita"
            color="primary"
            :rules="[(v) => !!v || 'O aceite do responsável é obrigatório']"
            required
          >
            <template #label>
              <span class="text-body-2">
                <strong>[Obrigatório] *</strong> Declaro ser responsável legal pelo(a) inscrito(a),
                autorizo sua participação e atendimento médico emergencial, e concordo com os
                <router-link
                  :to="{
                    name: 'TermosLgpd',
                    query: { edicaoId: edicaoAtual?.id },
                    hash: '#politica-lgpd',
                  }"
                  target="_blank"
                  class="text-primary font-weight-bold"
                  @click.stop
                >
                  Termos de Uso e Política de Privacidade (LGPD) </router-link
                >.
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
          :disabled="!form.autorizacaoAceita"
        >
          Confirmar Inscrição do Campista
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { publicoApi } from "@/services/api";
import { TAMANHOS_CAMISETA } from "@/domain/regrasAcampamento";
import { mascaraCpf, mascaraTelefone, regraCpfOpcional } from "@/utils/validadores";

const route = useRoute();
const edicaoAtual = ref(null);
const paroquiaEdicao = ref(null);
const carregando = ref(true);
const enviando = ref(false);
const erroApi = ref("");

const formRef = ref(null);
const concluido = ref(false);
const inscricaoGerada = ref(null);

const regraTelefoneObrigatorio = (v) =>
  (!!v && v.replace(/\D/g, "").length >= 10) || "Informe um WhatsApp válido com DDD";

const regraTelefoneOpcional = (v) => !v || v.replace(/\D/g, "").length >= 10 || "Telefone inválido";

const form = ref({
  nomeCompleto: "",
  cpf: "",
  dataNascimento: "",
  sexo: "M",
  celularCampista: "",
  redeSocial: "",
  nomePai: "",
  nomeMae: "",
  responsavelNome: "",
  responsavelRg: "",
  telefoneResponsavel: "",
  escola: "",
  sacramentos: [],
  fezMirim: false,
  tamanhoCamiseta: "M",
  familiarTrabalhando: "",
  possuiAlertaMedico: false,
  descricaoMedica: "",
  medicamentosContinuos: [],
  usoImagemAceito: false,
  autorizacaoAceita: false,
});

onMounted(async () => {
  try {
    const dados = await publicoApi.obterEdicao(route.params.edicaoId);
    edicaoAtual.value = dados;
    paroquiaEdicao.value = {
      id: dados.paroquiaId,
      nome: dados.paroquiaNome,
      cidade: dados.paroquiaCidade,
    };
  } catch (err) {
    erroApi.value = err.message;
  } finally {
    carregando.value = false;
  }
});

function adicionarMedicamento() {
  form.value.medicamentosContinuos.push({ nome: "", manha: "", tarde: "", noite: "" });
}

function removerMedicamento(index) {
  form.value.medicamentosContinuos.splice(index, 1);
}

async function enviarInscricao() {
  const { valid } = await formRef.value.validate();
  if (!valid) return;

  enviando.value = true;
  erroApi.value = "";
  try {
    const salvo = await publicoApi.inscreverCampista(route.params.edicaoId, form.value);
    inscricaoGerada.value = salvo;
    concluido.value = true;
  } catch (err) {
    erroApi.value = err.message;
  } finally {
    enviando.value = false;
  }
}
</script>
