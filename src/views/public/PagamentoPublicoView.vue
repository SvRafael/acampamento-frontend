<template>
  <v-container class="py-6" style="max-width: 780px;">
    <v-card class="overflow-hidden" elevation="4">
      <!-- Cabeçalho Azul Marinho -->
      <div class="bg-secondary pa-6 text-white">
        <div class="d-flex flex-wrap justify-space-between align-center ga-2">
          <div>
            <div class="text-overline text-blue-lighten-3" style="line-height: 1.2;">
              PORTAL DE PAGAMENTO ONLINE • {{ paroquiaEdicao?.nome }}
            </div>
            <h1 class="text-h5 font-weight-bold mt-1">
              {{ edicaoAtual?.nome || 'Edição não encontrada' }}
            </h1>
            <p v-if="edicaoAtual" class="text-body-2 text-blue-lighten-4 mt-1">
              Frente: <strong>{{ edicaoAtual.modalidade }}</strong> •
              Local: {{ edicaoAtual.localEvento }}
            </p>
          </div>

          <v-chip color="primary" variant="flat" prepend-icon="mdi-shield-check" class="font-weight-bold">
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
          Os pagamentos online para o <strong>{{ edicaoAtual.nome }}</strong> já foram encerrados pela direção.
        </p>
      </v-card-text>

      <!-- Fluxo Principal de Consulta e Pagamento -->
      <v-card-text v-else class="pa-5 pa-sm-7">
        <!-- ETAPA 1: BUSCA POR CPF (PROTEGIDA PELA LGPD) -->
        <v-card variant="outlined" class="pa-4 mb-5 bg-background">
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-1">
            1. Localize sua Inscrição pelo CPF
          </div>
          <p class="text-caption text-medium-emphasis mb-3">
            Por segurança e conformidade com a LGPD, a consulta é realizada exclusivamente pelo seu CPF.
          </p>

          <v-row align="center" dense>
            <v-col cols="12" sm="8">
              <v-text-field
                :model-value="cpfDigitado"
                label="Digite seu CPF (000.000.000-00)"
                prepend-inner-icon="mdi-card-account-details-outline"
                maxlength="14"
                hide-details
                @update:model-value="aoDigitarCpf"
                @keyup.enter="consultarCpf"
              />
            </v-col>
            <v-col cols="12" sm="4">
              <v-btn
                color="primary"
                block
                size="large"
                prepend-icon="mdi-magnify"
                :disabled="cpfDigitado.replace(/\D/g, '').length < 11"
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
            Nenhuma inscrição encontrada para este CPF no <strong>{{ edicaoAtual.nome }}</strong>.
            Confira os números digitados ou entre em contato com a Secretaria do acampamento.
          </v-alert>
        </v-card>

        <!-- Se houver mais de um vínculo no mesmo CPF (ex: Servo + Campista) -->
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
          <v-card variant="outlined" class="pa-4 mb-5" style="border-color: #1E3A8A;">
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
                <div class="text-caption text-medium-emphasis">Valor da Taxa</div>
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
              Valor pago: <strong>{{ formatarMoeda(ultimoComprovante.valorLiquidoPago) }}</strong>
              ({{ ultimoComprovante.formaPagamento }}
              <span v-if="ultimoComprovante.parcelas > 1">
                em {{ ultimoComprovante.parcelas }}x
              </span>) • Novo saldo em aberto:
              <strong>{{ formatarMoeda(ultimoComprovante.saldoRestante) }}</strong>.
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
            <h3 class="text-h6 font-weight-bold text-success">
              Taxa 100% Quitada!
            </h3>
            <p class="text-body-2 mt-1">
              Não há nenhum valor pendente para esta inscrição. Bom acampamento!
            </p>
          </v-card>

          <!-- ETAPA 2 & 3: ESCOLHA DO VALOR (INTEGRAL / PARCIAL) E FORMA DE PAGAMENTO -->
          <div v-else>
            <!-- Etapa 2: Quanto pagar agora -->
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

            <v-card v-if="modalidadeValor === 'PARCIAL'" variant="outlined" class="pa-4 mb-4 bg-background">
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
                      @click="valorParcialDigitado = Number((inscricaoAtiva.saldoRestante / 2).toFixed(2))"
                    >
                      50% ({{ formatarMoeda(inscricaoAtiva.saldoRestante / 2) }})
                    </v-btn>
                  </div>
                  <div class="text-caption text-medium-emphasis">
                    Após este pagamento, restará em aberto:
                    <strong class="text-secondary">
                      {{ formatarMoeda(Math.max(0, inscricaoAtiva.saldoRestante - valorLiquidoSelecionado)) }}
                    </strong>
                  </div>
                </v-col>
              </v-row>
            </v-card>

            <!-- Etapa 3: Forma de Pagamento -->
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
            <v-card v-if="formaPagamento === 'PIX'" variant="outlined" class="pa-5 text-center bg-background">
              <div class="text-subtitle-1 font-weight-bold text-secondary">
                Pagamento via Pix — {{ formatarMoeda(valorLiquidoSelecionado) }}
              </div>
              <p class="text-caption text-medium-emphasis mb-4">
                Escaneie o QR Code no aplicativo do seu banco ou copie o código Pix abaixo. A confirmação é automática.
              </p>

              <!-- QR Code Visual -->
              <div class="d-inline-block pa-3 bg-white rounded border mb-3">
                <svg width="160" height="160" viewBox="0 0 160 160" aria-label="QR Code Pix">
                  <rect width="160" height="160" fill="#FFFFFF" />
                  <rect x="12" y="12" width="42" height="42" fill="none" stroke="#0F172A" stroke-width="6" />
                  <rect x="22" y="22" width="22" height="22" fill="#0F172A" />
                  <rect x="106" y="12" width="42" height="42" fill="none" stroke="#0F172A" stroke-width="6" />
                  <rect x="116" y="22" width="22" height="22" fill="#0F172A" />
                  <rect x="12" y="106" width="42" height="42" fill="none" stroke="#0F172A" stroke-width="6" />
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

              <div class="mb-4" style="max-width: 480px; margin: 0 auto;">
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
                  Valor repassado ao caixa da paróquia: <strong>{{ formatarMoeda(valorLiquidoSelecionado) }}</strong>.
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
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAcampamentoStore } from '@/stores/acampamentoStore'

