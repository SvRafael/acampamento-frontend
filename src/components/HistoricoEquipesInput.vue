<template>
  <div>
    <div class="text-subtitle-2 font-weight-bold text-secondary mb-1">
      Histórico de Serviço em Acampamentos
    </div>
    <p class="text-caption text-medium-emphasis mb-3">
      Informe os acampamentos e equipes em que você já serviu anteriormente (nesta ou em outra
      paróquia).
    </p>

    <v-btn-toggle
      v-model="jaServiuAntes"
      color="primary"
      mandatory
      divided
      variant="outlined"
      class="mb-4"
      @update:model-value="aoAlternarJaServiu"
    >
      <v-btn :value="false" prepend-icon="mdi-new-box"> Não (Será meu 1º servir) </v-btn>
      <v-btn :value="true" prepend-icon="mdi-history"> Sim, já servi antes </v-btn>
    </v-btn-toggle>

    <v-expand-transition>
      <div v-if="jaServiuAntes">
        <v-card variant="outlined" class="pa-3 mb-3 bg-background">
          <v-row dense align="center">
            <v-col cols="12" sm="5">
              <v-combobox
                v-model="acampamentoInput"
                :items="sugestoesAcampamentos"
                label="Qual Acampamento? *"
                placeholder="Ex.: FAC, JOAM, Casais..."
                prepend-inner-icon="mdi-tent"
                density="comfortable"
                hide-details="auto"
                clearable
              />
            </v-col>

            <v-col cols="12" sm="5">
              <v-combobox
                v-model="equipeInput"
                :items="sugestoesEquipes"
                label="Qual Equipe? *"
                placeholder="Ex.: Cozinha, Anjos, Música..."
                prepend-inner-icon="mdi-account-group-outline"
                density="comfortable"
                hide-details="auto"
                clearable
              />
            </v-col>

            <v-col cols="12" sm="2">
              <v-btn
                color="primary"
                block
                height="48"
                prepend-icon="mdi-plus"
                :disabled="!podeAdicionar"
                @click="adicionarItem"
              >
                Adicionar
              </v-btn>
            </v-col>

            <v-col cols="12">
              <v-checkbox
                v-model="foiCoordenador"
                label="Fui coordenador(a) nesta equipe"
                color="primary"
                density="compact"
                hide-details
              />
            </v-col>
          </v-row>
        </v-card>

        <!-- Lista de experiências adicionadas -->
        <div v-if="modelValue.length > 0" class="d-flex flex-wrap ga-2 mb-2">
          <v-chip
            v-for="(item, index) in modelValue"
            :key="`${item}-${index}`"
            color="secondary"
            variant="tonal"
            closable
            prepend-icon="mdi-check-circle-outline"
            @click:close="removerItem(index)"
          >
            {{ item }}
          </v-chip>
        </div>

        <div v-else class="text-caption text-warning">
          Preencha o acampamento e a equipe acima e clique em <strong>Adicionar</strong>.
        </div>
      </div>
    </v-expand-transition>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { EQUIPES_14, MODALIDADES_PADRAO } from "@/domain/regrasAcampamento";

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  equipesDisponiveis: {
    type: Array,
    default: () => EQUIPES_14,
  },
  frentesDisponiveis: {
    type: Array,
    default: () => MODALIDADES_PADRAO,
  },
});

const emit = defineEmits(["update:modelValue"]);

const jaServiuAntes = ref((props.modelValue || []).length > 0);
const acampamentoInput = ref("");
const equipeInput = ref("");
const foiCoordenador = ref(false);

watch(
  () => props.modelValue,
  (novaLista) => {
    if (Array.isArray(novaLista) && novaLista.length > 0) {
      jaServiuAntes.value = true;
    }
  },
  { immediate: true },
);

const sugestoesAcampamentos = computed(() =>
  (props.frentesDisponiveis || MODALIDADES_PADRAO).map((f) => f.codigo || f.label),
);

const sugestoesEquipes = computed(() =>
  (props.equipesDisponiveis || EQUIPES_14).map((e) => e.nome),
);

function extrairTexto(valor) {
  if (!valor) return "";
  if (typeof valor === "object") {
    return String(valor.nome || valor.label || valor.codigo || "").trim();
  }
  return String(valor).trim();
}

const podeAdicionar = computed(
  () => Boolean(extrairTexto(acampamentoInput.value)) && Boolean(extrairTexto(equipeInput.value)),
);

function adicionarItem() {
  const acamp = extrairTexto(acampamentoInput.value);
  const eq = extrairTexto(equipeInput.value);
  if (!acamp || !eq) return;

  const sufixoCoord = foiCoordenador.value ? " (Coord.)" : "";
  const registroFormatado = `${eq} — ${acamp}${sufixoCoord}`;

  const listaAtual = Array.isArray(props.modelValue) ? [...props.modelValue] : [];
  const jaExiste = listaAtual.some(
    (item) => item.toLowerCase() === registroFormatado.toLowerCase(),
  );

  if (!jaExiste) {
    listaAtual.push(registroFormatado);
    emit("update:modelValue", listaAtual);
  }

  acampamentoInput.value = "";
  equipeInput.value = "";
  foiCoordenador.value = false;
}

function removerItem(index) {
  const listaAtual = [...(props.modelValue || [])];
  listaAtual.splice(index, 1);
  emit("update:modelValue", listaAtual);
}

function aoAlternarJaServiu(valor) {
  if (!valor) {
    acampamentoInput.value = "";
    equipeInput.value = "";
    foiCoordenador.value = false;
    emit("update:modelValue", []);
  }
}

// Permite que o formulário pai garanta que nada digitado nos inputs seja perdido ao salvar
function confirmarPendente() {
  if (jaServiuAntes.value && podeAdicionar.value) {
    adicionarItem();
  }
}

defineExpose({ confirmarPendente });
</script>
