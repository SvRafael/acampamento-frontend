<template>
  <v-container class="py-6" style="max-width: 780px">
    <v-card v-if="carregando" class="pa-8 text-center">
      <v-progress-circular indeterminate color="primary" size="48" class="mb-3" />
      <div class="text-body-1 text-medium-emphasis">Carregando portal de pagamento...</div>
    </v-card>

    <v-card v-else class="overflow-hidden" elevation="4">
      <!-- Cabeçalho Azul Marinho -->
      <div class="bg-secondary pa-6 text-white">
        <div class="d-flex flex-wrap justify-space-between align-center ga-2">
          <div>
            <div class="text-overline text-blue-lighten-3" style="line-height: 1.2">
              PORTAL DE PAGAMENTO ONLINE • {{ paroquiaEdicao?.nome }}
            </div>
            <h1 class="text-h5 font-weight-bold mt-1">
              {{ edicaoAtual?.nome || "Edição não encontrada" }}
            </h1>
            <p v-if="edicaoAtual" class="text-body-2 text-blue-lighten-4 mt-1">
              Frente: <strong>{{ edicaoAtual.modalidade }}</strong>
              <span v-if="edicaoAtual.localEvento"> • Local: {{ edicaoAtual.localEvento }}</span>
            </p>
          </div>

          <v-chip
            color="primary"
            variant="flat"
            prepend-icon="mdi-shield-check"
            class="font-weight-bold"
          >
            Baixa Automática
          </v-chip>
        </div>
      </div>

      <!-- Caso a edição não exista -->
      <v-card-text v-if="!edicaoAtual" class="pa-8 text-center">
        <v-icon icon="mdi-alert-circle-outline" color="error" size="56" class="mb-3" />
        <h2 class="text-h6 font-weight-bold text-secondary">Link de Edição Inválido</h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Verifique com a direção do acampamento o endereço correto para pagamento.
        </p>
      </v-card-text>

      <!-- Caso a edição já tenha sido encerrada -->
      <v-card-text v-else-if="edicaoAtual.status === 'ENCERRADO'" class="pa-8 text-center">
        <v-icon icon="mdi-archive-check" color="info" size="56" class="mb-3" />
        <h2 class="text-h6 font-weight-bold text-secondary">Edição Encerrada</h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Os pagamentos online para o <strong>{{ edicaoAtual.nome }}</strong> já foram encerrados
          pela direção.
        </p>
      </v-card-text>

      <!-- Fluxo Principal de Consulta e Pagamento -->
      <v-card-text v-else class="pa-5 pa-sm-7">
        <!-- ETAPA 1: BUSCA POR CPF -->
        <v-card variant="outlined" class="pa-4 mb-5 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-1">
            1. Localize sua Inscrição pelo CPF
          </div>
          <p class="text-caption text-medium-emphasis mb-3">
            Por segurança e conformidade com a LGPD, a consulta é realizada exclusivamente pelo seu
            CPF.
          </p>

          <v-row align="start" dense>
            <v-col cols="12" sm="8">
              <v-text-field
                :model-value="cpfDigitado"
                label="Digite seu CPF (000.000.000-00)"
                prepend-inner-icon="mdi-card-account-details-outline"
                maxlength="14"
                :rules="[regraCpfObrigatorio]"
                @update:model-value="(v) => (cpfDigitado = mascaraCpf(v))"
                @keyup.enter="consultarCpf"
              />
            </v-col>
            <v-col cols="12" sm="4">
              <v-btn
                color="primary"
                block
                size="large"
                prepend-icon="mdi-magnify"
                :loading="consultandoCpf"
                :disabled="!validarCpf(cpfDigitado)"
                @click="consultarCpf"
              >
                Consultar
              </v-btn>
            </v-col>
          </v-row>

          <v-alert
            v-if="buscaRealizada && inscricoesEncontradas.length === 0"
            type="warning"
            variant="tonal"
            density="compact"
            class="mt-3"
          >
            Nenhuma inscrição encontrada para este CPF no <strong>{{ edicaoAtual.nome }}</strong
            >. Confira os números digitados ou entre em contato com a Secretaria do acampamento.
          </v-alert>
        </v-card>

        <!-- Se houver mais de um vínculo no mesmo CPF -->
        <div v-if="inscricoesEncontradas.length > 1" class="mb-4">
          <div class="text-caption font-weight-bold text-secondary mb-1">
            Encontramos mais de uma inscrição vinculada a este CPF. Selecione qual deseja pagar:
          </div>
          <v-btn-toggle
            v-model="indiceSelecionado"
            color="primary"
            mandatory
            divided
            class="w-100 border"
            @update:model-value="prepararValoresPagamento"
          >
            <v-btn
              v-for="(item, idx) in inscricoesEncontradas"
              :key="item.registroId"
              :value="idx"
              class="flex-grow-1"
            >
              {{ item.rotuloTipo }}
            </v-btn>
          </v-btn-toggle>
        </div>

        <!-- DADOS DA INSCRIÇÃO LOCALIZADA -->
        <div v-if="inscricaoAtiva">
          <v-card variant="outlined" class="pa-4 mb-5" style="border-color: #1e3a8a">
            <div class="d-flex flex-wrap justify-space-between align-start ga-2 mb-3">
              <div>
                <div class="text-caption text-medium-emphasis">Inscrito(a) identificado(a):</div>
                <div class="text-h6 font-weight-bold text-secondary">
                  {{ inscricaoAtiva.nomeMascarado }}
                </div>
                <div class="text-caption text-primary font-weight-bold">
                  {{ inscricaoAtiva.rotuloTipo }} • {{ inscricaoAtiva.detalheEquipe }}
                </div>
              </div>

              <v-chip
                :color="corStatus(inscricaoAtiva.statusPagamento)"
                variant="flat"
                class="font-weight-bold"
              >
                {{ labelStatus(inscricaoAtiva.statusPagamento) }}
              </v-chip>
            </div>

            <v-divider class="my-3" />

            <v-row dense class="text-center">
              <v-col cols="4">
                <div class="text-caption text-medium-emphasis">
                  {{
                    inscricaoAtiva.tipoInscricao === "EQUIPE"
                      ? "Total (Taxa + Camisetas)"
                      : "Valor da Taxa"
                  }}
                </div>
                <div class="text-subtitle-1 font-weight-bold text-secondary">
                  {{ formatarMoeda(inscricaoAtiva.valorTotal) }}
                </div>
              </v-col>
              <v-col cols="4">
                <div class="text-caption text-medium-emphasis">Já Pago</div>
                <div class="text-subtitle-1 font-weight-bold text-success">
                  {{ formatarMoeda(inscricaoAtiva.valorPago) }}
                </div>
              </v-col>
              <v-col cols="4">
                <div class="text-caption text-medium-emphasis">Saldo Restante</div>
                <div
                  class="text-subtitle-1 font-weight-bold"
                  :class="inscricaoAtiva.saldoRestante > 0 ? 'text-error' : 'text-success'"
                >
                  {{ formatarMoeda(inscricaoAtiva.saldoRestante) }}
                </div>
              </v-col>
            </v-row>
          </v-card>

          <!-- COMPROVANTE DE PAGAMENTO RECÉM-CONCLUÍDO -->
          <v-alert
            v-if="ultimoComprovante"
            type="success"
            variant="tonal"
            icon="mdi-check-decagram"
            class="mb-5"
          >
            <div class="font-weight-bold text-subtitle-2">
              Pagamento Confirmado! Protocolo: {{ ultimoComprovante.protocolo }}
            </div>
            <div class="text-body-2 mt-1">
              Valor pago:
              <strong>{{ formatarMoeda(ultimoComprovante.valorLiquidoPago) }}</strong> ({{
                ultimoComprovante.formaPagamento
              }}
              <span v-if="ultimoComprovante.parcelas > 1">
                em {{ ultimoComprovante.parcelas }}x </span
              >) • Novo saldo em aberto:
              <strong>{{ formatarMoeda(ultimoComprovante.saldoRestante) }}</strong
              >.
            </div>
            <div class="text-caption mt-1">
              A tabela da Direção do Acampamento já foi atualizada automaticamente.
            </div>
          </v-alert>

          <!-- CASO JÁ ESTEJA 100% QUITADO -->
          <v-card
            v-if="inscricaoAtiva.saldoRestante <= 0"
            color="success"
            variant="tonal"
            class="pa-6 text-center"
          >
            <v-icon icon="mdi-check-circle" size="54" color="success" class="mb-2" />
            <h3 class="text-h6 font-weight-bold text-success">Valor 100% Quitado!</h3>
            <p class="text-body-2 mt-1">
              Não há nenhum valor pendente para esta inscrição. Bom acampamento!
            </p>
          </v-card>

          <!-- ETAPA 2 & 3: ESCOLHA DO VALOR (INTEGRAL / PARCIAL) E FORMA DE PAGAMENTO -->
          <div v-else>
            <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
              2. Escolha o Valor que Deseja Pagar Agora
            </div>

            <v-btn-toggle
              v-model="modalidadeValor"
              color="primary"
              mandatory
              divided
              class="w-100 mb-3 border"
              @update:model-value="aoTrocarModalidadeValor"
            >
              <v-btn value="TOTAL" class="flex-grow-1" prepend-icon="mdi-check-all">
                Quitar Saldo Total ({{ formatarMoeda(inscricaoAtiva.saldoRestante) }})
              </v-btn>
              <v-btn value="PARCIAL" class="flex-grow-1" prepend-icon="mdi-chart-pie">
                Pagar Parte (Parcial)
              </v-btn>
            </v-btn-toggle>

            <v-card
              v-if="modalidadeValor === 'PARCIAL'"
              variant="outlined"
              class="pa-4 mb-4 bg-background"
            >
              <v-row align="center">
                <v-col cols="12" sm="6">
                  <v-text-field
                    v-model.number="valorParcialDigitado"
                    label="Quanto deseja pagar agora? *"
                    type="number"
                    step="0.01"
                    min="5"
                    :max="inscricaoAtiva.saldoRestante"
                    prefix="R$"
                    hide-details
                  />
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="d-flex ga-2 mb-1">
                    <v-btn
                      size="x-small"
                      variant="tonal"
                      color="primary"
                      @click="
                        valorParcialDigitado = Number((inscricaoAtiva.saldoRestante / 2).toFixed(2))
                      "
                    >
                      50% ({{ formatarMoeda(inscricaoAtiva.saldoRestante / 2) }})
                    </v-btn>
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    Após este pagamento, restará em aberto:
                    <strong class="text-secondary">
                      {{
                        formatarMoeda(
                          Math.max(0, inscricaoAtiva.saldoRestante - valorLiquidoSelecionado),
                        )
                      }}
                    </strong>
                  </div>
                </v-col>
              </v-row>
            </v-card>

            <div class="text-subtitle-2 font-weight-bold text-secondary mb-2 mt-4">
              3. Selecione a Forma de Pagamento
            </div>

            <v-btn-toggle
              v-model="formaPagamento"
              color="primary"
              mandatory
              divided
              class="w-100 mb-4 border"
            >
              <v-btn value="PIX" class="flex-grow-1" prepend-icon="mdi-qrcode">
                Pix Instantâneo
              </v-btn>
              <v-btn value="CARTAO" class="flex-grow-1" prepend-icon="mdi-credit-card-outline">
                Cartão de Crédito (Parcelado)
              </v-btn>
            </v-btn-toggle>

            <!-- OPÇÃO A: PIX INSTANTÂNEO -->
            <v-card
              v-if="formaPagamento === 'PIX'"
              variant="outlined"
              class="pa-5 text-center bg-background"
            >
              <div class="text-subtitle-1 font-weight-bold text-secondary">
                Pagamento via Pix — {{ formatarMoeda(valorLiquidoSelecionado) }}
              </div>
              <p class="text-caption text-medium-emphasis mb-4">
                Escaneie o QR Code no aplicativo do seu banco ou copie o código Pix abaixo. A
                confirmação é automática.
              </p>

              <div class="d-inline-block pa-3 bg-white rounded border mb-3">
                <svg width="160" height="160" viewBox="0 0 160 160" aria-label="QR Code Pix">
                  <rect width="160" height="160" fill="#FFFFFF" />
                  <rect
                    x="12"
                    y="12"
                    width="42"
                    height="42"
                    fill="none"
                    stroke="#0F172A"
                    stroke-width="6"
                  />
                  <rect x="22" y="22" width="22" height="22" fill="#0F172A" />
                  <rect
                    x="106"
                    y="12"
                    width="42"
                    height="42"
                    fill="none"
                    stroke="#0F172A"
                    stroke-width="6"
                  />
                  <rect x="116" y="22" width="22" height="22" fill="#0F172A" />
                  <rect
                    x="12"
                    y="106"
                    width="42"
                    height="42"
                    fill="none"
                    stroke="#0F172A"
                    stroke-width="6"
                  />
                  <rect x="22" y="116" width="22" height="22" fill="#0F172A" />
                  <rect x="66" y="18" width="10" height="10" fill="#0F172A" />
                  <rect x="84" y="26" width="12" height="12" fill="#0F172A" />
                  <rect x="66" y="44" width="24" height="10" fill="#1E3A8A" />
                  <rect x="20" y="68" width="16" height="12" fill="#0F172A" />
                  <rect x="48" y="66" width="22" height="22" fill="#1E3A8A" />
                  <rect x="82" y="68" width="14" height="14" fill="#0F172A" />
                  <rect x="108" y="66" width="28" height="10" fill="#0F172A" />
                  <rect x="124" y="84" width="20" height="14" fill="#1E3A8A" />
                  <rect x="66" y="102" width="14" height="24" fill="#0F172A" />
                  <rect x="92" y="108" width="22" height="12" fill="#1E3A8A" />
                  <rect x="126" y="112" width="18" height="32" fill="#0F172A" />
                  <rect x="70" y="136" width="42" height="10" fill="#0F172A" />
                </svg>
              </div>

              <div class="mb-4" style="max-width: 480px; margin: 0 auto">
                <v-text-field
                  :model-value="codigoPixCopiaECola"
                  label="Pix Copia e Cola"
                  readonly
                  density="compact"
                  append-inner-icon="mdi-content-copy"
                  hide-details
                  @click:append-inner="copiarCodigoPix"
                />
              </div>

              <v-btn
                color="success"
                size="large"
                prepend-icon="mdi-check-circle"
                :loading="processandoPagamento"
                :disabled="!valorValido"
                @click="confirmarPagamentoPix"
              >
                Já Fiz o Pix • Confirmar Pagamento ({{ formatarMoeda(valorLiquidoSelecionado) }})
              </v-btn>
            </v-card>

            <!-- OPÇÃO B: CARTÃO DE CRÉDITO PARCELADO -->
            <v-card v-else variant="outlined" class="pa-5 bg-background">
              <div class="text-subtitle-1 font-weight-bold text-secondary mb-3">
                Cartão de Crédito — Parcelamento
              </div>

              <v-form @submit.prevent="confirmarPagamentoCartao">
                <v-row dense>
                  <v-col cols="12">
                    <v-select
                      v-model="cartao.parcelas"
                      :items="opcoesParcelamento"
                      item-title="label"
                      item-value="parcelas"
                      label="Número de Parcelas *"
                      prepend-inner-icon="mdi-credit-card-multiple-outline"
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-text-field
                      v-model="cartao.numero"
                      label="Número do Cartão *"
                      placeholder="0000 0000 0000 0000"
                      maxlength="19"
                      required
                    />
                  </v-col>

                  <v-col cols="12">
                    <v-text-field
                      v-model="cartao.titular"
                      label="Nome Impresso no Cartão *"
                      placeholder="COMO ESTA NO CARTAO"
                      required
                    />
                  </v-col>

                  <v-col cols="6">
                    <v-text-field
                      v-model="cartao.validade"
                      label="Validade (MM/AA) *"
                      placeholder="12/30"
                      maxlength="5"
                      required
                    />
                  </v-col>

                  <v-col cols="6">
                    <v-text-field
                      v-model="cartao.cvv"
                      label="CVV *"
                      placeholder="123"
                      maxlength="4"
                      required
                    />
                  </v-col>
                </v-row>

                <v-alert type="info" variant="tonal" density="compact" class="my-3 text-caption">
                  Valor repassado ao caixa da paróquia:
                  <strong>{{ formatarMoeda(valorLiquidoSelecionado) }}</strong
                  >.
                  <span v-if="cartao.parcelas > 1">
                    Os acréscimos de parcelamento da operadora são aplicados diretamente na fatura.
                  </span>
                </v-alert>

                <v-btn
                  type="submit"
                  color="primary"
                  size="large"
                  block
                  prepend-icon="mdi-lock-check"
                  :loading="processandoPagamento"
                  :disabled="!valorValido || !cartao.numero || !cartao.titular"
                >
                  Pagar {{ parcelaSelecionadaObj?.resumoBotao }}
                </v-btn>
              </v-form>
            </v-card>
          </div>
        </div>
      </v-card-text>
    </v-card>

    <v-snackbar v-model="snackbar" color="primary" timeout="3000">
      {{ textoSnackbar }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRoute } from "vue-router";