const route = useRoute()
const acampaStore = useAcampamentoStore()

const edicaoAtual = computed(() =>
  acampaStore.edicoes.find((e) => e.id === route.params.edicaoId) || null
)

const paroquiaEdicao = computed(() =>
  acampaStore.paroquias.find((p) => p.id === edicaoAtual.value?.paroquiaId) || null
)

const cpfDigitado = ref('')
const buscaRealizada = ref(false)
const inscricoesEncontradas = ref([])
const indiceSelecionado = ref(0)

const inscricaoAtiva = computed(
  () => inscricoesEncontradas.value[indiceSelecionado.value] || null
)

const modalidadeValor = ref('TOTAL')
const valorParcialDigitado = ref(0)
const formaPagamento = ref('PIX')
const processandoPagamento = ref(false)
const ultimoComprovante = ref(null)

const cartao = ref({
  parcelas: 1,
  numero: '',
  titular: '',
  validade: '',
  cvv: '',
})

const snackbar = ref(false)
const textoSnackbar = ref('')

function formatarCpfInput(valor) {
  const digitos = (valor || '').replace(/\D/g, '').slice(0, 11)
  if (digitos.length <= 3) return digitos
  if (digitos.length <= 6) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`
  if (digitos.length <= 9) return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`
  return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`
}

function aoDigitarCpf(novoValor) {
  cpfDigitado.value = formatarCpfInput(novoValor)
}

function consultarCpf() {
  if (!edicaoAtual.value) return
  buscaRealizada.value = true
  ultimoComprovante.value = null
  inscricoesEncontradas.value = acampaStore.consultarInscricaoParaPagamento(
    edicaoAtual.value.id,
    cpfDigitado.value
  )
  indiceSelecionado.value = 0
  prepararValoresPagamento()
}

function prepararValoresPagamento() {
  if (!inscricaoAtiva.value) return
  modalidadeValor.value = 'TOTAL'
  valorParcialDigitado.value = Number((inscricaoAtiva.value.saldoRestante / 2).toFixed(2))
  cartao.value.parcelas = 1
}

function aoTrocarModalidadeValor(modo) {
  if (modo === 'PARCIAL' && inscricaoAtiva.value) {
    valorParcialDigitado.value = Number((inscricaoAtiva.value.saldoRestante / 2).toFixed(2))
  }
}

const valorLiquidoSelecionado = computed(() => {
  if (!inscricaoAtiva.value) return 0
  if (modalidadeValor.value === 'TOTAL') {
    return inscricaoAtiva.value.saldoRestante
  }
  const parcial = Number(valorParcialDigitado.value || 0)
  return Math.min(inscricaoAtiva.value.saldoRestante, Math.max(0, parcial))
})

const valorValido = computed(() => {
  if (!inscricaoAtiva.value) return false
  return (
    valorLiquidoSelecionado.value >= 5 &&
    valorLiquidoSelecionado.value <= inscricaoAtiva.value.saldoRestante
  )
})

// Taxa de parcelamento repassada ao pagador (1x sem juros; 2x a 6x com acréscimo de 2.49% a.m.)
const opcoesParcelamento = computed(() => {
  const base = valorLiquidoSelecionado.value
  return [1, 2, 3, 4, 5, 6].map((n) => {
    const fator = n === 1 ? 1 : 1 + 0.0249 * n
    const totalComTaxa = Number((base * fator).toFixed(2))
    const valorParcela = Number((totalComTaxa / n).toFixed(2))
    return {
      parcelas: n,
      totalComTaxa,
      valorParcela,
      label:
        n === 1
          ? `1x de ${formatarMoeda(valorParcela)} (À vista sem juros)`
          : `${n}x de ${formatarMoeda(valorParcela)} (Total: ${formatarMoeda(totalComTaxa)})`,
      resumoBotao:
        n === 1
          ? formatarMoeda(valorParcela)
          : `${n}x de ${formatarMoeda(valorParcela)}`,
    }
  })
})

const parcelaSelecionadaObj = computed(
  () => opcoesParcelamento.value.find((o) => o.parcelas === cartao.value.parcelas) || opcoesParcelamento.value[0]
)

const codigoPixCopiaECola = computed(() => {
  const valorCentavos = Math.round(valorLiquidoSelecionado.value * 100)
  return `00020126580014BR.GOV.BCB.PIX0136acampamento-${edicaoAtual.value?.id || 'edicao'}5204000053039865406${valorCentavos}5802BR5925PAROQUIA ACAMPAMENTO SAAS6009POMPEIA62070503***6304A1B2`
})

function copiarCodigoPix() {
  navigator.clipboard.writeText(codigoPixCopiaECola.value)
  textoSnackbar.value = 'Código Pix Copia e Cola copiado!'
  snackbar.value = true
}

function finalizarTransacao(forma, parcelas, valorCobrado) {
  if (!edicaoAtual.value || !inscricaoAtiva.value || !valorValido.value) return
  processandoPagamento.value = true

  setTimeout(() => {
    const comprovante = acampaStore.registrarPagamentoOnline({
      edicaoId: edicaoAtual.value.id,
      tipoInscricao: inscricaoAtiva.value.tipoInscricao,
      registroId: inscricaoAtiva.value.registroId,
      valorLiquidoPago: valorLiquidoSelecionado.value,
      valorCobradoTotal: valorCobrado,
      formaPagamento: forma,
      parcelas,
    })

    // Recarrega os saldos atualizados na tela
    inscricoesEncontradas.value = acampaStore.consultarInscricaoParaPagamento(
      edicaoAtual.value.id,
      cpfDigitado.value
    )
    ultimoComprovante.value = comprovante
    prepararValoresPagamento()
    processandoPagamento.value = false
  }, 500)
}

function confirmarPagamentoPix() {
  finalizarTransacao('Pix Instantâneo', 1, valorLiquidoSelecionado.value)
}

function confirmarPagamentoCartao() {
  const opc = parcelaSelecionadaObj.value
  finalizarTransacao('Cartão de Crédito', opc.parcelas, opc.totalComTaxa)
}

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function corStatus(status) {
  if (status === 'PAGO') return 'success'
  if (status === 'PARCIAL') return 'warning'
  return 'error'
}

function labelStatus(status) {
  if (status === 'PAGO') return 'Pagamento Completo'
  if (status === 'PARCIAL') return 'Pagamento Parcial'
  return 'Pendente'
}

onMounted(() => {
  if (route.query.cpf) {
    cpfDigitado.value = formatarCpfInput(String(route.query.cpf))
    consultarCpf()
  }
})
</script>