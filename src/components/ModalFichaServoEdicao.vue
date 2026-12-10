<template>
  <v-dialog
    :model-value="modelValue"
    max-width="780"
    scrollable
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <v-card v-if="membro && form">
      <!-- Cabeçalho Azul Marinho -->
      <div class="bg-secondary pa-4 text-white d-flex justify-space-between align-center">
        <div>
          <div class="text-overline text-blue-lighten-3" style="line-height: 1.2">
            FICHA DO SERVO & REMANEJAMENTO
          </div>
          <h3 class="text-h6 font-weight-bold">
            {{ membro.pessoa.nomeCompleto }}
          </h3>
        </div>

        <div class="d-flex align-center ga-2">
          <v-chip size="small" color="primary" variant="flat" class="font-weight-bold">
            Fez: {{ resumoCaminhada }}
          </v-chip>
          <v-btn
            icon="mdi-close"
            size="small"
            variant="text"
            color="white"
            @click="$emit('update:modelValue', false)"
          />
        </div>
      </div>

      <v-card-text class="pa-5">
        <!-- Alerta de Elegibilidade (se bloqueado) -->
        <v-alert
          v-if="!membro.elegibilidade?.apto"
          type="error"
          variant="tonal"
          density="compact"
          icon="mdi-shield-alert"
          class="mb-4"
        >
          <strong>Bloqueio de Elegibilidade:</strong> {{ membro.elegibilidade.motivo }}
        </v-alert>

        <!-- Alertas de Vínculo na Edição -->
        <div
          v-if="
            membro.temFilhoCampista ||
            membro.servindoOutroAcampamento ||
            membro.indisponibilidadeDatas?.length
          "
          class="d-flex flex-wrap ga-2 mb-4"
        >
          <v-chip
            v-if="membro.temFilhoCampista"
            size="small"
            color="error"
            variant="tonal"
            prepend-icon="mdi-human-male-female-child"
          >
            Possui filho(a) campista nesta edição
          </v-chip>

          <v-chip
            v-if="membro.servindoOutroAcampamento"
            size="small"
            color="warning"
            variant="tonal"
            prepend-icon="mdi-tent"
          >
            Servindo também no: {{ membro.qualOutroAcampamento || "Outro acampamento" }}
          </v-chip>

          <v-chip
            v-if="membro.indisponibilidadeDatas?.length"
            size="small"
            color="warning"
            variant="tonal"
            prepend-icon="mdi-calendar-remove"
          >
            Indisponível em: {{ membro.indisponibilidadeDatas.join(", ") }}
          </v-chip>
        </div>

        <!-- Bloco 1: Dados Pessoais, Contato & Saúde -->
        <div class="text-subtitle-2 font-weight-bold text-primary mb-2">
          1. Dados Pessoais, Contato e Saúde
        </div>
        <v-card variant="outlined" class="pa-3 mb-4 bg-background">
          <v-row dense class="text-body-2">
            <v-col cols="12" sm="4"> <strong>CPF:</strong> {{ membro.pessoa.cpf || "-" }} </v-col>
            <v-col cols="12" sm="5">
              <strong>Nascimento:</strong>
              {{ membro.pessoa.dataNascimento || "-" }}
              <span v-if="membro.pessoa.dataNascimento">
                ({{ calcularIdade(membro.pessoa.dataNascimento) }} anos)
              </span>
            </v-col>
            <v-col cols="12" sm="3">
              <strong>Sexo:</strong> {{ membro.pessoa.sexo === "F" ? "Feminino" : "Masculino" }}
            </v-col>

            <v-col cols="12" sm="4">
              <strong>WhatsApp:</strong> {{ membro.pessoa.whatsapp || "-" }}
            </v-col>
            <v-col cols="12" sm="4">
              <strong>Instagram:</strong> {{ membro.pessoa.instagram || "-" }}
            </v-col>
            <v-col cols="12" sm="4">
              <strong>Profissão:</strong> {{ membro.pessoa.profissao || "-" }}
            </v-col>

            <v-col cols="12" sm="4">
              <strong>Tipo Sanguíneo:</strong>
              <v-chip size="x-small" color="error" variant="tonal" class="ml-1 font-weight-bold">
                {{ membro.pessoa.tipoSanguineo || "Não inf." }}
              </v-chip>
            </v-col>
            <v-col cols="12" sm="8">
              <strong>Alergias / Condições:</strong>
              <span :class="temAlergia ? 'text-error font-weight-bold' : ''">
                {{ form.alergias || "Nenhuma" }}
              </span>
            </v-col>

            <v-col cols="12" class="mt-2">
              <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-1">
                <strong>Medicamentos & Protocolos SOS:</strong>
                <v-btn
                  v-if="!somenteLeitura"
                  size="x-small"
                  color="primary"
                  variant="text"
                  :prepend-icon="editandoSaude ? 'mdi-check' : 'mdi-pencil-outline'"
                  @click="alternarEdicaoSaude"
                >
                  {{ editandoSaude ? "Concluir Edição" : "Editar Saúde" }}
                </v-btn>
              </div>

              <div v-if="!editandoSaude">
                <div
                  v-if="(form.medicamentos || []).length > 0"
                  class="d-flex flex-column ga-1 mt-1"
                >
                  <div
                    v-for="(med, idx) in form.medicamentos"
                    :key="`${med.nome}-${idx}`"
                    class="pa-2 rounded border bg-white d-flex flex-wrap align-center ga-2 text-caption"
                  >
                    <v-chip
                      size="x-small"
                      :color="med.tipoUso === 'SOS' ? 'error' : 'primary'"
                      variant="flat"
                      class="font-weight-bold"
                    >
                      {{ med.tipoUso === "SOS" ? "SOS" : "HORÁRIO FIXO" }}
                    </v-chip>
                    <strong>{{ med.nome }}</strong>
                    <span>
                      — {{ med.tipoUso === "SOS" ? "Usar:" : "Horário:" }} {{ med.horario }}
                    </span>
                    <span v-if="med.observacao" class="text-medium-emphasis">
                      ({{ med.observacao }})
                    </span>
                  </div>
                </div>
                <span v-else class="text-caption text-medium-emphasis">
                  Nenhum medicamento ou protocolo SOS informado.
                </span>
              </div>

              <v-card v-else variant="outlined" class="pa-3 mt-2 bg-white">
                <v-text-field
                  v-model="form.alergias"
                  label="Alergias, asma ou condições de saúde"
                  placeholder="Ex.: Alergia a dipirona, asma leve, intolerância à lactose..."
                  density="comfortable"
                  class="mb-3"
                />
                <FichaSaudeMedicamentosInput
                  ref="medicamentosInputRef"
                  v-model="form.medicamentos"
                />
              </v-card>
            </v-col>
          </v-row>
        </v-card>

        <!-- Bloco 2: Caminhada na Igreja, Talentos e Histórico Completo -->
        <div class="text-subtitle-2 font-weight-bold text-primary mb-2">
          2. Caminhada Cristã, Talentos e Histórico Geral na Paróquia
        </div>
        <v-card variant="outlined" class="pa-3 mb-4 bg-background">
          <v-row dense class="text-body-2">
            <v-col cols="12" sm="6">
              <strong>Sacramentos:</strong>
              {{ (membro.pessoa.sacramentos || []).join(", ") || "Não informado" }}
            </v-col>
            <v-col cols="12">
              <strong>Cursos Escola Santo André:</strong>
              {{ (membro.pessoa.cursosSantoAndre || []).join(", ") || "Nenhum" }}
            </v-col>
            <v-col cols="12">
              <strong>Talentos / Habilidades:</strong>
              {{ membro.pessoa.talentos || "Não informado" }}
            </v-col>

            <v-col cols="12" class="mt-2">
              <strong>Acampamentos que Fez (Campista):</strong>
              <div class="d-flex flex-wrap ga-1 mt-1">
                <v-chip size="x-small" color="primary" variant="flat">
                  Caminhada: {{ resumoCaminhada }}
                </v-chip>
                <v-chip
                  v-for="cmp in historicoCompleto.comoCampista"
                  :key="cmp.id"
                  size="x-small"
                  color="info"
                  variant="tonal"
                >
                  {{ cmp.edicaoNome }} — {{ cmp.paroquiaNome }}
                </v-chip>
              </div>
            </v-col>

            <v-col cols="12" class="mt-2">
              <div class="d-flex flex-wrap justify-space-between align-center ga-2">
                <strong>Todos os Acampamentos que Serviu (Todas as Paróquias):</strong>
                <v-btn
                  v-if="!somenteLeitura"
                  size="x-small"
                  color="primary"
                  variant="text"
                  :prepend-icon="editandoHistorico ? 'mdi-check' : 'mdi-pencil-outline'"
                  @click="alternarEdicaoHistorico"
                >
                  {{ editandoHistorico ? "Concluir Edição" : "Editar Histórico" }}
                </v-btn>
              </div>

              <div v-if="!editandoHistorico" class="d-flex flex-wrap ga-1 mt-1">
                <v-chip
                  v-for="srv in historicoCompleto.comoServo"
                  :key="srv.id"
                  size="x-small"
                  :color="
                    srv.outraParoquia
                      ? 'teal-darken-1'
                      : srv.funcao === 'COORDENADOR'
                        ? 'primary'
                        : 'secondary'
                  "
                  :variant="srv.funcao === 'COORDENADOR' ? 'flat' : 'tonal'"
                >
                  {{ srv.equipeNome }} • {{ srv.edicaoNome }} — {{ srv.paroquiaNome }}
                  <span v-if="srv.funcao === 'COORDENADOR'"> (Coord)</span>
                </v-chip>

                <v-chip
                  v-for="hist in historicoLegadoExibicao"
                  :key="hist"
                  size="x-small"
                  color="secondary"
                  variant="outlined"
                >
                  {{ hist }}
                </v-chip>

                <v-chip
                  v-if="
                    historicoCompleto.comoServo.length === 0 && historicoLegadoExibicao.length === 0
                  "
                  size="x-small"
                  color="info"
                  variant="tonal"
                >
                  1º Servir
                </v-chip>
              </div>

              <v-card v-else variant="outlined" class="pa-3 mt-2 bg-white">
                <HistoricoEquipesInput
                  ref="historicoInputRef"
                  v-model="form.historicoEquipes"
                  :equipes-disponiveis="acampaStore.equipes"
                  :frentes-disponiveis="acampaStore.modalidadesParoquiaAtiva"
                />
              </v-card>
            </v-col>
          </v-row>
        </v-card>

        <!-- Bloco 3: Remanejamento de Equipe, Camisetas e Controle da Taxa -->
        <div class="text-subtitle-2 font-weight-bold text-primary mb-2">
          3. Remanejamento de Equipe, Camisetas e Controle da Taxa
        </div>
        <v-card variant="outlined" class="pa-4" style="border-color: #1e3a8a">
          <v-row dense>
            <v-col cols="12" sm="7">
              <v-select
                v-model="form.equipeAlocada"
                :items="opcoesEquipe"
                item-title="nome"
                item-value="codigo"
                label="Equipe Alocada nesta Edição"
                prepend-inner-icon="mdi-account-switch"
                :disabled="somenteLeitura"
              />
            </v-col>

            <v-col cols="12" sm="5">
              <v-select
                v-model="form.funcao"
                :items="[
                  { title: 'Servo', value: 'SERVO' },
                  { title: 'Coordenador', value: 'COORDENADOR' },
                ]"
                label="Função na Equipe"
                :disabled="somenteLeitura"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="form.tamanhoCamisetaTema"
                :items="opcoesCamisetaTema"
                item-title="tituloComPreco"
                item-value="value"
                label="Camiseta Tema"
                prepend-inner-icon="mdi-tshirt-crew-outline"
                :disabled="somenteLeitura"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="form.tamanhoCamisetaServir"
                :items="opcoesCamisetaServir"
                item-title="tituloComPreco"
                item-value="value"
                label="Camiseta do Servir"
                prepend-inner-icon="mdi-tshirt-crew"
                :disabled="somenteLeitura"
              />
            </v-col>

            <!-- Resumo da Composição do Valor Total Devido -->
            <v-col cols="12">
              <v-card variant="tonal" color="primary" class="pa-3 mb-3 rounded-lg">
                <div class="d-flex justify-space-between text-caption">
                  <span>Taxa Base da Equipe:</span>
                  <strong>{{ formatarMoeda(totalCalculado.taxaBase) }}</strong>
                </div>
                <div
                  v-if="totalCalculado.precoTema > 0"
                  class="d-flex justify-space-between text-caption mt-1"
                >
                  <span>Camiseta Tema ({{ form.tamanhoCamisetaTema }}):</span>
                  <strong>+ {{ formatarMoeda(totalCalculado.precoTema) }}</strong>
                </div>
                <div
                  v-if="totalCalculado.precoServir > 0"
                  class="d-flex justify-space-between text-caption mt-1"
                >
                  <span>Camiseta do Servir ({{ form.tamanhoCamisetaServir }}):</span>
                  <strong>+ {{ formatarMoeda(totalCalculado.precoServir) }}</strong>
                </div>
                <v-divider class="my-1" />
                <div class="d-flex justify-space-between text-body-2 font-weight-bold">
                  <span>Total Devido pelo Servo:</span>
                  <span>{{ formatarMoeda(totalCalculado.total) }}</span>
                </div>
              </v-card>
            </v-col>

            <v-col cols="12" sm="6">
              <v-text-field
                v-model.number="form.valorPago"
                label="Valor Pago (R$)"
                type="number"
                min="0"
                step="0.01"
                prefix="R$"
                :disabled="somenteLeitura"
                :hint="`Total devido: ${formatarMoeda(totalCalculado.total)}`"
                persistent-hint
              />
            </v-col>

            <v-col cols="12" sm="6" class="d-flex flex-column justify-center">
              <div class="d-flex align-center justify-space-between ga-2">
                <div>
                  <div class="text-caption text-medium-emphasis">Situação do Pagamento:</div>
                  <v-chip
                    size="small"
                    :color="statusCalculado.cor"
                    variant="flat"
                    class="font-weight-bold mt-1"
                  >
                    {{ statusCalculado.label }}
                  </v-chip>
                  <div
                    v-if="statusCalculado.restante > 0"
                    class="text-caption text-warning font-weight-medium mt-1"
                  >
                    Falta: {{ formatarMoeda(statusCalculado.restante) }}
                  </div>
                </div>

                <v-btn
                  v-if="!somenteLeitura && Number(form.valorPago || 0) < totalCalculado.total"
                  size="small"
                  color="success"
                  variant="tonal"
                  prepend-icon="mdi-check-all"
                  @click="form.valorPago = totalCalculado.total"
                >
                  Quitar Total
                </v-btn>
              </div>
            </v-col>
          </v-row>
        </v-card>
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-4 d-flex flex-wrap justify-space-between ga-2">
        <div class="d-flex ga-2">
          <v-btn
            v-if="!somenteLeitura"
            size="small"
            color="error"
            variant="tonal"
            prepend-icon="mdi-account-remove"
            @click="$emit('cortar', membro)"
          >
            Cortar da Edição
          </v-btn>

          <v-btn
            size="small"
            color="info"
            variant="tonal"
            prepend-icon="mdi-link-variant"
            @click="$emit('copiar-link', membro.pessoa)"
          >
            Link Atualização
          </v-btn>
        </div>

        <div class="d-flex ga-2">
          <v-btn
            variant="text"
            :disabled="salvandoPassaporte"
            @click="$emit('update:modelValue', false)"
          >
            Fechar
          </v-btn>
          <v-btn
            v-if="!somenteLeitura"
            color="primary"
            variant="flat"
            prepend-icon="mdi-content-save"
            :loading="salvandoPassaporte"
            @click="salvar"
          >
            Salvar Alterações
          </v-btn>
        </div>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref, watch, computed } from "vue";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import { OPCOES_CAMISETA } from "@/domain/regrasAcampamento";
