<template>
  <v-container class="py-6" style="max-width: 860px">
    <v-card v-if="carregando" class="pa-8 text-center">
      <v-progress-circular indeterminate color="primary" size="48" class="mb-3" />
      <div class="text-body-1 text-medium-emphasis">Carregando formulário de inscrição...</div>
    </v-card>

    <v-alert v-else-if="erroCarga" type="error" variant="tonal" class="my-6">
      {{ erroCarga }}
    </v-alert>

    <v-alert v-else-if="edicao?.status === 'ENCERRADO'" type="warning" variant="tonal" class="my-6">
      As inscrições para <strong>{{ edicao?.nome }}</strong> já foram encerradas.
    </v-alert>

    <v-card v-else-if="inscricaoConcluida" class="pa-6 text-center">
      <v-icon icon="mdi-check-circle" color="success" size="64" class="mb-3" />
      <h2 class="text-h5 font-weight-bold text-secondary mb-2">Inscrição de Equipe Enviada!</h2>
      <p class="text-body-2 text-medium-emphasis mb-2">
        Seus dados foram registrados para a edição <strong>{{ edicao?.nome }}</strong> ({{
          edicao?.paroquiaNome
        }}).
      </p>

      <v-chip color="primary" variant="tonal" size="large" class="font-weight-bold mb-4">
        Valor Total da Inscrição: {{ formatarMoeda(resumoPagamento.total) }}
      </v-chip>

      <v-alert
        v-if="!elegibilidadeAtual.apto"
        type="warning"
        variant="tonal"
        class="text-left mb-4"
      >
        <strong>Aviso de Elegibilidade:</strong> {{ elegibilidadeAtual.motivo }}
        Sua ficha ficará sinalizada para avaliação da Direção Geral.
      </v-alert>

      <div class="d-flex flex-wrap justify-center ga-3 mt-4">
        <v-btn
          color="primary"
          size="large"
          prepend-icon="mdi-cash-fast"
          :to="`/pagamento/${edicaoId}`"
        >
          Ir para Pagamento
        </v-btn>
        <v-btn variant="outlined" color="secondary" @click="resetarFormulario">
          Nova Inscrição
        </v-btn>
      </div>
    </v-card>

    <v-card v-else class="overflow-hidden rounded-lg" elevation="4">
      <div class="bg-secondary pa-6 text-white">
        <div class="text-overline text-blue-lighten-3">
          {{ edicao?.paroquiaNome }}
          <span v-if="edicao?.paroquiaCidade">• {{ edicao.paroquiaCidade }}</span>
        </div>
        <h1 class="text-h5 font-weight-bold">
          Inscrição para Equipe de Trabalho — {{ edicao?.nome }}
        </h1>
        <p class="text-body-2 text-blue-lighten-4 mt-1">
          <span v-if="edicao?.localEvento">{{ edicao.localEvento }} • </span>
          Taxa de Equipe: <strong>{{ formatarMoeda(edicao?.taxaEquipe) }}</strong>
          <span v-if="Number(edicao?.valorCamisetaTema) > 0">
            • Camiseta Tema: <strong>{{ formatarMoeda(edicao.valorCamisetaTema) }}</strong>
          </span>
          <span v-if="Number(edicao?.valorCamisetaServir) > 0">
            • Camiseta Servir: <strong>{{ formatarMoeda(edicao.valorCamisetaServir) }}</strong>
          </span>
        </p>
      </div>

      <v-card-text class="pa-6">
        <v-alert v-if="erroEnvio" type="error" variant="tonal" class="mb-4">
          {{ erroEnvio }}
        </v-alert>

        <v-alert
          v-if="passaporteEncontrado"
          type="info"
          variant="tonal"
          density="compact"
          class="mb-4"
        >
          Encontramos seu cadastro no Passaporte Único! Seus dados foram preenchidos automaticamente
          — confira e atualize se necessário.
        </v-alert>

        <v-form ref="formRef" @submit.prevent="enviarInscricao">
          <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">1. Dados Pessoais</div>

          <v-row>
            <v-col cols="12" sm="4">
              <v-text-field
                v-model="form.cpf"
                label="CPF *"
                placeholder="000.000.000-00"
                :loading="buscandoCpf"
                :rules="[
                  (v) => !!v?.trim() || 'Informe o CPF',
                  (v) => v.replace(/\D/g, '').length === 11 || 'CPF deve ter 11 dígitos',
                ]"
                required
                @blur="consultarCpfNoPassaporte"
              />
            </v-col>

            <v-col cols="12" sm="8">
              <v-text-field
                v-model="form.nomeCompleto"
                label="Nome Completo *"
                :rules="[(v) => !!v?.trim() || 'Informe seu nome completo']"
                required
              />
            </v-col>

            <v-col cols="12" sm="4">
              <v-select
                v-model="form.sexo"
                :items="[
                  { title: 'Masculino', value: 'M' },
                  { title: 'Feminino', value: 'F' },
                ]"
                label="Sexo *"
                :rules="[(v) => !!v || 'Selecione o sexo']"
                required
              />
            </v-col>

            <v-col cols="12" sm="4">
              <v-text-field v-model="form.dataNascimento" label="Data de Nascimento" type="date" />
            </v-col>

            <v-col cols="12" sm="4">
              <v-text-field
                v-model="form.whatsapp"
                label="WhatsApp *"
                placeholder="(00) 00000-0000"
                :rules="[(v) => !!v?.trim() || 'Informe o WhatsApp']"
                required
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field v-model="form.instagram" label="Instagram" placeholder="@seuusuario" />
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field v-model="form.profissao" label="Profissão / Área de Atuação" />
            </v-col>
          </v-row>

          <v-divider class="my-5" />

          <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
            2. Caminhada & Acampamentos Concluídos
          </div>

          <v-row>
            <v-col cols="12">
              <v-select
                v-model="form.modalidadesConcluidas"
                :items="opcoesModalidades"
                item-title="label"
                item-value="codigo"
                label="Acampamentos que você já fez e concluiu"
                hint="Você pode selecionar mais de um acampamento (ex.: FAC, JOAM, Acampamento de Casais)"
                persistent-hint
                multiple
                chips
                closable-chips
              />
            </v-col>

            <v-col v-if="form.modalidadesConcluidas.length > 0" cols="12">
              <v-alert
                :type="elegibilidadeAtual.apto ? 'success' : 'warning'"
                variant="tonal"
                density="compact"
              >
                <strong>Status para {{ modalidadeAlvoEdicao }}:</strong>
                {{ elegibilidadeAtual.motivo }}
              </v-alert>
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="form.sacramentos"
                :items="SACRAMENTOS"
                label="Sacramentos Recebidos"
                multiple
                chips
                closable-chips
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="form.cursosSantoAndre"
                :items="CURSOS_SANTO_ANDRE"
                label="Cursos Escola de Santo André"
                multiple
                chips
                closable-chips
              />
            </v-col>

            <v-col cols="12">
              <v-text-field
                v-model="form.talentos"
                label="Talentos / Habilidades (ex.: toca violão, canta, enfermagem, cozinha, elétrica)"
              />
            </v-col>

            <v-col cols="12" class="mt-2">
              <HistoricoEquipesInput
                ref="historicoInputRef"
                v-model="form.historicoEquipes"
                :equipes-disponiveis="edicao?.equipesParoquia"
                :frentes-disponiveis="opcoesModalidades"
              />
            </v-col>
          </v-row>

          <v-divider class="my-5" />

          <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
            3. Disponibilidade & Compromissos
          </div>

          <v-row>
            <v-col cols="12">
              <v-switch
                v-model="form.servindoOutroAcampamento"
                color="primary"
                hide-details
                label="Está servindo ou inscrito em outro acampamento no mesmo período?"
              />
            </v-col>

            <v-col v-if="form.servindoOutroAcampamento" cols="12">
              <v-text-field
                v-model="form.qualOutroAcampamento"
                label="Qual acampamento / paróquia?"
              />
            </v-col>

            <v-col v-if="edicao?.datasFormacoes?.length" cols="12">
              <v-select
                v-model="form.indisponibilidadeDatas"
                :items="edicao.datasFormacoes"
                label="Possui indisponibilidade em alguma data de formação? (Opcional)"
                multiple
                chips
                closable-chips
              />
            </v-col>
          </v-row>

          <v-divider class="my-5" />

          <!-- Seção 4: Saúde & Termos (LGPD) -->
          <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
            4. Saúde, Medicamentos & Termos (LGPD)
          </div>

          <v-row>
            <v-col cols="12" sm="4">
              <v-select
                v-model="form.tipoSanguineo"
                :items="['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Não sei']"
                label="Tipo Sanguíneo"
                clearable
              />
            </v-col>

            <v-col cols="12" sm="8">
              <v-text-field
                v-model="form.alergias"
                label="Alergias, asma, condições médicas ou restrições alimentares"
                placeholder="Ex.: Alergia a dipirona, asma leve, intolerância à lactose..."
              />
            </v-col>

            <v-col cols="12">
              <FichaSaudeMedicamentosInput ref="medicamentosInputRef" v-model="form.medicamentos" />
            </v-col>

            <v-col cols="12">
              <v-checkbox
                v-model="form.usoImagemAceito"
                color="primary"
                hide-details
                label="Autorizo o uso da minha imagem em fotos e vídeos institucionais da paróquia."
              />

              <v-checkbox
                v-model="form.lgpdAceito"
                color="primary"
                :rules="[(v) => !!v || 'Você precisa aceitar os termos da LGPD para prosseguir']"
                required
              >
                <template #label>
                  <span class="text-body-2">
                    Li e concordo com o tratamento dos meus dados pessoais para organização do
                    acampamento, conforme a
                    <router-link
                      to="/termos-lgpd"
                      target="_blank"
                      class="text-primary font-weight-bold"
                    >
                      Política de Privacidade (LGPD) </router-link
                    >.
                  </span>
                </template>
              </v-checkbox>
            </v-col>
          </v-row>

          <v-divider class="my-5" />

          <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
            5. Camisetas & Resumo do Pagamento
          </div>

          <v-row>
            <v-col cols="12" sm="6">
              <v-select
                v-model="form.tamanhoCamisetaTema"
                :items="opcoesCamisetaTema"
                item-title="tituloComPreco"
                item-value="value"
                label="Camiseta Tema *"
                prepend-inner-icon="mdi-tshirt-crew-outline"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="form.tamanhoCamisetaServir"
                :items="opcoesCamisetaServir"
                item-title="tituloComPreco"
                item-value="value"
                label="Camiseta do Servir *"
                prepend-inner-icon="mdi-tshirt-crew"
              />
            </v-col>

            <v-col cols="12">
              <v-card variant="tonal" color="primary" class="pa-4 rounded-lg">
                <div class="d-flex justify-space-between text-body-2">
                  <span>Taxa de Inscrição (Equipe):</span>
                  <strong>{{ formatarMoeda(resumoPagamento.taxaBase) }}</strong>
                </div>

                <div
                  v-if="form.tamanhoCamisetaTema !== 'NAO_COMPRAR'"
                  class="d-flex justify-space-between text-body-2 mt-1"
                >
                  <span>Camiseta Tema (Tam. {{ form.tamanhoCamisetaTema }}):</span>
                  <strong>+ {{ formatarMoeda(resumoPagamento.precoTema) }}</strong>
                </div>

                <div
                  v-if="form.tamanhoCamisetaServir !== 'NAO_COMPRAR'"
                  class="d-flex justify-space-between text-body-2 mt-1"
                >
                  <span>Camiseta do Servir (Tam. {{ form.tamanhoCamisetaServir }}):</span>
                  <strong>+ {{ formatarMoeda(resumoPagamento.precoServir) }}</strong>
                </div>

                <v-divider class="my-2" />

                <div class="d-flex justify-space-between text-subtitle-1 font-weight-bold">
                  <span>Total a Pagar:</span>
                  <span>{{ formatarMoeda(resumoPagamento.total) }}</span>
                </div>
              </v-card>
            </v-col>
          </v-row>

          <v-btn
            type="submit"
            color="primary"
            size="large"
            block
            class="mt-5 font-weight-bold"
            :loading="enviando"
          >
            Confirmar Inscrição na Equipe
          </v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { publicoApi } from "@/services/api";