import { publicoApi } from "@/services/api";
import { mascaraCpf, validarCpf, regraCpfObrigatorio } from "@/utils/validadores";

const route = useRoute();
const carregando = ref(true);
const consultandoCpf = ref(false);
const edicaoAtual = ref(null);
const paroquiaEdicao = ref(null);

const cpfDigitado = ref("");
const buscaRealizada = ref(false);
const inscricoesEncontradas = ref([]);
const indiceSelecionado = ref(0);
const ultimoComprovante = ref(null);

const modalidadeValor = ref("TOTAL");
const valorParcialDigitado = ref(0);
const formaPagamento = ref("PIX");
const processandoPagamento = ref(false);

const snackbar = ref(false);
const textoSnackbar = ref("");

const cartao = reactive({
  parcelas: 1,
  numero: "",
  titular: "",
  validade: "",
  cvv: "",
});

const inscricaoAtiva = computed(() => {
  if (!inscricoesEncontradas.value.length) return null;
  return inscricoesEncontradas.value[indiceSelecionado.value] || inscricoesEncontradas.value[0];
});

const valorLiquidoSelecionado = computed(() => {
  if (!inscricaoAtiva.value) return 0;
  const saldo = Number(inscricaoAtiva.value.saldoRestante || 0);
  if (modalidadeValor.value === "TOTAL") {
    return saldo;
  }
  const parcial = Number(valorParcialDigitado.value || 0);
  return Math.min(Math.max(0, parcial), saldo);
});

