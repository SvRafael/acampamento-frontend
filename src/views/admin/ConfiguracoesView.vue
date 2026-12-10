<template>
  <div>
    <div class="d-flex flex-wrap justify-space-between align-center ga-3 mb-5">
      <div>
        <h1 class="text-h5 font-weight-bold text-secondary">Configurações da Paróquia & SaaS</h1>
        <p class="text-body-2 text-medium-emphasis">
          Gerencie equipes, regras da frente, conta de recebimento da paróquia e a assinatura da
          plataforma.
        </p>
      </div>
    </div>

    <v-alert v-if="mensagemSucesso" type="success" variant="tonal" closable class="mb-4">
      {{ mensagemSucesso }}
    </v-alert>

    <v-alert v-if="mensagemErro" type="error" variant="tonal" closable class="mb-4">
      {{ mensagemErro }}
    </v-alert>

    <v-card class="rounded-lg" elevation="2">
      <v-tabs v-model="aba" color="primary" show-arrows>
        <v-tab value="assinatura" prepend-icon="mdi-crown-outline">
          Assinatura SaaS (Plataforma)
        </v-tab>
        <v-tab value="recebimento" prepend-icon="mdi-bank-transfer-in">
          Recebimento da Paróquia
        </v-tab>
        <v-tab value="frentes" prepend-icon="mdi-compass-outline"> Frentes / Modalidades </v-tab>
        <v-tab value="equipes" prepend-icon="mdi-account-group-outline">
          Equipes de Trabalho
        </v-tab>
      </v-tabs>

      <v-divider />

      <v-card-text class="pa-4 pa-sm-6">
        <!-- ==================== ABA 1: ASSINATURA SAAS (PARÓQUIA -> PLATAFORMA) ==================== -->
        <div v-if="aba === 'assinatura'">
          <v-row>
            <v-col cols="12" md="7">
              <v-card variant="outlined" class="pa-5 rounded-lg h-100">
                <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-3">
                  <div>
                    <div class="text-overline text-primary font-weight-bold">
                      LICENÇA DE USO DO SOFTWARE
                    </div>
                    <h2 class="text-h6 font-weight-bold text-secondary">
                      Plano {{ acampaStore.planoParoquiaAtiva?.nome }}
                    </h2>
                  </div>

                  <v-chip :color="corStatusAssinatura" variant="flat" class="font-weight-bold">
                    {{ rotuloStatusAssinatura }}
                  </v-chip>
                </div>

                <p class="text-body-2 text-medium-emphasis mb-4">
                  Esta assinatura refere-se exclusivamente ao licenciamento do sistema
                  <strong>AcampaGestão</strong> para a paróquia. Os valores pagos pelos campistas e
                  servos vão direto para a conta configurada na aba
                  <em>Recebimento da Paróquia</em>.
                </p>

                <v-list density="compact" class="bg-background rounded-lg pa-3 mb-4">
                  <v-list-item>
                    <template #prepend>
                      <v-icon icon="mdi-calendar-clock" color="primary" class="mr-3" />
                    </template>
                    <v-list-item-title class="text-body-2 text-wrap">
                      <span v-if="acampaStore.paroquiaAtiva?.statusAssinatura === 'TRIAL'">
                        Teste grátis válido por mais
                        <strong>{{ acampaStore.paroquiaAtiva?.diasRestantesTrial }} dia(s)</strong>
                        (expira em {{ formatarData(acampaStore.paroquiaAtiva?.trialExpiraEm) }}).
                      </span>
                      <span v-else-if="acampaStore.paroquiaAtiva?.statusAssinatura === 'ATIVA'">
                        Assinatura ativa até
                        <strong>{{
                          formatarData(acampaStore.paroquiaAtiva?.assinaturaValidaAte)
                        }}</strong
                        >.
                      </span>
                      <span v-else>
                        Período de teste encerrado. Ative um plano para liberar novas inscrições.
                      </span>
                    </v-list-item-title>
                  </v-list-item>

                  <v-list-item>
                    <template #prepend>
                      <v-icon icon="mdi-layers-outline" color="primary" class="mr-3" />
                    </template>
                    <v-list-item-title class="text-body-2">
                      Frentes ativas:
                      <strong>{{ acampaStore.modalidadesParoquiaAtiva.length }}</strong>
                      <span v-if="acampaStore.planoParoquiaAtiva?.limiteFrentes">
                        de {{ acampaStore.planoParoquiaAtiva.limiteFrentes }}
                      </span>
                      <span v-else>(Ilimitadas)</span>
                    </v-list-item-title>
                  </v-list-item>
                </v-list>

                <v-btn
                  color="primary"
                  size="large"
                  prepend-icon="mdi-credit-card-check-outline"
                  class="font-weight-bold"
                  @click="dialogCheckoutSaas = true"
                >
                  {{
                    acampaStore.paroquiaAtiva?.statusAssinatura === "ATIVA"
                      ? "Alterar Plano ou Renovar Assinatura"
                      : "Assinar Plano SaaS Agora"
                  }}
                </v-btn>
              </v-card>
            </v-col>

            <v-col cols="12" md="5">
              <v-card color="secondary" class="pa-5 rounded-lg text-white h-100">
                <div class="text-overline text-blue-lighten-3">RESUMO DOS PLANOS</div>
                <div class="text-subtitle-1 font-weight-bold mb-3">
                  Tabela Vigente (Ciclo Anual)
                </div>

                <div class="d-flex flex-column ga-3">
                  <div class="pa-3 rounded bg-white text-secondary">
                    <div class="d-flex justify-space-between font-weight-bold">
                      <span>Frente Única</span>
                      <span class="text-primary">R$ 79/mês</span>
                    </div>
                    <div class="text-caption text-medium-emphasis">1 frente ativa</div>
                  </div>

                  <div class="pa-3 rounded bg-white text-secondary">
                    <div class="d-flex justify-space-between font-weight-bold">
                      <span>Paróquia Completa</span>
                      <span class="text-primary">R$ 189/mês</span>
                    </div>
                    <div class="text-caption text-medium-emphasis">
                      Frentes ilimitadas + Passaporte Único
                    </div>
                  </div>

                  <div class="pa-3 rounded bg-white text-secondary">
                    <div class="d-flex justify-space-between font-weight-bold">
                      <span>Rede / Forania</span>
                      <span class="text-primary">R$ 379/mês</span>
                    </div>
                    <div class="text-caption text-medium-emphasis">
                      Múltiplas paróquias e histórico cruzado
                    </div>
                  </div>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <!-- ==================== ABA 2: RECEBIMENTO DA PARÓQUIA (CAMPISTAS -> PARÓQUIA) ==================== -->
        <div v-else-if="aba === 'recebimento'">
          <v-alert type="info" variant="tonal" class="mb-5">
            <strong>Carteira da Paróquia:</strong> Configure aqui onde os pais de campistas e
            membros de equipe pagam as taxas das edições. O valor cai direto para a paróquia.
          </v-alert>

          <v-form style="max-width: 680px" @submit.prevent="salvarRecebimento">
            <v-row>
              <v-col cols="12" sm="6">
                <v-select
                  v-model="formRecebimento.gateway"
                  :items="[
                    { title: 'Pix Direto / Manual', value: 'PIX_MANUAL' },
                    { title: 'Asaas (Pix + Cartão Automático)', value: 'ASAAS' },
                    { title: 'Mercado Pago (Pix + Cartão)', value: 'MERCADO_PAGO' },
                  ]"
                  label="Meio de Recebimento"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-select
                  v-model="formRecebimento.maxParcelasCartao"
                  :items="[1, 2, 3, 4, 5, 6, 10, 12]"
                  label="Máximo de Parcelas no Cartão"
                />
              </v-col>

              <v-col cols="12">
                <v-text-field
                  v-model="formRecebimento.chavePix"
                  label="Chave Pix Oficial da Paróquia *"
                  placeholder="CNPJ, E-mail ou Chave Aleatória da Paróquia"
                  prepend-inner-icon="mdi-qrcode"
                />
              </v-col>

              <v-col cols="12">
                <v-text-field
                  v-model="formRecebimento.apiToken"
                  label="Token de Integração do Gateway da Paróquia (Opcional)"
                  placeholder="Chave de API Asaas / Mercado Pago da paróquia para baixa automática"
                  prepend-inner-icon="mdi-key-variant"
                />
              </v-col>

              <v-col cols="12">
                <v-switch
                  v-model="formRecebimento.repassarTaxaCartao"
                  color="primary"
                  hide-details
                  label="Repassar taxa da maquininha / parcelamento ao inscrito"
                />
              </v-col>
            </v-row>

            <v-btn
              type="submit"
              color="primary"
              size="large"
              class="mt-4 font-weight-bold"
              :loading="salvandoRecebimento"
            >
              Salvar Dados de Recebimento da Paróquia
            </v-btn>
          </v-form>
        </div>

        <!-- ==================== ABA 3: FRENTES / MODALIDADES ==================== -->
        <div v-else-if="aba === 'frentes'">
          <v-alert type="info" variant="tonal" class="mb-5">
            Cada frente possui seu próprio acesso e coordenação. Para cadastrar outra frente nesta
            paróquia com e-mail e senha próprios, utilize a aba
            <strong>Criar Acesso</strong> na tela inicial de login e selecione esta paróquia.
          </v-alert>

          <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
            Frentes Cadastradas na Paróquia
          </div>

          <v-row>
            <v-col
              v-for="frente in acampaStore.modalidadesParoquiaAtiva"
              :key="frente.codigo"
              cols="12"
              sm="6"
              md="4"
            >
              <v-card
                variant="outlined"
                class="pa-4 h-100 d-flex flex-column justify-space-between"
                :style="
                  isFrenteLogada(frente.codigo)
                    ? 'border-color: #1e3a8a; background-color: #f8fafc;'
                    : ''
                "
              >
                <div>
                  <div class="d-flex justify-space-between align-center ga-2 mb-2">
                    <span class="font-weight-bold text-secondary">{{ frente.label }}</span>
                    <v-chip
                      size="x-small"
                      :color="isFrenteLogada(frente.codigo) ? 'primary' : 'secondary'"
                      :variant="isFrenteLogada(frente.codigo) ? 'flat' : 'tonal'"
                    >
                      {{ isFrenteLogada(frente.codigo) ? "Sua Frente" : frente.codigo }}
                    </v-chip>
                  </div>

                  <div class="text-caption text-medium-emphasis mb-1">
                    Pré-requisito de caminhada:
                    <strong>{{ frente.requisitoCodigo || "Nenhum (Entrada livre)" }}</strong>
                  </div>

                  <div v-if="frente.descricao" class="text-caption text-medium-emphasis">
                    {{ frente.descricao }}
                  </div>
                </div>

                <div v-if="isFrenteLogada(frente.codigo)" class="mt-3 pt-2 border-t">
                  <v-btn
                    size="small"
                    color="primary"
                    variant="tonal"
                    block
                    prepend-icon="mdi-pencil-outline"
                    @click="abrirEditarFrenteAtiva(frente)"
                  >
                    Editar Regras da Frente
                  </v-btn>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </div>

        <!-- ==================== ABA 4: EQUIPES DE TRABALHO ==================== -->
        <div v-else-if="aba === 'equipes'">
          <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-4">
            <div class="text-subtitle-1 font-weight-bold text-secondary">
              Catálogo de Equipes de Trabalho
            </div>
            <div class="d-flex ga-2">
              <v-btn variant="outlined" color="secondary" size="small" @click="restaurarEquipes">
                Restaurar 14 Padrão
              </v-btn>
              <v-btn
                color="primary"
                size="small"
                prepend-icon="mdi-plus"
                @click="abrirModalNovaEquipe"
              >
                Nova Equipe
              </v-btn>
            </div>
          </div>

          <v-row dense>
            <v-col v-for="eq in acampaStore.equipes" :key="eq.codigo" cols="12" sm="6" md="4">
              <v-card variant="outlined" class="pa-3 d-flex justify-space-between align-center">
                <div class="d-flex align-center">
                  <v-icon :icon="eq.icone || 'mdi-account-group'" color="primary" class="mr-3" />
                  <div>
                    <div class="text-body-2 font-weight-bold">{{ eq.nome }}</div>
                    <div class="text-caption text-medium-emphasis">{{ eq.codigo }}</div>
                  </div>
                </div>
                <v-btn
                  icon="mdi-delete-outline"
                  size="small"
                  variant="text"
                  color="error"
                  @click="removerEquipe(eq.codigo)"
                />
              </v-card>
            </v-col>
          </v-row>
        </div>
      </v-card-text>
    </v-card>

    <!-- ==================== MODAL CHECKOUT ASSINATURA SAAS ==================== -->
    <v-dialog v-model="dialogCheckoutSaas" max-width="560">
      <v-card class="rounded-xl">
        <v-card-title class="bg-primary text-white pa-4">
          Ativar Assinatura SaaS — AcampaGestão
        </v-card-title>

        <v-card-text class="pa-5">
          <div v-if="!resultadoCheckout">
            <v-select
              v-model="checkoutForm.planoCodigo"
              :items="[
                { title: 'Frente Única (1 frente)', value: 'FRENTE_UNICA' },
                { title: 'Paróquia Completa (Frentes ilimitadas)', value: 'PAROQUIA_COMPLETA' },
                { title: 'Rede / Forania (Múltiplas paróquias)', value: 'REDE_FORANIA' },
              ]"
              label="Escolha o Plano"
            />

            <v-btn-toggle
              v-model="checkoutForm.ciclo"
              mandatory
              color="primary"
              variant="outlined"
              class="mb-4 w-100"
              divided
            >
              <v-btn value="ANUAL" class="flex-grow-1">Anual (20% OFF)</v-btn>
              <v-btn value="MENSAL" class="flex-grow-1">Mensal</v-btn>
            </v-btn-toggle>

            <v-select
              v-model="checkoutForm.formaPagamento"
              :items="[
                { title: 'Pix (Liberação imediata)', value: 'PIX' },
                { title: 'Cartão de Crédito Corporativo / Paroquial', value: 'CARTAO_CREDITO' },
              ]"
              label="Forma de Pagamento"
            />

            <v-card variant="tonal" color="primary" class="pa-4 text-center mb-4">
              <div class="text-caption text-uppercase font-weight-bold">Total a Pagar</div>
              <div class="text-h4 font-weight-bold">{{ valorCheckoutFormatado }}</div>
              <div class="text-caption">
                {{
                  checkoutForm.ciclo === "ANUAL"
                    ? "Acesso liberado por 365 dias"
                    : "Renovação mensal a cada 30 dias"
                }}
              </div>
            </v-card>

            <v-checkbox
              v-model="checkoutForm.simularAprovacao"
              color="success"
              density="compact"
              hide-details
              label="Simular confirmação imediata do pagamento (Ambiente de Testes)"
            />
          </div>

          <div v-else class="text-center">
            <v-icon
              :icon="
                resultadoCheckout.statusAtualizado === 'ATIVA'
                  ? 'mdi-check-circle'
                  : 'mdi-qrcode-scan'
              "
              :color="resultadoCheckout.statusAtualizado === 'ATIVA' ? 'success' : 'primary'"
              size="56"
              class="mb-3"
            />
            <h3 class="text-h6 font-weight-bold mb-2">
              {{
                resultadoCheckout.statusAtualizado === "ATIVA"
                  ? "Assinatura Ativada com Sucesso!"
                  : "Fatura Gerada — Aguardando Pagamento"
              }}
            </h3>
            <p class="text-body-2 text-medium-emphasis mb-3">
              Protocolo: <strong>{{ resultadoCheckout.checkoutTxId }}</strong>
            </p>

            <v-textarea
              v-if="resultadoCheckout.statusAtualizado !== 'ATIVA'"
              :model-value="resultadoCheckout.pixCopiaECola"
              label="Pix Copia e Cola da Assinatura"
              rows="3"
              readonly
            />
          </div>
        </v-card-text>

        <v-card-actions class="pa-4 border-t">
          <v-spacer />
          <v-btn variant="text" @click="fecharCheckoutSaas">Fechar</v-btn>
          <v-btn
            v-if="!resultadoCheckout"
            color="primary"
            variant="flat"
            class="font-weight-bold"
            :loading="processandoCheckout"
            @click="confirmarCheckoutSaas"
          >
            Confirmar e Gerar Cobrança
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ==================== MODAL EDITAR REGRAS DA FRENTE ATIVA ==================== -->
    <v-dialog v-model="dialogEditarFrente" max-width="480">
      <v-card>
        <v-card-title>Editar Regras da Frente ({{ formFrenteAtiva.codigo }})</v-card-title>
        <v-card-text>
          <v-text-field v-model="formFrenteAtiva.label" label="Nome de Exibição da Frente *" />
          <v-select
            v-model="formFrenteAtiva.requisitoCodigo"
            :items="opcoesPreRequisito"
            item-title="label"
            item-value="codigo"
            label="Pré-requisito de Caminhada (Opcional)"
            clearable
          />
          <v-textarea
            v-model="formFrenteAtiva.descricao"
            label="Descrição / Observação da Frente"
            rows="2"
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="dialogEditarFrente = false">Cancelar</v-btn>
          <v-btn color="primary" :loading="salvandoFrente" @click="salvarFrenteAtiva">
            Salvar Alterações
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ==================== MODAL NOVA EQUIPE ==================== -->
    <v-dialog v-model="dialogNovaEquipe" max-width="440">
      <v-card>
        <v-card-title>Nova Equipe de Trabalho</v-card-title>
        <v-card-text>
          <v-text-field
            v-model="novaEquipe.nome"
            label="Nome da Equipe *"
            placeholder="Ex.: Apoio Externo"
          />
          <v-text-field
            v-model="novaEquipe.codigo"
            label="Código (Opcional)"
            placeholder="Ex.: APOIO_EXTERNO"
          />
          <v-select
            v-model="novaEquipe.icone"
            :items="ICONES_EQUIPES_DISPONIVEIS"
            item-title="title"
            item-value="value"
            label="Ícone da Equipe"
          >
            <template #prepend-inner>
              <v-icon :icon="novaEquipe.icone || 'mdi-account-group'" color="primary" />
            </template>
          </v-select>
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn variant="text" @click="dialogNovaEquipe = false">Cancelar</v-btn>
          <v-btn
            color="primary"
            :loading="salvandoEquipe"
            :disabled="!novaEquipe.nome?.trim()"
            @click="criarNovaEquipe"
          >
            Salvar
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRoute } from "vue-router";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import { ICONES_EQUIPES_DISPONIVEIS, MODALIDADES_PADRAO } from "@/domain/regrasAcampamento";
import { paroquiaApi, configApi } from "@/services/api";