import {
  LISTA_MODALIDADES,
  OPCOES_CAMISETA,
  SACRAMENTOS,
  CURSOS_SANTO_ANDRE,
  normalizarModalidadesConcluidas,
  validarElegibilidade,
  comprouCamiseta,
} from "@/domain/regrasAcampamento";
import HistoricoEquipesInput from "@/components/HistoricoEquipesInput.vue";
import FichaSaudeMedicamentosInput from "@/components/FichaSaudeMedicamentosInput.vue";

const route = useRoute();
const edicaoId = route.params.edicaoId;

const carregando = ref(true);
const buscandoCpf = ref(false);
const passaporteEncontrado = ref(false);
const enviando = ref(false);
const erroCarga = ref("");
const erroEnvio = ref("");
const inscricaoConcluida = ref(false);
const edicao = ref(null);
const formRef = ref(null);
const historicoInputRef = ref(null);
const medicamentosInputRef = ref(null);

const criarFormInicial = () => ({
  cpf: "",
  nomeCompleto: "",
  sexo: "M",
  dataNascimento: "",
  whatsapp: "",
  tamanhoCamiseta: "M",
  tamanhoCamisetaTema: "NAO_COMPRAR",
  tamanhoCamisetaServir: "NAO_COMPRAR",
  instagram: "",
  profissao: "",
  tipoSanguineo: null,
  alergias: "",
  medicamentos: [],
  sacramentos: [],
  cursosSantoAndre: [],
  modalidadesConcluidas: [],
  historicoEquipes: [],
  talentos: "",
  servindoOutroAcampamento: false,
  qualOutroAcampamento: "",
  indisponibilidadeDatas: [],
  usoImagemAceito: true,
  lgpdAceito: false,
});

