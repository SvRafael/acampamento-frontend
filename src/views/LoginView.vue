<template>
  <v-app>
    <v-main class="bg-secondary d-flex align-center py-6 px-3">
      <v-container style="max-width: 560px">
        <div class="text-center mb-6">
          <router-link to="/" class="text-decoration-none d-inline-flex align-center">
            <v-avatar color="primary" size="42" class="mr-3">
              <v-icon icon="mdi-fire" color="white" size="24" />
            </v-avatar>
            <span class="text-h5 font-weight-bold text-white">AcampaGestão</span>
          </router-link>
        </div>

        <v-card class="rounded-xl overflow-hidden" elevation="10">
          <v-tabs v-model="abaAtiva" bg-color="primary" color="white" grow>
            <v-tab value="login" class="font-weight-bold">Entrar no Painel</v-tab>
            <v-tab value="cadastro" class="font-weight-bold">Criar Acesso (5 Dias Grátis)</v-tab>
          </v-tabs>

          <v-card-text class="pa-5 pa-sm-7">
            <v-alert v-if="erro" type="error" variant="tonal" class="mb-4">
              {{ erro }}
            </v-alert>

            <!-- ==================== ABA 1: LOGIN (APENAS E-MAIL E SENHA) ==================== -->
            <v-form v-if="abaAtiva === 'login'" @submit.prevent="realizarLogin">
              <v-text-field
                v-model="formLogin.email"
                label="E-mail da Direção *"
                type="email"
                autocomplete="email"
                prepend-inner-icon="mdi-email-outline"
                required
              />

              <v-text-field
                v-model="formLogin.senha"
                label="Senha de Acesso *"
                autocomplete="current-password"
                prepend-inner-icon="mdi-lock-outline"
                :type="mostrarSenha ? 'text' : 'password'"
                :append-inner-icon="mostrarSenha ? 'mdi-eye-off' : 'mdi-eye'"
                required
                @click:append-inner="mostrarSenha = !mostrarSenha"
              />

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                class="mt-3 font-weight-bold"
                :loading="enviando"
              >
                Acessar Coordenação
              </v-btn>
            </v-form>

            <!-- ==================== ABA 2: ONBOARDING SAAS (5 DIAS GRÁTIS) ==================== -->
            <v-form v-else @submit.prevent="realizarOnboarding">
              <v-autocomplete
                v-model="formCadastro.paroquiaIdExistente"
                :items="opcoesParoquiaCadastro"
                item-title="label"
                item-value="value"
                label="Pesquise sua Paróquia ou crie uma nova *"
                placeholder="Digite o nome da paróquia ou cidade..."
                prepend-inner-icon="mdi-church"
                :loading="carregandoParoquias"
              >
                <template #item="{ props, item }">
                  <v-list-item v-bind="props" :subtitle="item.raw.subtitulo" />
                </template>
              </v-autocomplete>

              <!-- Bloco Nova Paróquia + Plano SaaS -->
              <template v-if="isNovaParoquia">
                <v-card variant="tonal" color="primary" class="pa-3 mb-4 rounded-lg">
                  <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-2">
                    <div>
                      <div class="text-caption font-weight-bold text-uppercase">
                        Plano Escolhido
                      </div>
                      <div class="text-subtitle-2 font-weight-bold">
                        {{ rotuloPlanoSelecionado }} ({{
                          formCadastro.cicloCobranca === "ANUAL" ? "Anual" : "Mensal"
                        }})
                      </div>
                    </div>
                    <v-chip color="success" variant="flat" size="small" class="font-weight-bold">
                      5 Dias Grátis
                    </v-chip>
                  </div>

                  <v-select
                    v-model="formCadastro.planoSelecionado"
                    :items="[
                      {
                        title: 'Frente Única (1 frente — R$ 79/mês no anual)',
                        value: 'FRENTE_UNICA',
                      },
                      {
                        title: 'Paróquia Completa (Frentes ilimitadas — R$ 189/mês no anual)',
                        value: 'PAROQUIA_COMPLETA',
                      },
                      {
                        title: 'Rede / Forania (Múltiplas paróquias — R$ 379/mês no anual)',
                        value: 'REDE_FORANIA',
                      },
                    ]"
                    label="Plano da Assinatura"
                    density="compact"
                    bg-color="white"
                    hide-details
                  />
                </v-card>

                <v-text-field
                  v-model="formCadastro.novaParoquiaNome"
                  label="Nome da Paróquia *"
                  placeholder="Ex.: Paróquia São José Operário"
                  prepend-inner-icon="mdi-church"
                  required
                />

                <v-row dense>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="formCadastro.novaParoquiaCidade"
                      label="Cidade / UF *"
                      placeholder="Ex.: Pompéia - SP"
                      prepend-inner-icon="mdi-map-marker-outline"
                      required
                    />
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-text-field
                      v-model="formCadastro.novaParoquiaDiocese"
                      label="Diocese (Opcional)"
                      placeholder="Ex.: Diocese de Marília"
                      prepend-inner-icon="mdi-shield-cross-outline"
                    />
                  </v-col>
                </v-row>
              </template>

              <!-- Aviso de upgrade se paróquia existente for FRENTE_UNICA -->
              <v-alert
                v-if="exigeUpgradeParoquiaExistente"
                type="warning"
                variant="tonal"
                class="mb-4"
              >
                <div class="text-body-2 mb-2">
                  Esta paróquia está no plano <strong>Frente Única (1/1)</strong>. Para adicionar
                  outra frente, é necessário migrar para <strong>Paróquia Completa</strong>.
                </div>
                <v-checkbox
                  v-model="formCadastro.confirmarUpgradeSeNecessario"
                  color="primary"
                  density="compact"
                  hide-details
                  label="Confirmar upgrade automático para Paróquia Completa"
                />
              </v-alert>

              <v-combobox
                v-model="frenteSelecionadaInput"
                :items="MODALIDADES_PADRAO"
                item-title="label"
                item-value="label"
                label="Nome da Frente / Acampamento *"
                placeholder="Ex.: FAC, JOAM, Mirim, Acampamento de Casais"
                prepend-inner-icon="mdi-compass-outline"
                required
              />

              <v-select
                v-model="formCadastro.requisitoCodigo"
                :items="MODALIDADES_PADRAO"
                item-title="label"
                item-value="codigo"
                label="Pré-requisito de Caminhada (Opcional)"
                prepend-inner-icon="mdi-shield-check-outline"
                clearable
              />

              <v-text-field
                v-model="formCadastro.email"
                label="E-mail de Login desta Frente *"
                type="email"
                prepend-inner-icon="mdi-email-outline"
                required
              />

              <v-text-field
                v-model="formCadastro.senha"
                label="Senha de Acesso *"
                prepend-inner-icon="mdi-lock-outline"
                :type="mostrarSenha ? 'text' : 'password'"
                :append-inner-icon="mostrarSenha ? 'mdi-eye-off' : 'mdi-eye'"
                required
                @click:append-inner="mostrarSenha = !mostrarSenha"
              />

              <v-checkbox
                v-model="irDiretoParaPagamento"
                color="primary"
                density="compact"
                hide-details
                class="mb-4"
                label="Quero ativar e pagar a assinatura SaaS agora logo após criar o acesso"
              />

              <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                class="font-weight-bold"
                :loading="enviando"
              >
                {{
                  isNovaParoquia
                    ? "Criar Acesso e Iniciar 5 Dias Grátis"
                    : "Cadastrar Frente na Paróquia"
                }}
              </v-btn>
            </v-form>
          </v-card-text>
        </v-card>

        <div class="text-center mt-4">
          <router-link to="/" class="text-caption text-blue-lighten-3 text-decoration-none">
            ← Voltar para a página inicial
          </router-link>
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import { MODALIDADES_PADRAO } from "@/domain/regrasAcampamento";