const route = useRoute();
const acampaStore = useAcampamentoStore();

const aba = ref("assinatura");
const mensagemSucesso = ref("");
const mensagemErro = ref("");

const dialogCheckoutSaas = ref(false);
const processandoCheckout = ref(false);
const resultadoCheckout = ref(null);

const checkoutForm = ref({
  planoCodigo: "PAROQUIA_COMPLETA",
  ciclo: "ANUAL",
  formaPagamento: "PIX",
  simularAprovacao: true,
});

const salvandoRecebimento = ref(false);
const formRecebimento = ref({
  gateway: "PIX_MANUAL",
  chavePix: "",
  apiToken: "",
  maxParcelasCartao: 3,
  repassarTaxaCartao: false,
});

const dialogEditarFrente = ref(false);
const salvandoFrente = ref(false);
const formFrenteAtiva = ref({ codigo: "", label: "", requisitoCodigo: null, descricao: "" });

const dialogNovaEquipe = ref(false);
const salvandoEquipe = ref(false);
const novaEquipe = ref({ codigo: "", nome: "", icone: "mdi-account-group" });

const opcoesPreRequisito = computed(() => {
  const mapa = new Map();
  MODALIDADES_PADRAO.forEach((m) => mapa.set(m.codigo, m));
  (acampaStore.modalidadesParoquiaAtiva || []).forEach((m) => mapa.set(m.codigo, m));
  return Array.from(mapa.values());
});