const form = ref(criarFormInicial());

const modalidadeAlvoEdicao = computed(
  () => edicao.value?.modalidadeCodigo || edicao.value?.modalidade || "",
);

const opcoesModalidades = computed(() =>
  edicao.value?.modalidadesParoquia?.length ? edicao.value.modalidadesParoquia : LISTA_MODALIDADES,
);

const opcoesCamisetaTema = computed(() => {
  const preco = Number(edicao.value?.valorCamisetaTema || 0);
  return OPCOES_CAMISETA.map((op) => ({
    ...op,
    tituloComPreco:
      op.value === "NAO_COMPRAR"
        ? "Não quero comprar (R$ 0,00)"
        : preco > 0
          ? `${op.label} (+ ${formatarMoeda(preco)})`
          : op.label,
  }));
});

const opcoesCamisetaServir = computed(() => {
  const preco = Number(edicao.value?.valorCamisetaServir || 0);
  return OPCOES_CAMISETA.map((op) => ({
    ...op,
    tituloComPreco:
      op.value === "NAO_COMPRAR"
        ? "Não quero comprar (R$ 0,00)"
        : preco > 0
          ? `${op.label} (+ ${formatarMoeda(preco)})`
          : op.label,
  }));
});

const resumoPagamento = computed(() => {
  const taxaBase = Number(edicao.value?.taxaEquipe ?? edicao.value?.valorEquipe ?? 0);
  const precoTema = comprouCamiseta(form.value.tamanhoCamisetaTema)
    ? Number(edicao.value?.valorCamisetaTema ?? 0)
    : 0;
  const precoServir = comprouCamiseta(form.value.tamanhoCamisetaServir)
    ? Number(edicao.value?.valorCamisetaServir ?? 0)
    : 0;

  return {
    taxaBase,
    precoTema,
    precoServir,
    total: taxaBase + precoTema + precoServir,
  };
});