const valorValido = computed(() => {
  if (!inscricaoAtiva.value) return false;
  const saldo = Number(inscricaoAtiva.value.saldoRestante || 0);
  if (saldo <= 0) return false;
  if (modalidadeValor.value === "TOTAL") return valorLiquidoSelecionado.value > 0;
  return valorLiquidoSelecionado.value >= 5 && valorLiquidoSelecionado.value <= saldo;
});

const codigoPixCopiaECola = computed(() => {
  if (!edicaoAtual.value || !inscricaoAtiva.value) return "";
  const valorFormatado = valorLiquidoSelecionado.value.toFixed(2);
  return `00020126580014BR.GOV.BCB.PIX0136ACAMPAGESTAO-${edicaoAtual.value.id}520400005303986540${valorFormatado.length}${valorFormatado}5802BR5920ACAMPAGESTAO PAROQUIA6009SAO PAULO62070503***6304ABCD`;
});

const opcoesParcelamento = computed(() => {
  const base = valorLiquidoSelecionado.value || 0;
  const maxParcelas = Number(edicaoAtual.value?.maxParcelasCartao || 6);
  const repassarTaxa = edicaoAtual.value?.repassarTaxaCartao !== false;
  const lista = [];

  for (let p = 1; p <= maxParcelas; p++) {
    const fatorJuros = p === 1 || !repassarTaxa ? 1 : 1 + 0.0249 * (p - 1);
    const valorTotalCobrado = Number((base * fatorJuros).toFixed(2));
    const valorParcela = Number((valorTotalCobrado / p).toFixed(2));
    const sufixo =
      p === 1 || !repassarTaxa
        ? "sem juros"
        : `com acréscimo (Total ${formatarMoeda(valorTotalCobrado)})`;

    lista.push({
      parcelas: p,
      valorTotalCobrado,
      valorParcela,
      label: `${p}x de ${formatarMoeda(valorParcela)} — ${sufixo}`,
      resumoBotao: `${p}x de ${formatarMoeda(valorParcela)}`,
    });
  }
  return lista;
});