const corStatusAssinatura = computed(() => {
  const st = acampaStore.paroquiaAtiva?.statusAssinatura;
  if (st === "ATIVA") return "success";
  if (st === "TRIAL") return "info";
  return "error";
});

const rotuloStatusAssinatura = computed(() => {
  const st = acampaStore.paroquiaAtiva?.statusAssinatura;
  if (st === "ATIVA") return "ASSINATURA ATIVA";
  if (st === "TRIAL") {
    return `TESTE GRÁTIS (${acampaStore.paroquiaAtiva?.diasRestantesTrial || 0} DIAS)`;
  }
  return "ASSINATURA PENDENTE";
});

const valorCheckoutFormatado = computed(() => {
  const anual = checkoutForm.value.ciclo === "ANUAL";
  let valor = anual ? 2268 : 239;
  if (checkoutForm.value.planoCodigo === "FRENTE_UNICA") valor = anual ? 948 : 99;
  if (checkoutForm.value.planoCodigo === "REDE_FORANIA") valor = anual ? 4548 : 469;
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
});

function isFrenteLogada(codigo) {
  return (
    String(codigo || "").toUpperCase() === String(acampaStore.modalidadeLogada || "").toUpperCase()
  );
}

watch(
  () => acampaStore.paroquiaAtiva,
  (par) => {
    if (!par) return;
    checkoutForm.value.planoCodigo = par.plano || "PAROQUIA_COMPLETA";
    checkoutForm.value.ciclo = par.cicloCobranca || "ANUAL";
    formRecebimento.value = {
      gateway: par.gateway || "PIX_MANUAL",
      chavePix: par.chavePix || "",
      apiToken: par.apiToken || "",
      maxParcelasCartao: par.maxParcelasCartao ?? 3,
      repassarTaxaCartao: Boolean(par.repassarTaxaCartao),
    };
  },
  { immediate: true },
);