const elegibilidadeAtual = computed(() =>
  validarElegibilidade(
    form.value.modalidadesConcluidas,
    modalidadeAlvoEdicao.value,
    opcoesModalidades.value,
  ),
);

onMounted(async () => {
  try {
    edicao.value = await publicoApi.obterEdicao(edicaoId);
    if (route.query.cpf) {
      form.value.cpf = String(route.query.cpf);
      await consultarCpfNoPassaporte();
    }
  } catch (err) {
    erroCarga.value = err.message || "Não foi possível localizar esta edição.";
  } finally {
    carregando.value = false;
  }
});

async function consultarCpfNoPassaporte() {
  const cpfLimpo = (form.value.cpf || "").replace(/\D/g, "");
  if (cpfLimpo.length !== 11) return;

  buscandoCpf.value = true;
  try {
    const pessoa = await publicoApi.consultarPassaportePorCpf(cpfLimpo);
    if (pessoa) {
      passaporteEncontrado.value = true;
      form.value.nomeCompleto = pessoa.nomeCompleto || form.value.nomeCompleto;
      form.value.sexo = pessoa.sexo || form.value.sexo;
      form.value.dataNascimento = pessoa.dataNascimento || form.value.dataNascimento;
      form.value.whatsapp = pessoa.whatsapp || form.value.whatsapp;
      form.value.tamanhoCamiseta = pessoa.tamanhoCamiseta || form.value.tamanhoCamiseta;
      form.value.instagram = pessoa.instagram || form.value.instagram;
      form.value.profissao = pessoa.profissao || form.value.profissao;
      form.value.tipoSanguineo = pessoa.tipoSanguineo || form.value.tipoSanguineo;
      form.value.alergias = pessoa.alergias || form.value.alergias;
      form.value.medicamentos = Array.isArray(pessoa.medicamentos) ? [...pessoa.medicamentos] : [];
      form.value.sacramentos = Array.isArray(pessoa.sacramentos) ? [...pessoa.sacramentos] : [];
      form.value.cursosSantoAndre = Array.isArray(pessoa.cursosSantoAndre)
        ? [...pessoa.cursosSantoAndre]
        : [];
      form.value.modalidadesConcluidas = normalizarModalidadesConcluidas(
        pessoa.modalidadesConcluidas,
      );
      form.value.historicoEquipes = Array.isArray(pessoa.historicoEquipes)
        ? [...pessoa.historicoEquipes]
        : [];
      form.value.talentos = pessoa.talentos || form.value.talentos;
    }
  } finally {
    buscandoCpf.value = false;
  }
}

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function resetarFormulario() {
  form.value = criarFormInicial();
  passaporteEncontrado.value = false;
  inscricaoConcluida.value = false;
  erroEnvio.value = "";
}

async function enviarInscricao() {
  historicoInputRef.value?.confirmarPendente();
  medicamentosInputRef.value?.confirmarPendente();

  const { valid } = await formRef.value.validate();
  if (!valid) return;

  const tamanhoBasePassaporte = comprouCamiseta(form.value.tamanhoCamisetaTema)
    ? form.value.tamanhoCamisetaTema
    : comprouCamiseta(form.value.tamanhoCamisetaServir)
      ? form.value.tamanhoCamisetaServir
      : form.value.tamanhoCamiseta;

  erroEnvio.value = "";
  enviando.value = true;
  try {
    await publicoApi.inscreverEquipe(edicaoId, {
      ...form.value,
      tamanhoCamiseta: tamanhoBasePassaporte,
      dataNascimento: form.value.dataNascimento || null,
      qualOutroAcampamento: form.value.servindoOutroAcampamento
        ? form.value.qualOutroAcampamento
        : null,
    });
    inscricaoConcluida.value = true;
  } catch (err) {
    erroEnvio.value = err.message || "Erro ao enviar inscrição.";
  } finally {
    enviando.value = false;
  }
}
</script>
