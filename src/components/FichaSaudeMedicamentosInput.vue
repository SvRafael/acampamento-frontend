<template>
  <div>
    <div class="text-subtitle-2 font-weight-bold text-secondary mb-1">
      Medicamentos, Horários e Protocolos SOS (Opcional)
    </div>
    <p class="text-caption text-medium-emphasis mb-3">
      Adicione remédios controlados com horário fixo ou medicações de emergência/SOS para alergias,
      asma (bombinha) ou outras condições descritas acima.
    </p>

    <v-card variant="outlined" class="pa-3 mb-3 bg-background">
      <v-row dense align="center">
        <v-col cols="12" sm="4">
          <v-select
            v-model="tipoUso"
            :items="[
              { title: 'Horário Fixo (Uso Contínuo)', value: 'HORARIO_FIXO' },
              { title: 'SOS / Crise / Alergia', value: 'SOS' },
            ]"
            label="Tipo de Uso *"
            prepend-inner-icon="mdi-clock-alert-outline"
            density="comfortable"
            hide-details="auto"
          />
        </v-col>

        <v-col cols="12" sm="4">
          <v-combobox
            v-model="nomeMedicamento"
            :items="sugestoesMedicamentos"
            label="Nome do Remédio / Dosagem *"
            placeholder="Ex.: Aerolin Bombinha, Loratadina 10mg..."
            prepend-inner-icon="mdi-pill"
            density="comfortable"
            hide-details="auto"
            clearable
          />
        </v-col>

        <v-col cols="12" sm="4">
          <v-text-field
            v-model="horarioOuCondicao"
            :label="tipoUso === 'HORARIO_FIXO' ? 'Horário(s) *' : 'Quando usar (Condição SOS) *'"
            :placeholder="
              tipoUso === 'HORARIO_FIXO'
                ? 'Ex.: 08:00 e 20:00'
                : 'Ex.: Se tiver crise de asma / alergia'
            "
            :prepend-inner-icon="
              tipoUso === 'HORARIO_FIXO' ? 'mdi-clock-outline' : 'mdi-alert-circle-outline'
            "
            density="comfortable"
            hide-details="auto"
          />
        </v-col>

        <v-col cols="12" sm="9">
          <v-text-field
            v-model="observacao"
            label="Posologia / Observação para Enfermaria (Opcional)"
            placeholder="Ex.: 2 jatos, 1 comprimido, fica na mochila ou entregar na enfermaria"
            prepend-inner-icon="mdi-note-text-outline"
            density="comfortable"
            hide-details="auto"
          />
        </v-col>

        <v-col cols="12" sm="3">
          <v-btn
            color="primary"
            block
            height="48"
            prepend-icon="mdi-plus"
            :disabled="!podeAdicionar"
            @click="adicionarMedicamento"
          >
            Adicionar
          </v-btn>
        </v-col>
      </v-row>
    </v-card>

    <!-- Lista de Medicamentos Adicionados -->
    <div v-if="itensNormalizados.length > 0" class="d-flex flex-column ga-2">
      <v-card
        v-for="(med, index) in itensNormalizados"
        :key="`${med.nome}-${index}`"
        variant="outlined"
        class="pa-3 bg-white d-flex justify-space-between align-center ga-2"
        :style="
          med.tipoUso === 'SOS'
            ? 'border-left: 4px solid #DC2626 !important;'
            : 'border-left: 4px solid #1E3A8A !important;'
        "
      >
        <div>
          <div class="d-flex flex-wrap align-center ga-2">
            <v-chip
              size="x-small"
              :color="med.tipoUso === 'SOS' ? 'error' : 'primary'"
              variant="flat"
              class="font-weight-bold"
            >
              {{ med.tipoUso === "SOS" ? "SOS / EMERGÊNCIA" : "HORÁRIO FIXO" }}
            </v-chip>
            <strong class="text-body-2 text-secondary">{{ med.nome }}</strong>
          </div>

          <div class="text-caption text-medium-emphasis mt-1">
            <strong>{{ med.tipoUso === "SOS" ? "Quando usar:" : "Horário(s):" }}</strong>
            {{ med.horario }}
            <span v-if="med.observacao">
              • <em>{{ med.observacao }}</em></span
            >
          </div>
        </div>

        <v-btn
          v-if="!readonly"
          icon="mdi-delete-outline"
          size="small"
          variant="text"
          color="error"
          title="Remover medicamento"
          @click="removerMedicamento(index)"
        />
      </v-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  readonly: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const tipoUso = ref("HORARIO_FIXO");
const nomeMedicamento = ref("");
const horarioOuCondicao = ref("");
const observacao = ref("");

const sugestoesMedicamentos = [
  "Bombinha Asma (Aerolin / Salbutamol)",
  "Antialérgico (Loratadina 10mg)",
  "Antialérgico (Hixizine / Hidroxizina)",
  "Antialérgico (Allegra / Fexofenadina)",
  "Corticoide SOS (Predsim / Prednisolona)",
  "Analgésico / Antitérmico (Dipirona)",
  "Analgésico / Antitérmico (Paracetamol)",
  "Insulina / Controle Glicêmico",
];

function extrairTexto(valor) {
  if (!valor) return "";
  if (typeof valor === "object") {
    return String(valor.title || valor.nome || valor.label || "").trim();
  }
  return String(valor).trim();
}

const podeAdicionar = computed(
  () => Boolean(extrairTexto(nomeMedicamento.value)) && Boolean(horarioOuCondicao.value.trim()),
);

const itensNormalizados = computed(() =>
  (props.modelValue || []).map((item) => ({
    nome: item.nome || "",
    tipoUso: item.tipoUso || "HORARIO_FIXO",
    horario: item.horario || item.horarioOuCondicao || "",
    observacao: item.observacao || "",
  })),
);

function adicionarMedicamento() {
  const nome = extrairTexto(nomeMedicamento.value);
  const detalhe = horarioOuCondicao.value.trim();
  if (!nome || !detalhe) return;

  const listaAtual = [...itensNormalizados.value];
  listaAtual.push({
    nome,
    tipoUso: tipoUso.value,
    horario: detalhe,
    observacao: observacao.value.trim() || null,
  });

  emit("update:modelValue", listaAtual);

  nomeMedicamento.value = "";
  horarioOuCondicao.value = "";
  observacao.value = "";
}

function removerMedicamento(index) {
  const listaAtual = [...itensNormalizados.value];
  listaAtual.splice(index, 1);
  emit("update:modelValue", listaAtual);
}

function confirmarPendente() {
  if (podeAdicionar.value) {
    adicionarMedicamento();
  }
}

defineExpose({ confirmarPendente });
</script>
