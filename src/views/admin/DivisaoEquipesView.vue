<template>
  <div>
    <!-- Cabeçalho -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Divisão das 14 Equipes — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Modalidade: <strong>{{ acampaStore.edicaoAtiva?.modalidade }}</strong> • Taxa Equipe:
          <strong>R$ {{ acampaStore.edicaoAtiva?.taxaEquipe?.toFixed(2) }}</strong>
        </p>
      </v-col>

      <v-col
        v-if="!acampaStore.edicaoAtivaEncerrada"
        cols="12"
        md="5"
        class="d-flex justify-md-end ga-2"
      >
        <v-btn color="primary" prepend-icon="mdi-account-plus" @click="abrirModalAlocar">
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
                style="cursor: pointer"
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
                      <strong>{{ membro.pessoa.modalidadeNivelMaximo }}</strong>
                      <span v-if="membro.pessoa.dataNascimento">
                        • {{ calcularIdade(membro.pessoa.dataNascimento) }} anos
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
                    Bloqueado ({{ membro.pessoa.modalidadeNivelMaximo }})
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
                    {{ labelStatusPagamento(membro.statusPagamento) }}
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
          Escolha entre os inscritos na Equipe de Trabalho desta edição ou puxe direto do Banco
          Geral.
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
              Banco Geral ({{ acampaStore.pessoasParoquiaAtiva.length }})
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

          <v-autocomplete
            v-model="novaAlocacao.pessoaId"
            :items="listaPessoasParaAlocar"
            :item-title="(p) => `${p.nomeCompleto} (${p.cpf}) — Fez ${p.modalidadeNivelMaximo}`"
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
                :items="EQUIPES_14"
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
          <v-btn variant="text" @click="dialogAlocar = false">Cancelar</v-btn>
          <v-btn
            color="primary"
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
      :taxa-integral="Number(acampaStore.edicaoAtiva?.taxaEquipe || 0)"
      :somente-leitura="acampaStore.edicaoAtivaEncerrada"
      @salvar="salvarEdicaoFicha"
      @cortar="cortarServoSelecionado"
      @copiar-link="copiarLinkAtualizacao"
    />

    <v-snackbar v-model="snackbar" color="primary" timeout="3500">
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

const opcoesFiltroEquipe = [
  { codigo: "TODAS", nome: "Todas as 14 Equipes" },
  ...EQUIPES_14.map((e) => ({ codigo: e.codigo, nome: e.nome })),
];

const opcoesFiltroAlerta = [
  { label: "Todos os Servos", value: "TODOS" },
  { label: "Bloqueados por Elegibilidade", value: "INELEGIVEL" },
  { label: "Com Filho(a) Campista", value: "FILHO_CAMPISTA" },
  { label: "Taxa Pendente / Parcial", value: "PAGAMENTO_PENDENTE" },
];

const servosSemEquipeNaEdicao = computed(() =>
  acampaStore.equipeEnriquecidaEdicaoAtiva.filter((m) => !m.equipeAlocada),
);

const equipesVisiveis = computed(() => {
  if (filtroEquipe.value && filtroEquipe.value !== "TODAS") {
    return EQUIPES_14.filter((e) => e.codigo === filtroEquipe.value);
  }
  return EQUIPES_14;
});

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

function labelStatusPagamento(status) {
  if (status === "PAGO") return "Pagamento Completo";
  if (status === "PARCIAL") return "Parcial";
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

const listaPessoasParaAlocar = computed(() => {
  if (origemAlocacao.value === "EDICAO") {
    return servosSemEquipeNaEdicao.value.map((m) => m.pessoa);
  }
  return acampaStore.pessoasParoquiaAtiva;
});

const pessoaSelecionadaPreview = computed(
  () => acampaStore.pessoasParoquiaAtiva.find((p) => p.id === novaAlocacao.value.pessoaId) || null,
);

const elegibilidadePreview = computed(() => {
  if (!pessoaSelecionadaPreview.value) return { apto: true, motivo: "" };
  return validarElegibilidade(
    pessoaSelecionadaPreview.value.modalidadeNivelMaximo,
    acampaStore.edicaoAtiva?.modalidade,
  );
});

function abrirModalAlocar(origemInicial = null) {
  origemAlocacao.value =
    origemInicial || (servosSemEquipeNaEdicao.value.length > 0 ? "EDICAO" : "BANCO_GERAL");
  novaAlocacao.value = {
    pessoaId: null,
    equipeAlocada: "ANJOS",
    funcao: "SERVO",
  };
  dialogAlocar.value = true;
}

function confirmarAlocacao() {
  acampaStore.alocarServoNaEdicao({
    edicaoId: acampaStore.edicaoAtiva?.id,
    ...novaAlocacao.value,
  });
  dialogAlocar.value = false;
  textoSnackbar.value = "Servo alocado na equipe com sucesso!";
  snackbar.value = true;
}

// Modal 2: Ficha Completa & Remanejamento
const dialogFichaServo = ref(false);
const membroSelecionado = ref(null);

function abrirFichaServo(membro) {
  membroSelecionado.value = membro;
  dialogFichaServo.value = true;
}

function salvarEdicaoFicha({ inscricaoId, campos }) {
  acampaStore.atualizarAlocacaoEquipe(inscricaoId, campos);
  dialogFichaServo.value = false;
  textoSnackbar.value = "Servo remanejado / atualizado com sucesso!";
  snackbar.value = true;
}

function cortarServoSelecionado(membro) {
  if (!membro) return;
  const nome = membro.pessoa.nomeCompleto;
  acampaStore.cortarServoDaEdicao(membro.id);
  dialogFichaServo.value = false;
  textoSnackbar.value = `${nome} foi cortado(a) desta edição e permanece salvo(a) no Banco Geral.`;
  snackbar.value = true;
}

const snackbar = ref(false);
const textoSnackbar = ref("");

function copiarLinkAtualizacao(pessoa) {
  const url = `${window.location.origin}/inscricao/equipe/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`;
  navigator.clipboard.writeText(url);
  textoSnackbar.value = `Link pré-preenchido de ${pessoa.nomeCompleto} copiado!`;
  snackbar.value = true;
}
</script>
