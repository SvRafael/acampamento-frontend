<template>
  <div>
    <!-- Cabeçalho -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Divisão das Equipes — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Modalidade: <strong>{{ modalidadeEdicaoAtual }}</strong> • Taxa Equipe:
          <strong>R$ {{ Number(acampaStore.edicaoAtiva?.taxaEquipe || 0).toFixed(2) }}</strong>
        </p>
      </v-col>

      <v-col
        v-if="!acampaStore.edicaoAtivaEncerrada"
        cols="12"
        md="5"
        class="d-flex justify-md-end ga-2"
      >
        <v-btn color="primary" prepend-icon="mdi-account-plus" @click="abrirModalAlocar()">
          Alocar Servo
        </v-btn>
      </v-col>
    </v-row>

    <!-- Aviso de Servos na Equipe de Trabalho aguardando divisão -->
    <v-alert
      v-if="!acampaStore.edicaoAtivaEncerrada && servosSemEquipeNaEdicao.length > 0"
      type="info"
      variant="tonal"
      class="mb-4"
      icon="mdi-account-clock"
    >
      <div class="d-flex flex-wrap justify-space-between align-center ga-2">
        <span>
          Existem <strong>{{ servosSemEquipeNaEdicao.length }} servo(s)</strong> inscritos na
          <strong>Equipe de Trabalho</strong> desta edição aguardando alocação em uma equipe.
        </span>
        <v-btn size="small" color="primary" variant="flat" @click="abrirModalAlocar('EDICAO')">
          Alocar Agora
        </v-btn>
      </div>
    </v-alert>

    <!-- Barra de Filtros -->
    <v-card class="pa-4 mb-5">
      <v-row align="center">
        <v-col cols="12" md="5">
          <v-text-field
            v-model="busca"
            label="Buscar por nome, talento (violão, canto, elétrica) ou histórico..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>

        <v-col cols="12" sm="6" md="4">
          <v-select
            v-model="filtroEquipe"
            :items="opcoesFiltroEquipe"
            item-title="nome"
            item-value="codigo"
            label="Filtrar Equipe"
            hide-details
          />
        </v-col>

        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filtroAlerta"
            :items="opcoesFiltroAlerta"
            item-title="label"
            item-value="value"
            label="Filtrar Alertas"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Grid das Equipes -->
    <v-row>
      <v-col v-for="equipe in equipesVisiveis" :key="equipe.codigo" cols="12" md="6" xl="4">
        <v-card class="h-100 d-flex flex-column">
          <!-- Cabeçalho Azul Marinho da Equipe -->
          <div class="bg-secondary pa-3 d-flex align-center justify-space-between">
            <div class="d-flex align-center text-white">
              <v-icon :icon="equipe.icone" class="mr-2" color="blue-lighten-3" />
              <span class="font-weight-bold text-subtitle-1">{{ equipe.nome }}</span>
            </div>

            <v-chip size="small" color="primary" variant="flat" class="font-weight-bold">
              {{ resumoEquipe(equipe.codigo).total }}
              {{ resumoEquipe(equipe.codigo).total === 1 ? "servo" : "servos" }}
            </v-chip>
          </div>

          <!-- Resumo de Composição da Equipe -->
          <div class="px-3 py-2 bg-background border-b d-flex flex-wrap ga-1">
            <v-chip size="x-small" color="info" variant="tonal" prepend-icon="mdi-new-box">
              {{ resumoEquipe(equipe.codigo).primeiroServir }} 1º servir
            </v-chip>
            <v-chip size="x-small" color="secondary" variant="tonal" prepend-icon="mdi-account-tie">
              {{ resumoEquipe(equipe.codigo).adultos }}
              {{ resumoEquipe(equipe.codigo).adultos === 1 ? "adulto" : "adultos" }}
            </v-chip>
            <v-chip size="x-small" color="primary" variant="tonal" prepend-icon="mdi-gender-male">
              {{ resumoEquipe(equipe.codigo).homens }}
              {{ resumoEquipe(equipe.codigo).homens === 1 ? "homem" : "homens" }}
            </v-chip>
            <v-chip size="x-small" color="primary" variant="tonal" prepend-icon="mdi-gender-female">
              {{ resumoEquipe(equipe.codigo).mulheres }}
              {{ resumoEquipe(equipe.codigo).mulheres === 1 ? "mulher" : "mulheres" }}
            </v-chip>
          </div>

          <!-- Lista de Membros Alocados (Coordenador sempre primeiro) -->
          <v-card-text class="pa-3 flex-grow-1">
            <div
              v-if="membrosPorEquipe(equipe.codigo).length === 0"
              class="text-center text-caption text-medium-emphasis py-6"
            >
              Nenhum servo alocado nesta equipe.
            </div>

            <div v-else class="d-flex flex-column ga-2">
              <v-card
                v-for="membro in membrosPorEquipe(equipe.codigo)"
                :key="membro.id"
                variant="outlined"
                class="pa-3"
                :style="estiloCardMembro(membro)"
                @click="abrirFichaServo(membro)"
              >
                <div class="d-flex justify-space-between align-start">
                  <div>
                    <div class="font-weight-bold text-body-2 text-secondary">
                      {{ membro.pessoa.nomeCompleto }}
                    </div>
                    <div class="text-caption text-medium-emphasis">
                      {{ membro.pessoa.whatsapp }} • Fez:
                      <strong>{{ formatarCaminhadaPessoa(membro.pessoa) }}</strong>
                      <span v-if="membro.pessoa.dataNascimento">
                        - {{ calcularIdade(membro.pessoa.dataNascimento) }} anos
                      </span>
                    </div>
                  </div>

                  <div class="d-flex align-center ga-1">
                    <v-chip
                      v-if="membro.funcao === 'COORDENADOR'"
                      size="x-small"
                      color="primary"
                      variant="flat"
                      class="font-weight-bold"
                    >
                      COORDENADOR
                    </v-chip>

                    <v-btn
                      icon="mdi-account-details"
                      size="x-small"
                      variant="text"
                      color="secondary"
                      title="Abrir ficha e remanejar equipe"
                      @click.stop="abrirFichaServo(membro)"
                    />
                  </div>
                </div>

                <!-- Badges Automáticos -->
                <div class="d-flex flex-wrap ga-1 mt-2">
                  <v-chip
                    v-if="!membro.pessoa.historicoEquipes?.length"
                    size="x-small"
                    color="info"
                    variant="outlined"
                  >
                    1º Servir
                  </v-chip>

                  <v-chip
                    v-if="!membro.elegibilidade.apto"
                    size="x-small"
                    color="error"
                    variant="flat"
                    prepend-icon="mdi-shield-alert"
                  >
                    Bloqueado ({{ formatarCaminhadaPessoa(membro.pessoa) }})
                  </v-chip>

                  <v-chip
                    v-if="membro.temFilhoCampista"
                    size="x-small"
                    color="error"
                    variant="tonal"
                    prepend-icon="mdi-human-male-female-child"
                  >
                    Filho(a) Campista
                  </v-chip>

                  <v-chip
                    v-if="membro.servindoOutroAcampamento"
                    size="x-small"
                    color="warning"
                    variant="tonal"
                    prepend-icon="mdi-tent"
                  >
                    Serve no {{ membro.qualOutroAcampamento || "Outro Acamp." }}
                  </v-chip>

                  <v-chip
                    v-if="membro.indisponibilidadeDatas?.length > 0"
                    size="x-small"
                    color="warning"
                    variant="tonal"
                    prepend-icon="mdi-calendar-remove"
                  >
                    Indisp. {{ membro.indisponibilidadeDatas.length }} data(s)
                  </v-chip>

                  <v-chip
                    size="x-small"
                    :color="corPagamento(membro.statusPagamento)"
                    variant="tonal"
                  >
                    {{ labelStatusPagamento(membro) }}
                  </v-chip>

                  <v-chip
                    v-if="membro.pessoa.talentos"
                    size="x-small"
                    color="info"
                    variant="tonal"
                    prepend-icon="mdi-star"
                  >
                    {{ membro.pessoa.talentos }}
                  </v-chip>

                  <v-chip
                    v-for="hist in membro.pessoa.historicoEquipes || []"
                    :key="hist"
                    size="x-small"
                    color="secondary"
                    variant="outlined"
                  >
                    {{ hist }}
                  </v-chip>
                </div>
              </v-card>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Modal 1: Alocar Servo (Da Equipe da Edição OU do Banco Geral) -->
    <v-dialog v-model="dialogAlocar" max-width="620">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          Alocar Servo em Equipe
        </v-card-title>
        <v-card-subtitle>
          Escolha entre os inscritos na Equipe de Trabalho desta edição ou adicione alguém do Banco
          Geral que ainda não esteja nesta edição.
        </v-card-subtitle>

        <v-card-text class="mt-3">
          <v-btn-toggle
            v-model="origemAlocacao"
            color="primary"
            mandatory
            divided
            class="w-100 mb-4 border"
            @update:model-value="novaAlocacao.pessoaId = null"
          >
            <v-btn value="EDICAO" class="flex-grow-1" prepend-icon="mdi-account-check">
              Equipe da Edição ({{ servosSemEquipeNaEdicao.length }})
            </v-btn>
            <v-btn value="BANCO_GERAL" class="flex-grow-1" prepend-icon="mdi-database-account">
              Banco Geral ({{ totalDisponiveisBancoGeral }})
            </v-btn>
          </v-btn-toggle>

          <v-alert
            v-if="origemAlocacao === 'EDICAO' && servosSemEquipeNaEdicao.length === 0"
            type="info"
            variant="tonal"
            density="compact"
            class="mb-3"
          >
            Todos os servos inscritos na Equipe de Trabalho desta edição já estão alocados. Use a
            aba <strong>Banco Geral</strong> para adicionar novos servos.
          </v-alert>

          <v-alert
            v-else-if="origemAlocacao === 'BANCO_GERAL' && totalDisponiveisBancoGeral === 0"
            type="info"
            variant="tonal"
            density="compact"
            class="mb-3"
          >
            Todas as pessoas cadastradas no Banco Geral já estão inscritas ou alocadas nesta edição.
          </v-alert>

          <v-autocomplete
            v-model="novaAlocacao.pessoaId"
            :items="listaPessoasParaAlocar"
            :item-title="(p) => `${p.nomeCompleto} (${p.cpf}) — Fez: ${formatarCaminhadaPessoa(p)}`"
            item-value="id"
            :label="
              origemAlocacao === 'EDICAO'
                ? 'Selecionar Servo da Equipe da Edição *'
                : 'Pesquisar Servo no Banco Geral *'
            "
            prepend-inner-icon="mdi-account-search"
            class="mb-2"
          />

          <div v-if="pessoaSelecionadaPreview" class="mb-3">
            <v-alert
              :type="elegibilidadePreview.apto ? 'success' : 'error'"
              variant="tonal"
              density="compact"
              class="mb-2"
            >
              <strong>{{
                elegibilidadePreview.apto ? "Elegível:" : "Atenção — Bloqueio de Nível:"
              }}</strong>
              {{ elegibilidadePreview.motivo }}
            </v-alert>

            <v-card variant="outlined" class="pa-3 bg-background text-caption">
              <div>
                <strong>Talentos:</strong>
                {{ pessoaSelecionadaPreview.talentos || "Não informado" }}
              </div>
              <div>
                <strong>Histórico:</strong>
                {{ (pessoaSelecionadaPreview.historicoEquipes || []).join(", ") || "1º Servir" }}
              </div>
              <div>
                <strong>Alergias:</strong> {{ pessoaSelecionadaPreview.alergias || "Nenhuma" }}
              </div>
            </v-card>
          </div>

          <v-row>
            <v-col cols="12" sm="7">
              <v-select
                v-model="novaAlocacao.equipeAlocada"
                :items="equipesCatalogo"
                item-title="nome"
                item-value="codigo"
                label="Equipe de Destino *"
              />
            </v-col>
            <v-col cols="12" sm="5">
              <v-select
                v-model="novaAlocacao.funcao"
                :items="[
                  { title: 'Servo', value: 'SERVO' },
                  { title: 'Coordenador', value: 'COORDENADOR' },
                ]"
                label="Função na Equipe"
              />
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" :disabled="salvandoAcao" @click="dialogAlocar = false">
            Cancelar
          </v-btn>
          <v-btn
            color="primary"
            :loading="salvandoAcao"
            :disabled="!novaAlocacao.pessoaId || !novaAlocacao.equipeAlocada"
            @click="confirmarAlocacao"
          >
            Confirmar Alocação
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Modal 2: Ficha Completa do Servo + Remanejamento de Equipe -->
    <ModalFichaServoEdicao
      v-model="dialogFichaServo"
      :membro="membroSelecionado"
      :edicao="acampaStore.edicaoAtiva"
      :taxa-integral="taxaIntegralMembroSelecionado"
      :somente-leitura="acampaStore.edicaoAtivaEncerrada"
      @salvar="salvarEdicaoFicha"
      @cortar="cortarServoSelecionado"
      @copiar-link="copiarLinkAtualizacao"
    />

    <v-snackbar v-model="snackbar" :color="corSnackbar" timeout="3500">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import { EQUIPES_14, validarElegibilidade } from "@/domain/regrasAcampamento";