onMounted(() => {
  if (route.query.aba) {
    aba.value = String(route.query.aba);
  }
  if (route.query.checkout === "1") {
    aba.value = "assinatura";
    dialogCheckoutSaas.value = true;
  }
});

function formatarData(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("pt-BR");
}

async function confirmarCheckoutSaas() {
  processandoCheckout.value = true;
  mensagemErro.value = "";
  try {
    resultadoCheckout.value = await paroquiaApi.iniciarCheckoutSaas(checkoutForm.value);
    await acampaStore.carregarContextoAutenticado();
    if (resultadoCheckout.value.statusAtualizado === "ATIVA") {
      mensagemSucesso.value = "Assinatura SaaS ativada com sucesso!";
    }
  } catch (err) {
    mensagemErro.value = err.message || "Erro ao iniciar checkout da assinatura.";
  } finally {
    processandoCheckout.value = false;
  }
}

function fecharCheckoutSaas() {
  dialogCheckoutSaas.value = false;
  resultadoCheckout.value = null;
}

async function salvarRecebimento() {
  salvandoRecebimento.value = true;
  mensagemErro.value = "";
  try {
    await acampaStore.atualizarConfigRecebimento(formRecebimento.value);
    mensagemSucesso.value = "Dados de recebimento da paróquia atualizados com sucesso!";
  } catch (err) {
    mensagemErro.value = err.message || "Erro ao salvar dados de recebimento.";
  } finally {
    salvandoRecebimento.value = false;
  }
}