const route = useRoute();
const router = useRouter();
const acampaStore = useAcampamentoStore();

const abaAtiva = ref("login");
const carregandoParoquias = ref(false);
const enviando = ref(false);
const mostrarSenha = ref(false);
const erro = ref("");
const irDiretoParaPagamento = ref(false);
const frenteSelecionadaInput = ref("FAC");

const formLogin = ref({
  email: "",
  senha: "",
});

const formCadastro = ref({
  paroquiaIdExistente: "NOVA_PAROQUIA",
  novaParoquiaNome: "",
  novaParoquiaCidade: "",
  novaParoquiaDiocese: "",
  planoSelecionado: "PAROQUIA_COMPLETA",
  cicloCobranca: "ANUAL",
  nomeFrente: "FAC",
  requisitoCodigo: null,
  descricaoFrente: "",
  email: "",
  senha: "",
  confirmarUpgradeSeNecessario: false,
});

const isNovaParoquia = computed(
  () =>
    !formCadastro.value.paroquiaIdExistente ||
    formCadastro.value.paroquiaIdExistente === "NOVA_PAROQUIA",
);

const opcoesParoquiaCadastro = computed(() => [
  {
    label: "+ Cadastrar Nova Paróquia (5 Dias Grátis)",
    subtitulo: "Para paróquias que ainda não estão na lista",
    value: "NOVA_PAROQUIA",
  },
  ...(acampaStore.paroquiasPublicas || []).map((p) => ({
    label: `${p.nome} (${p.cidade})`,
    subtitulo: [p.cidade, p.diocese].filter(Boolean).join(" • "),
    value: p.id,
  })),
]);