import ModalFichaServoEdicao from "@/components/ModalFichaServoEdicao.vue";

const acampaStore = useAcampamentoStore();

const busca = ref("");
const filtroEquipe = ref("TODAS");
const filtroAlerta = ref("TODOS");
const salvandoAcao = ref(false);

const snackbar = ref(false);
const textoSnackbar = ref("");
const corSnackbar = ref("primary");

function exibirSnackbar(mensagem, cor = "primary") {
  textoSnackbar.value = mensagem;
  corSnackbar.value = cor;
  snackbar.value = true;
}

const equipesCatalogo = computed(() =>
  acampaStore.equipes?.length ? acampaStore.equipes : EQUIPES_14,
);

const modalidadeEdicaoAtual = computed(
  () =>
    acampaStore.edicaoAtiva?.modalidadeCodigo ||
    acampaStore.edicaoAtiva?.modalidade ||
    acampaStore.modalidadeLogada ||
    "FAC",
);

const opcoesFiltroEquipe = computed(() => [
  { codigo: "TODAS", nome: `Todas as ${equipesCatalogo.value.length} Equipes` },
  ...equipesCatalogo.value.map((e) => ({ codigo: e.codigo, nome: e.nome })),
]);

const opcoesFiltroAlerta = [
  { label: "Todos os Servos", value: "TODOS" },
  { label: "Bloqueados por Elegibilidade", value: "INELEGIVEL" },
  { label: "Com Filho(a) Campista", value: "FILHO_CAMPISTA" },
  { label: "Taxa Pendente / Parcial", value: "PAGAMENTO_PENDENTE" },
];