function abrirEditarFrenteAtiva(frente) {
  formFrenteAtiva.value = {
    codigo: frente.codigo,
    label: frente.label || "",
    requisitoCodigo: frente.requisitoCodigo || null,
    descricao: frente.descricao || "",
  };
  dialogEditarFrente.value = true;
}

async function salvarFrenteAtiva() {
  salvandoFrente.value = true;
  mensagemErro.value = "";
  try {
    await configApi.salvarModalidade(formFrenteAtiva.value);
    await acampaStore.recarregarParoquia();
    dialogEditarFrente.value = false;
    mensagemSucesso.value = "Regras da frente atualizadas com sucesso!";
  } catch (err) {
    mensagemErro.value = err.message || "Não foi possível atualizar as regras da frente.";
  } finally {
    salvandoFrente.value = false;
  }
}

function abrirModalNovaEquipe() {
  novaEquipe.value = { codigo: "", nome: "", icone: "mdi-account-group" };
  dialogNovaEquipe.value = true;
}

async function criarNovaEquipe() {
  salvandoEquipe.value = true;
  mensagemErro.value = "";
  try {
    await acampaStore.salvarEquipeConfig(novaEquipe.value);
    dialogNovaEquipe.value = false;
    novaEquipe.value = { codigo: "", nome: "", icone: "mdi-account-group" };
    mensagemSucesso.value = "Equipe salva com sucesso!";
  } catch (err) {
    mensagemErro.value = err.message || "Não foi possível salvar a equipe.";
  } finally {
    salvandoEquipe.value = false;
  }
}

async function removerEquipe(codigo) {
  mensagemErro.value = "";
  try {
    await acampaStore.removerEquipeConfig(codigo);
    mensagemSucesso.value = "Equipe removida com sucesso.";
  } catch (err) {
    mensagemErro.value = err.message || "Não foi possível remover a equipe.";
  }
}

async function restaurarEquipes() {
  mensagemErro.value = "";
  try {
    await acampaStore.restaurarEquipesPadrao();
    mensagemSucesso.value = "Catálogo restaurado para as 14 equipes padrão.";
  } catch (err) {
    mensagemErro.value = err.message || "Não foi possível restaurar as equipes padrão.";
  }
}
</script>