import HistoricoEquipesInput from "@/components/HistoricoEquipesInput.vue";
import FichaSaudeMedicamentosInput from "@/components/FichaSaudeMedicamentosInput.vue";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  membro: { type: Object, default: null },
  edicao: { type: Object, default: null },
  taxaIntegral: { type: Number, default: 0 },
  somenteLeitura: { type: Boolean, default: false },
});

const emit = defineEmits(["update:modelValue", "salvar", "cortar", "copiar-link"]);

const acampaStore = useAcampamentoStore();
const form = ref(null);
const editandoSaude = ref(false);
const editandoHistorico = ref(false);
const salvandoPassaporte = ref(false);
const medicamentosInputRef = ref(null);
const historicoInputRef = ref(null);

const edicaoAtual = computed(() => props.edicao || acampaStore.edicaoAtiva || {});

const opcoesEquipe = computed(() => [
  { codigo: null, nome: "Sem equipe (Aguardando Divisão)" },
  ...acampaStore.equipesFrenteAtiva.map((e) => ({ codigo: e.codigo, nome: e.nome })),
]);

const opcoesCamisetaTema = computed(() => {
  const preco = Number(edicaoAtual.value?.valorCamisetaTema || 0);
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
  const preco = Number(edicaoAtual.value?.valorCamisetaServir || 0);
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

const resumoCaminhada = computed(() => {
  const p = props.membro?.pessoa;
  if (!p) return "-";
  if (Array.isArray(p.modalidadesConcluidas) && p.modalidadesConcluidas.length > 0) {
    return p.modalidadesConcluidas.join(", ");
  }
  return p.modalidadeNivelMaximo || "Apto";
});

const historicoCompleto = computed(() => {
  const p = props.membro?.pessoa;
  if (p?.historicoCompleto) {
    return p.historicoCompleto;
  }
  if (!p?.id) {
    return {
      comoCampista: [],
      comoServo: [],
      legadoEquipes: [],
      totalComoCampista: 0,
      totalComoServo: 0,
      totalCoordenacoes: 0,
    };
  }
  return acampaStore.obterHistoricoCompletoPessoa(p.id);
});

const historicoLegadoExibicao = computed(() => {
  if (Array.isArray(form.value?.historicoEquipes)) {
    return form.value.historicoEquipes;
  }
  return props.membro?.pessoa?.historicoEquipes || historicoCompleto.value?.legadoEquipes || [];
});

function inicializarForm(novoMembro) {
  editandoSaude.value = false;
  editandoHistorico.value = false;
  if (novoMembro) {
    const historicoInicial = Array.isArray(novoMembro.pessoa?.historicoEquipes)
      ? [...novoMembro.pessoa.historicoEquipes]
      : Array.isArray(novoMembro.pessoa?.historicoCompleto?.legadoEquipes)
        ? [...novoMembro.pessoa.historicoCompleto.legadoEquipes]
        : [];

    const medicamentosInicial = Array.isArray(novoMembro.pessoa?.medicamentos)
      ? novoMembro.pessoa.medicamentos.map((m) => ({ ...m }))
      : [];

    form.value = {
      equipeAlocada: novoMembro.equipeAlocada ?? null,
      funcao: novoMembro.funcao || "SERVO",
      tamanhoCamisetaTema: novoMembro.tamanhoCamisetaTema || "NAO_COMPRAR",
      tamanhoCamisetaServir: novoMembro.tamanhoCamisetaServir || "NAO_COMPRAR",
      valorPago: Number(novoMembro.valorPago || 0),
      alergias: novoMembro.pessoa?.alergias || "",
      medicamentos: medicamentosInicial,
      historicoEquipes: historicoInicial,
    };
  } else {
    form.value = null;
  }
}

watch(
  () => [props.membro, props.modelValue],
  ([novoMembro, aberto]) => {
    if (aberto || novoMembro) {
      inicializarForm(novoMembro);
    }
  },
  { immediate: true },
);

function alternarEdicaoSaude() {
  if (editandoSaude.value) {
    medicamentosInputRef.value?.confirmarPendente();
  }
  editandoSaude.value = !editandoSaude.value;
}

function alternarEdicaoHistorico() {
  if (editandoHistorico.value) {
    historicoInputRef.value?.confirmarPendente();
  }
  editandoHistorico.value = !editandoHistorico.value;
}

const totalCalculado = computed(() => {
  const ed = edicaoAtual.value;
  const taxaBase = Number(ed.taxaEquipe ?? 0);
  const valorUnitTema = Number(ed.valorCamisetaTema ?? 0);
  const valorUnitServir = Number(ed.valorCamisetaServir ?? 0);

  const tema = String(form.value?.tamanhoCamisetaTema || "NAO_COMPRAR")
    .trim()
    .toUpperCase();
  const servir = String(form.value?.tamanhoCamisetaServir || "NAO_COMPRAR")
    .trim()
    .toUpperCase();

  const comprouTema = Boolean(tema && tema !== "NAO_COMPRAR" && tema !== "NENHUMA");
  const comprouServir = Boolean(servir && servir !== "NAO_COMPRAR" && servir !== "NENHUMA");

  const precoTema = comprouTema ? valorUnitTema : 0;
  const precoServir = comprouServir ? valorUnitServir : 0;
  const soma = Number((taxaBase + precoTema + precoServir).toFixed(2));

  if (soma === 0 && Number(props.membro?.valorTotalDevido || 0) > 0) {
    const devidoBackend = Number(props.membro.valorTotalDevido);
    return {
      taxaBase: devidoBackend,
      precoTema: 0,
      precoServir: 0,
      total: devidoBackend,
    };
  }

  return {
    taxaBase,
    precoTema,
    precoServir,
    total: soma,
  };
});

const temAlergia = computed(() => {
  const texto = (form.value?.alergias ?? props.membro?.pessoa?.alergias ?? "").trim().toLowerCase();
  return texto && texto !== "nenhuma" && texto !== "não" && texto !== "nao";
});

const statusCalculado = computed(() => {
  const pago = Number(Number(form.value?.valorPago || 0).toFixed(2));
  const total = Number(Number(totalCalculado.value.total || 0).toFixed(2));
  const restante = Number(Math.max(0, total - pago).toFixed(2));

  if (pago >= total) {
    return { label: "Pagamento Completo", cor: "success", restante: 0 };
  }
  if (pago > 0) {
    return { label: "Pagamento Parcial", cor: "warning", restante };
  }
  return { label: "Pendente", cor: "error", restante };
});

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function calcularIdade(dataNasc) {
  if (!dataNasc) return 0;
  const hoje = new Date();
  const nasc = new Date(`${dataNasc}T00:00:00`);
  let idade = hoje.getFullYear() - nasc.getFullYear();
  const mes = hoje.getMonth() - nasc.getMonth();
  if (mes < 0 || (mes === 0 && hoje.getDate() < nasc.getDate())) {
    idade--;
  }
  return idade;
}

async function salvar() {
  if (!props.membro || !form.value) return;

  if (editandoSaude.value) {
    medicamentosInputRef.value?.confirmarPendente();
  }
  if (editandoHistorico.value) {
    historicoInputRef.value?.confirmarPendente();
  }

  const p = props.membro.pessoa || {};

  const historicoOriginal = Array.isArray(p.historicoEquipes) ? p.historicoEquipes : [];
  const historicoAtual = Array.isArray(form.value.historicoEquipes)
    ? form.value.historicoEquipes
    : [];
  const historicoAlterado =
    historicoOriginal.length !== historicoAtual.length ||
    historicoOriginal.some((item, i) => item !== historicoAtual[i]);

  const alergiasOriginal = (p.alergias || "").trim();
  const alergiasAtual = (form.value.alergias || "").trim();
  const alergiasAlterada = alergiasOriginal !== alergiasAtual;

  const medicamentosOriginal = Array.isArray(p.medicamentos) ? p.medicamentos : [];
  const medicamentosAtual = Array.isArray(form.value.medicamentos) ? form.value.medicamentos : [];
  const medicamentosAlterados =
    JSON.stringify(medicamentosOriginal) !== JSON.stringify(medicamentosAtual);

  if ((historicoAlterado || alergiasAlterada || medicamentosAlterados) && p.id) {
    salvandoPassaporte.value = true;
    try {
      await acampaStore.salvarPessoaNoBancoUnico({
        id: p.id,
        cpf: p.cpf,
        nomeCompleto: p.nomeCompleto,
        sexo: p.sexo,
        dataNascimento: p.dataNascimento || null,
        whatsapp: p.whatsapp || null,
        tamanhoCamiseta: p.tamanhoCamiseta || null,
        instagram: p.instagram || null,
        profissao: p.profissao || null,
        tipoSanguineo: p.tipoSanguineo || null,
        alergias: alergiasAtual || null,
        medicamentos: medicamentosAtual.map((m) => ({ ...m })),
        sacramentos: Array.isArray(p.sacramentos) ? [...p.sacramentos] : [],
        cursosSantoAndre: Array.isArray(p.cursosSantoAndre) ? [...p.cursosSantoAndre] : [],
        modalidadesConcluidas: Array.isArray(p.modalidadesConcluidas)
          ? [...p.modalidadesConcluidas]
          : [],
        historicoEquipes: [...historicoAtual],
        talentos: p.talentos || null,
        usoImagemAceito: p.usoImagemAceito ?? true,
        lgpdAceito: p.lgpdAceito ?? true,
      });
    } finally {
      salvandoPassaporte.value = false;
    }
  }

  emit("salvar", {
    inscricaoId: props.membro.id,
    campos: {
      equipeAlocada: form.value.equipeAlocada,
      limparEquipe: !form.value.equipeAlocada,
      funcao: form.value.funcao,
      tamanhoCamisetaTema: form.value.tamanhoCamisetaTema,
      tamanhoCamisetaServir: form.value.tamanhoCamisetaServir,
      valorPago: Number(form.value.valorPago || 0),
    },
  });
}
</script>