const servosSemEquipeNaEdicao = computed(() =>
  acampaStore.equipeEnriquecidaEdicaoAtiva.filter((m) => !m.equipeAlocada),
);

const idsServosNaEdicao = computed(() => {
  return new Set(
    (acampaStore.equipeEnriquecidaEdicaoAtiva || [])
      .map((m) => m.pessoa?.id || m.pessoaId)
      .filter(Boolean),
  );
});

const equipesVisiveis = computed(() => {
  if (filtroEquipe.value && filtroEquipe.value !== "TODAS") {
    return equipesCatalogo.value.filter((e) => e.codigo === filtroEquipe.value);
  }
  return equipesCatalogo.value;
});

function formatarCaminhadaPessoa(pessoa) {
  if (!pessoa) return "Nenhuma";
  if (Array.isArray(pessoa.modalidadesConcluidas) && pessoa.modalidadesConcluidas.length > 0) {
    return pessoa.modalidadesConcluidas.join(", ");
  }
  return pessoa.modalidadeNivelMaximo || "Nenhuma";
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

function resumoEquipe(codigoEquipe) {
  const todosDaEquipe = acampaStore.equipeEnriquecidaEdicaoAtiva.filter(
    (m) => m.equipeAlocada === codigoEquipe,
  );

  return {
    total: todosDaEquipe.length,
    primeiroServir: todosDaEquipe.filter((m) => !m.pessoa.historicoEquipes?.length).length,
    adultos: todosDaEquipe.filter((m) => calcularIdade(m.pessoa.dataNascimento) >= 18).length,
    homens: todosDaEquipe.filter((m) => (m.pessoa.sexo || "").toUpperCase().startsWith("M")).length,
    mulheres: todosDaEquipe.filter((m) => (m.pessoa.sexo || "").toUpperCase().startsWith("F"))
      .length,
  };
}

function membrosPorEquipe(codigoEquipe) {
  const termo = (busca.value || "").toLowerCase().trim();

  return acampaStore.equipeEnriquecidaEdicaoAtiva
    .filter((m) => {
      if (m.equipeAlocada !== codigoEquipe) return false;

      if (termo) {
        const textoBusca = [
          m.pessoa.nomeCompleto,
          m.pessoa.talentos,
          ...(m.pessoa.historicoEquipes || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!textoBusca.includes(termo)) return false;
      }

      if (filtroAlerta.value === "INELEGIVEL" && m.elegibilidade.apto) return false;
      if (filtroAlerta.value === "FILHO_CAMPISTA" && !m.temFilhoCampista) return false;
      if (filtroAlerta.value === "PAGAMENTO_PENDENTE" && m.statusPagamento === "PAGO") return false;

      return true;
    })
    .sort((a, b) => {
      if (a.funcao === "COORDENADOR" && b.funcao !== "COORDENADOR") return -1;
      if (a.funcao !== "COORDENADOR" && b.funcao === "COORDENADOR") return 1;
      return (a.pessoa.nomeCompleto || "").localeCompare(b.pessoa.nomeCompleto || "");
    });
}

function estiloCardMembro(membro) {
  if (!membro.elegibilidade.apto) {
    return "cursor: pointer; border-color: #DC2626 !important; background-color: #FEF2F2;";
  }
  if (membro.funcao === "COORDENADOR") {
    return "cursor: pointer; border-left: 4px solid #1E3A8A !important; border-color: #93C5FD; background-color: #F8FAFC;";
  }
  return "cursor: pointer; border-color: #CBD5E1;";
}

function corPagamento(status) {
  if (status === "PAGO") return "success";
  if (status === "PARCIAL") return "warning";
  return "error";
}

function labelStatusPagamento(membro) {
  if (membro.statusPagamento === "PAGO") return "Pagamento Completo";
  if (membro.statusPagamento === "PARCIAL") {
    const restante = Number(membro.valorRestante || 0);
    return restante > 0 ? `Parcial (Falta R$ ${restante.toFixed(2).replace(".", ",")})` : "Parcial";
  }
  return "Pendente";
}

// Modal 1: Alocar Servo
const dialogAlocar = ref(false);
const origemAlocacao = ref("EDICAO");
const novaAlocacao = ref({
  pessoaId: null,
  equipeAlocada: "ANJOS",
  funcao: "SERVO",
});

const pessoasDisponiveisBancoGeral = computed(() =>
  (acampaStore.pessoasParoquiaAtiva || []).filter((p) => !idsServosNaEdicao.value.has(p.id)),
);

const totalDisponiveisBancoGeral = computed(() => pessoasDisponiveisBancoGeral.value.length);

const listaPessoasParaAlocar = computed(() => {
  if (origemAlocacao.value === "EDICAO") {
    return servosSemEquipeNaEdicao.value.map((m) => m.pessoa);
  }
  return pessoasDisponiveisBancoGeral.value;
});

const pessoaSelecionadaPreview = computed(
  () => acampaStore.pessoasParoquiaAtiva.find((p) => p.id === novaAlocacao.value.pessoaId) || null,
);

const elegibilidadePreview = computed(() => {
  const p = pessoaSelecionadaPreview.value;
  if (!p) return { apto: true, motivo: "" };

  const nivelOuLista =
    Array.isArray(p.modalidadesConcluidas) && p.modalidadesConcluidas.length > 0
      ? p.modalidadesConcluidas
      : p.modalidadeNivelMaximo;

  return validarElegibilidade(
    nivelOuLista,
    modalidadeEdicaoAtual.value,
    acampaStore.modalidadesParoquiaAtiva,
  );
});

function abrirModalAlocar(origemInicial = null) {
  origemAlocacao.value =
    origemInicial || (servosSemEquipeNaEdicao.value.length > 0 ? "EDICAO" : "BANCO_GERAL");
  novaAlocacao.value = {
    pessoaId: null,
    equipeAlocada: equipesCatalogo.value[0]?.codigo || "ANJOS",
    funcao: "SERVO",
  };
  dialogAlocar.value = true;
}

async function confirmarAlocacao() {
  if (!novaAlocacao.value.pessoaId || !novaAlocacao.value.equipeAlocada) return;
  salvandoAcao.value = true;
  try {
    await acampaStore.alocarServoNaEdicao({
      edicaoId: acampaStore.edicaoAtiva?.id,
      ...novaAlocacao.value,
    });
    dialogAlocar.value = false;
    exibirSnackbar("Servo alocado na equipe com sucesso!", "primary");
  } catch (err) {
    exibirSnackbar(err.message || "Não foi possível alocar o servo.", "error");
  } finally {
    salvandoAcao.value = false;
  }
}

// Modal 2: Ficha Completa & Remanejamento
const dialogFichaServo = ref(false);
const membroSelecionado = ref(null);

const taxaIntegralMembroSelecionado = computed(() => {
  const m = membroSelecionado.value;
  const ed = acampaStore.edicaoAtiva;
  if (!ed) return 0;

  const taxaBase = Number(ed.taxaEquipe || 0);
  if (!m) return taxaBase;

  if (m.valorTotalDevido !== undefined && m.valorTotalDevido !== null) {
    return Number(m.valorTotalDevido);
  }

  const temTema = m.tamanhoCamisetaTema && m.tamanhoCamisetaTema !== "NAO_COMPRAR";
  const temServir = m.tamanhoCamisetaServir && m.tamanhoCamisetaServir !== "NAO_COMPRAR";
  return (
    taxaBase +
    (temTema ? Number(ed.valorCamisetaTema || 0) : 0) +
    (temServir ? Number(ed.valorCamisetaServir || 0) : 0)
  );
});

function abrirFichaServo(membro) {
  membroSelecionado.value = membro;
  dialogFichaServo.value = true;
}

async function salvarEdicaoFicha({ inscricaoId, campos }) {
  salvandoAcao.value = true;
  try {
    const payload = {
      ...campos,
      limparEquipe: !campos.equipeAlocada,
    };
    await acampaStore.atualizarAlocacaoServo(inscricaoId, payload);
    dialogFichaServo.value = false;
    exibirSnackbar("Ficha do servo atualizada com sucesso!", "primary");
  } catch (err) {
    exibirSnackbar(err.message || "Não foi possível salvar a ficha do servo.", "error");
  } finally {
    salvandoAcao.value = false;
  }
}

async function cortarServoSelecionado(membro) {
  if (!membro) return;
  const nome = membro.pessoa.nomeCompleto;
  salvandoAcao.value = true;
  try {
    await acampaStore.cortarServoDaEdicao(membro.id);
    dialogFichaServo.value = false;
    exibirSnackbar(
      `${nome} foi cortado(a) desta edição e permanece salvo(a) no Banco Geral.`,
      "primary",
    );
  } catch (err) {
    exibirSnackbar(err.message || "Não foi possível cortar o servo da edição.", "error");
  } finally {
    salvandoAcao.value = false;
  }
}

function copiarLinkAtualizacao(pessoa) {
  const url = `${window.location.origin}/inscricao/equipe/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`;
  navigator.clipboard.writeText(url);
  exibirSnackbar(`Link pré-preenchido de ${pessoa.nomeCompleto} copiado!`, "primary");
}
</script>