const paroquiaExistenteSelecionada = computed(() => {
  if (isNovaParoquia.value) return null;
  return (acampaStore.paroquiasPublicas || []).find(
    (p) => p.id === formCadastro.value.paroquiaIdExistente,
  );
});

const exigeUpgradeParoquiaExistente = computed(() => {
  const p = paroquiaExistenteSelecionada.value;
  if (!p) return false;
  return p.plano === "FRENTE_UNICA" && (p.frentes?.length || 0) >= 1;
});

const rotuloPlanoSelecionado = computed(() => {
  if (formCadastro.value.planoSelecionado === "FRENTE_UNICA") return "Frente Única";
  if (formCadastro.value.planoSelecionado === "REDE_FORANIA") return "Rede / Forania";
  return "Paróquia Completa";
});

watch(frenteSelecionadaInput, (val) => {
  if (typeof val === "object" && val !== null) {
    formCadastro.value.nomeFrente = val.label || "";
    formCadastro.value.requisitoCodigo = val.requisitoCodigo || null;
  } else {
    formCadastro.value.nomeFrente = val || "";
  }
});

watch(abaAtiva, async (novaAba) => {
  erro.value = "";
  if (novaAba === "cadastro" && !(acampaStore.paroquiasPublicas || []).length) {
    await carregarListaParoquias();
  }
});

async function carregarListaParoquias() {
  carregandoParoquias.value = true;
  try {
    await acampaStore.carregarParoquiasPublicas();
  } finally {
    carregandoParoquias.value = false;
  }
}

onMounted(async () => {
  if (route.query.modo === "cadastro") {
    abaAtiva.value = "cadastro";
  }
  if (route.query.plano) {
    formCadastro.value.planoSelecionado = String(route.query.plano).toUpperCase();
  }
  if (route.query.ciclo) {
    formCadastro.value.cicloCobranca = String(route.query.ciclo).toUpperCase();
  }

  if (abaAtiva.value === "cadastro") {
    await carregarListaParoquias();
  }
});

async function realizarLogin() {
  erro.value = "";
  enviando.value = true;
  try {
    await acampaStore.login({
      email: formLogin.value.email.trim(),
      senha: formLogin.value.senha,
    });
    await router.push("/app/dashboard");
  } catch (err) {
    erro.value = err.message || "E-mail ou senha inválidos.";
  } finally {
    enviando.value = false;
  }
}

async function realizarOnboarding() {
  erro.value = "";
  enviando.value = true;
  try {
    const nomeFrenteFinal =
      typeof frenteSelecionadaInput.value === "object" && frenteSelecionadaInput.value !== null
        ? frenteSelecionadaInput.value.label
        : String(frenteSelecionadaInput.value || "").trim();

    await acampaStore.onboardingSaas({
      ...formCadastro.value,
      nomeFrente: nomeFrenteFinal || formCadastro.value.nomeFrente,
    });

    if (irDiretoParaPagamento.value) {
      await router.push({
        path: "/app/configuracoes",
        query: { aba: "assinatura", checkout: "1" },
      });
    } else {
      await router.push("/app/dashboard");
    }
  } catch (err) {
    erro.value = err.message || "Não foi possível criar o acesso.";
  } finally {
    enviando.value = false;
  }
}
</script>