const parcelaSelecionadaObj = computed(
  () =>
    opcoesParcelamento.value.find((op) => op.parcelas === cartao.parcelas) ||
    opcoesParcelamento.value[0],
);

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function corStatus(status) {
  if (status === "PAGO") return "success";
  if (status === "PARCIAL") return "warning";
  return "error";
}

function labelStatus(status) {
  if (status === "PAGO") return "Quitado";
  if (status === "PARCIAL") return "Pagamento Parcial";
  return "Pendente";
}

function prepararValoresPagamento() {
  if (!inscricaoAtiva.value) return;
  const saldo = Number(inscricaoAtiva.value.saldoRestante || 0);
  modalidadeValor.value = "TOTAL";
  valorParcialDigitado.value = Number((saldo / 2).toFixed(2));
  cartao.parcelas = 1;
}

function aoTrocarModalidadeValor(novoModo) {
  if (novoModo === "PARCIAL" && inscricaoAtiva.value) {
    const saldo = Number(inscricaoAtiva.value.saldoRestante || 0);
    if (!valorParcialDigitado.value || valorParcialDigitado.value >= saldo) {
      valorParcialDigitado.value = Number((saldo / 2).toFixed(2));
    }
  }
}

async function consultarCpf() {
  cpfDigitado.value = mascaraCpf(cpfDigitado.value);
  if (!edicaoAtual.value || !validarCpf(cpfDigitado.value)) return;

  consultandoCpf.value = true;
  buscaRealizada.value = true;
  ultimoComprovante.value = null;
  try {
    inscricoesEncontradas.value = await publicoApi.consultarPagamentosPorCpf(
      edicaoAtual.value.id,
      cpfDigitado.value,
    );
    indiceSelecionado.value = 0;
    prepararValoresPagamento();
  } finally {
    consultandoCpf.value = false;
  }
}

async function copiarCodigoPix() {
  if (!codigoPixCopiaECola.value) return;
  await navigator.clipboard.writeText(codigoPixCopiaECola.value);
  textoSnackbar.value = "Código Pix Copia e Cola copiado!";
  snackbar.value = true;
}

async function confirmarPagamentoPix() {
  await finalizarTransacao("PIX", 1, valorLiquidoSelecionado.value);
}

async function confirmarPagamentoCartao() {
  const cobrado = parcelaSelecionadaObj.value?.valorTotalCobrado || valorLiquidoSelecionado.value;
  await finalizarTransacao("CARTAO_CREDITO", cartao.parcelas, cobrado);
}

async function finalizarTransacao(formaEnum, parcelas, valorCobrado) {
  if (!edicaoAtual.value || !inscricaoAtiva.value || !valorValido.value) return;
  processandoPagamento.value = true;

  try {
    const comprovante = await publicoApi.criarPagamento(edicaoAtual.value.id, {
      tipoInscricao: inscricaoAtiva.value.tipoInscricao,
      registroId: inscricaoAtiva.value.registroId,
      valorLiquidoPago: valorLiquidoSelecionado.value,
      valorCobradoTotal: valorCobrado,
      formaPagamento: formaEnum,
      parcelas,
      simularConfirmacaoImediata: true,
    });

    inscricoesEncontradas.value = await publicoApi.consultarPagamentosPorCpf(
      edicaoAtual.value.id,
      cpfDigitado.value,
    );
    ultimoComprovante.value = {
      ...comprovante,
      formaPagamento: formaEnum === "PIX" ? "Pix Instantâneo" : "Cartão de Crédito",
    };
    prepararValoresPagamento();
  } finally {
    processandoPagamento.value = false;
  }
}

onMounted(async () => {
  try {
    const dados = await publicoApi.obterEdicao(route.params.edicaoId);
    edicaoAtual.value = dados;
    paroquiaEdicao.value = {
      id: dados.paroquiaId,
      nome: dados.paroquiaNome,
      cidade: dados.paroquiaCidade,
    };

    if (route.query.cpf) {
      cpfDigitado.value = mascaraCpf(String(route.query.cpf));
      await consultarCpf();
    }
  } catch {
    edicaoAtual.value = null;
  } finally {
    carregando.value = false;
  }
});
</script>
