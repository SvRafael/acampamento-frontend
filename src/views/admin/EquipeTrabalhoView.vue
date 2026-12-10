<template>
  <div>
    <!-- Cabeçalho -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Equipe de Trabalho — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Modalidade: <strong>{{ modalidadeEdicaoAtual }}</strong> • Taxa Equipe:
          <strong>{{ formatarMoeda(taxaEquipeEdicao) }}</strong>
          <span v-if="valorCamisetaTemaEdicao > 0">
            • Camiseta Tema: <strong>{{ formatarMoeda(valorCamisetaTemaEdicao) }}</strong>
          </span>
          <span v-if="valorCamisetaServirEdicao > 0">
            • Camiseta Servir: <strong>{{ formatarMoeda(valorCamisetaServirEdicao) }}</strong>
          </span>
        </p>
      </v-col>

      <v-col
        v-if="!acampaStore.edicaoAtivaEncerrada"
        cols="12"
        md="5"
        class="d-flex flex-wrap justify-md-end ga-2"
      >
        <v-btn
          color="secondary"
          variant="outlined"
          prepend-icon="mdi-qrcode"
          @click="copiarLinkGeralPagamento"
        >
          Link Pagamento (Grupo)
        </v-btn>

        <v-btn color="primary" prepend-icon="mdi-account-plus" @click="abrirModalAdicionar">
          Adicionar do Banco Geral
        </v-btn>
      </v-col>
    </v-row>

    <!-- Cards de Resumo da Equipe da Edição -->
    <v-row class="mb-4">
      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #1e3a8a">
          <div class="text-caption font-weight-bold text-medium-emphasis">TOTAL NA EDIÇÃO</div>
          <div class="text-h5 font-weight-bold text-primary mt-1">
            {{ servosDaEdicao.length }} servos
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #d97706">
          <div class="text-caption font-weight-bold text-medium-emphasis">AGUARDANDO DIVISÃO</div>
          <div class="text-h5 font-weight-bold text-warning mt-1">
            {{ totalSemEquipe }} sem equipe
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #16a34a">
          <div class="text-caption font-weight-bold text-medium-emphasis">PAGAMENTO COMPLETO</div>
          <div class="text-h5 font-weight-bold text-success mt-1">
            {{ totalPagosCompletos }} quitados
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" md="3">
        <v-card class="pa-4 h-100" style="border-left: 4px solid #dc2626">
          <div class="text-caption font-weight-bold text-medium-emphasis">PARCIAL / PENDENTE</div>
          <div class="text-h5 font-weight-bold text-error mt-1">
            {{ totalComPendenciaFinanceira }} em aberto
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Filtros -->
    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="5">
          <v-text-field
            v-model="busca"
            label="Buscar por nome, CPF, talento, histórico ou equipe..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" sm="6" md="4">
          <v-select
            v-model="filtroAlocacao"
            :items="[
              { title: 'Todos os Inscritos na Edição', value: 'TODOS' },
              { title: 'Aguardando Divisão (Sem Equipe)', value: 'SEM_EQUIPE' },
              { title: 'Já Alocados em uma Equipe', value: 'ALOCADOS' },
            ]"
            label="Situação na Divisão"
            hide-details
          />
        </v-col>
        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filtroPagamento"
            :items="[
              { title: 'Todos os Pagamentos', value: 'TODOS' },
              { title: 'Pagamento Completo', value: 'PAGO' },
              { title: 'Pagamento Parcial', value: 'PARCIAL' },
              { title: 'Pendente (R$ 0,00)', value: 'PENDENTE' },
            ]"
            label="Situação Financeira"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Tabela da Equipe de Trabalho da Edição -->
    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Servo</th>
            <th class="text-white text-center">Elegibilidade</th>
            <th class="text-white text-center">Equipe na Edição</th>
            <th class="text-white text-center">Camisetas</th>
            <th class="text-white">Talentos & Histórico</th>
            <th class="text-white text-center">Valor Pago & Situação</th>
            <th class="text-white text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="servosFiltrados.length === 0">
            <td colspan="7" class="text-center py-6 text-medium-emphasis">
              Nenhum servo encontrado para os filtros selecionados.
            </td>
          </tr>

          <tr
            v-for="membro in servosFiltrados"
            :key="membro.id"
            style="cursor: pointer"
            @click="abrirFichaServo(membro)"
          >
            <td>
              <div class="font-weight-bold text-secondary">{{ membro.pessoa.nomeCompleto }}</div>
              <div class="text-caption text-medium-emphasis">
                {{ membro.pessoa.whatsapp }} • CPF: {{ membro.pessoa.cpf }}
              </div>
              <div class="d-flex flex-wrap ga-1 mt-1">
                <v-chip v-if="membro.temFilhoCampista" size="x-small" color="error" variant="tonal">
                  Filho(a) Campista
                </v-chip>
                <v-chip
                  v-if="membro.servindoOutroAcampamento"
                  size="x-small"
                  color="warning"
                  variant="tonal"
                >
                  Serve no {{ membro.qualOutroAcampamento || "Outro Acamp." }}
                </v-chip>
              </div>
            </td>

            <td class="text-center">
              <v-chip
                size="small"
                :color="membro.elegibilidade?.apto ? 'success' : 'error'"
                variant="flat"
                class="font-weight-bold"
              >
                {{ resumoCaminhadaPessoa(membro.pessoa, membro.elegibilidade?.apto) }}
              </v-chip>
              <div v-if="!membro.elegibilidade?.apto" class="text-caption text-error mt-1">
                Nível insuficiente
              </div>
            </td>

            <td class="text-center">
              <v-chip
                v-if="membro.equipeAlocada"
                size="small"
                color="primary"
                variant="tonal"
                class="font-weight-bold"
              >
                {{ nomeEquipe(membro.equipeAlocada) }}
                <span v-if="membro.funcao === 'COORDENADOR'"> (COORD)</span>
              </v-chip>
              <v-chip
                v-else
                size="small"
                color="warning"
                variant="outlined"
                class="font-weight-bold"
              >
                Aguardando Divisão
              </v-chip>
            </td>

            <!-- Coluna Camisetas (Tema & Servir) -->
            <td class="text-center">
              <div class="d-flex flex-column align-center ga-1 py-1">
                <v-chip
                  size="x-small"
                  :color="comprouCamiseta(membro.tamanhoCamisetaTema) ? 'primary' : 'grey'"
                  :variant="comprouCamiseta(membro.tamanhoCamisetaTema) ? 'tonal' : 'outlined'"
                >
                  Tema:
                  {{
                    comprouCamiseta(membro.tamanhoCamisetaTema)
                      ? membro.tamanhoCamisetaTema
                      : "Não adquirida"
                  }}
                </v-chip>

                <v-chip
                  size="x-small"
                  :color="comprouCamiseta(membro.tamanhoCamisetaServir) ? 'secondary' : 'grey'"
                  :variant="comprouCamiseta(membro.tamanhoCamisetaServir) ? 'tonal' : 'outlined'"
                >
                  Servir:
                  {{
                    comprouCamiseta(membro.tamanhoCamisetaServir)
                      ? membro.tamanhoCamisetaServir
                      : "Não adquirida"
                  }}
                </v-chip>
              </div>
            </td>

            <td>
              <div class="text-body-2">{{ membro.pessoa.talentos || "-" }}</div>
              <div class="d-flex flex-wrap ga-1 mt-1">
                <v-chip
                  v-for="h in membro.pessoa.historicoEquipes || []"
                  :key="h"
                  size="x-small"
                  color="secondary"
                  variant="outlined"
                >
                  {{ h }}
                </v-chip>
                <v-chip
                  v-if="!(membro.pessoa.historicoEquipes || []).length"
                  size="x-small"
                  color="info"
                  variant="outlined"
                >
                  1º Servir
                </v-chip>
              </div>
            </td>

            <!-- Coluna Valor Pago & Situação -->
            <td class="text-center">
              <div class="font-weight-bold text-body-2 text-secondary">
                {{ formatarMoeda(membro.valorPago) }}
                <span class="text-caption text-medium-emphasis">
                  / {{ formatarMoeda(totalDevidoMembro(membro)) }}
                </span>
              </div>
              <v-chip
                size="x-small"
                :color="corStatusPagamento(membro.statusPagamento)"
                variant="flat"
                class="font-weight-bold mt-1"
              >
                {{ labelStatusPagamento(membro.statusPagamento) }}
              </v-chip>
            </td>

            <td class="text-center" @click.stop>
              <v-btn
                v-if="!acampaStore.edicaoAtivaEncerrada && membro.statusPagamento !== 'PAGO'"
                size="small"
                color="success"
                variant="tonal"
                icon="mdi-cash-fast"
                title="Copiar link individual de pagamento (WhatsApp)"
                class="mr-1"
                @click="copiarLinkPagamentoServo(membro.pessoa)"
              />

              <v-btn
                size="small"
                color="primary"
                variant="tonal"
                prepend-icon="mdi-account-details"
                class="mr-1"
                @click="abrirFichaServo(membro)"
              >
                Ficha / Remanejar
              </v-btn>

              <v-btn
                v-if="!acampaStore.edicaoAtivaEncerrada"
                size="small"
                color="error"
                variant="text"
                icon="mdi-account-remove"
                title="Cortar desta edição (mantém no Banco Geral)"
                @click="confirmarCorte(membro)"
              />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal 1: Adicionar Servo do Banco Geral para a Equipe de Trabalho da Edição -->
    <v-dialog v-model="dialogAdicionar" max-width="640" scrollable>
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          Adicionar à Equipe de Trabalho ({{ acampaStore.edicaoAtiva?.nome }})
        </v-card-title>
        <v-card-subtitle>
          Busque no Banco Geral da Paróquia, defina a equipe e selecione as camisetas desejadas.
        </v-card-subtitle>

        <v-card-text class="mt-3">
          <v-autocomplete
            v-model="novoMembro.pessoaId"
            :items="opcoesBancoGeral"
            item-title="tituloAutocomplete"
            item-value="id"
            :item-props="(item) => ({ disabled: item.jaNaEdicao })"
            label="Pesquisar Servo no Banco Geral *"
            prepend-inner-icon="mdi-account-search"
            no-data-text="Nenhum servo encontrado no Banco Geral desta paróquia"
            class="mb-2"
          />

          <div v-if="pessoaPreview" class="mb-3">
            <v-alert
              :type="elegibilidadePreview.apto ? 'success' : 'error'"
              variant="tonal"
              density="compact"
              class="mb-2"
            >
              <strong>{{ elegibilidadePreview.apto ? "Elegível:" : "Atenção:" }}</strong>
              {{ elegibilidadePreview.motivo }}
            </v-alert>

            <v-card variant="outlined" class="pa-3 bg-background text-caption">
              <div><strong>Talentos:</strong> {{ pessoaPreview.talentos || "Não informado" }}</div>
              <div>
                <strong>Histórico:</strong>
                {{ (pessoaPreview.historicoEquipes || []).join(", ") || "1º Servir" }}
              </div>
            </v-card>
          </div>

          <v-row dense>
            <v-col cols="12" sm="7">
              <v-select
                v-model="novoMembro.equipeAlocada"
                :items="opcoesEquipeComAguardando"
                item-title="nome"
                item-value="codigo"
                label="Equipe (Opcional agora)"
              />
            </v-col>
            <v-col cols="12" sm="5">
              <v-select
                v-model="novoMembro.funcao"
                :items="[
                  { title: 'Servo', value: 'SERVO' },
                  { title: 'Coordenador', value: 'COORDENADOR' },
                ]"
                label="Função"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="novoMembro.tamanhoCamisetaTema"
                :items="opcoesCamisetaTema"
                item-title="tituloComPreco"
                item-value="value"
                label="Camiseta Tema *"
                prepend-inner-icon="mdi-tshirt-crew-outline"
              />
            </v-col>

            <v-col cols="12" sm="6">
              <v-select
                v-model="novoMembro.tamanhoCamisetaServir"
                :items="opcoesCamisetaServir"
                item-title="tituloComPreco"
                item-value="value"
                label="Camiseta do Servir *"
                prepend-inner-icon="mdi-tshirt-crew"
              />
            </v-col>
          </v-row>

          <v-card variant="tonal" color="primary" class="pa-3 mb-3 rounded-lg">
            <div class="d-flex justify-space-between text-caption">
              <span>Taxa Base Equipe:</span>
              <strong>{{ formatarMoeda(resumoNovoMembro.taxaBase) }}</strong>
            </div>
            <div
              v-if="resumoNovoMembro.precoTema > 0"
              class="d-flex justify-space-between text-caption mt-1"
            >
              <span>Camiseta Tema ({{ novoMembro.tamanhoCamisetaTema }}):</span>
              <strong>+ {{ formatarMoeda(resumoNovoMembro.precoTema) }}</strong>
            </div>
            <div
              v-if="resumoNovoMembro.precoServir > 0"
              class="d-flex justify-space-between text-caption mt-1"
            >
              <span>Camiseta do Servir ({{ novoMembro.tamanhoCamisetaServir }}):</span>
              <strong>+ {{ formatarMoeda(resumoNovoMembro.precoServir) }}</strong>
            </div>
            <v-divider class="my-1" />
            <div class="d-flex justify-space-between text-body-2 font-weight-bold">
              <span>Total a Pagar:</span>
              <span>{{ formatarMoeda(resumoNovoMembro.total) }}</span>
            </div>
          </v-card>

          <v-switch
            v-model="novoMembro.servindoOutroAcampamento"
            label="Está servindo em outro acampamento no momento?"
            color="warning"
            hide-details
          />
          <v-text-field
            v-if="novoMembro.servindoOutroAcampamento"
            v-model="novoMembro.qualOutroAcampamento"
            label="Qual acampamento?"
            class="mt-2"
          />
        </v-card-text>

        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogAdicionar = false">Cancelar</v-btn>
          <v-btn
            color="primary"
            :loading="salvando"
            :disabled="!novoMembro.pessoaId"
            @click="salvarAdicao"
          >
            Adicionar à Edição
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Modal 2: Ficha Completa do Servo + Remanejamento de Equipe + Camisetas + Pagamento -->
    <ModalFichaServoEdicao
      v-model="dialogFichaServo"
      :membro="membroSelecionado"
      :edicao="acampaStore.edicaoAtiva"
      :taxa-integral="membroSelecionado ? totalDevidoMembro(membroSelecionado) : taxaEquipeEdicao"
      :somente-leitura="acampaStore.edicaoAtivaEncerrada"
      @salvar="salvarEdicaoFicha"
      @cortar="confirmarCorte"
      @copiar-link="copiarLinkAtualizacao"
    />

    <!-- Modal 3: Confirmar Corte da Edição -->
    <v-dialog v-model="dialogCortar" max-width="480">
      <v-card v-if="membroParaCortar" class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-error d-flex align-center">
          <v-icon icon="mdi-account-remove" class="mr-2" />
          Cortar Servo da Edição
        </v-card-title>
        <v-card-text class="mt-2">
          Deseja remover <strong>{{ membroParaCortar.pessoa.nomeCompleto }}</strong> da equipe de
          trabalho do <strong>{{ acampaStore.edicaoAtiva?.nome }}</strong
          >?
          <v-alert type="info" variant="tonal" density="compact" class="mt-3">
            O cadastro e o histórico desta pessoa
            <strong>continuarão salvos no Banco Geral</strong> para futuros acampamentos.
          </v-alert>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="dialogCortar = false">Cancelar</v-btn>
          <v-btn color="error" variant="flat" :loading="salvando" @click="executarCorte">
            Confirmar Corte
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" :color="corSnackbar" timeout="3500">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import {
  OPCOES_CAMISETA,
  comprouCamiseta,
  calcularTotalInscricaoEquipe,
  validarElegibilidade,
} from "@/domain/regrasAcampamento";
import ModalFichaServoEdicao from "@/components/ModalFichaServoEdicao.vue";

const acampaStore = useAcampamentoStore();

const busca = ref("");
const filtroAlocacao = ref("TODOS");
const filtroPagamento = ref("TODOS");
const salvando = ref(false);

const modalidadeEdicaoAtual = computed(
  () =>
    acampaStore.edicaoAtiva?.modalidadeCodigo ||
    acampaStore.edicaoAtiva?.modalidade ||
    acampaStore.modalidadeLogada ||
    "FAC",
);

const taxaEquipeEdicao = computed(() =>
  Number(acampaStore.edicaoAtiva?.taxaEquipe ?? acampaStore.edicaoAtiva?.valorEquipe ?? 0),
);
const valorCamisetaTemaEdicao = computed(() =>
  Number(acampaStore.edicaoAtiva?.valorCamisetaTema ?? 0),
);
const valorCamisetaServirEdicao = computed(() =>
  Number(acampaStore.edicaoAtiva?.valorCamisetaServir ?? 0),
);

const opcoesEquipeComAguardando = computed(() => [
  { codigo: null, nome: "Definir depois (Aguardando Divisão)" },
  ...acampaStore.equipes.map((e) => ({ codigo: e.codigo, nome: e.nome })),
]);

const opcoesCamisetaTema = computed(() => {
  const preco = valorCamisetaTemaEdicao.value;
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
  const preco = valorCamisetaServirEdicao.value;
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

const servosDaEdicao = computed(() => acampaStore.equipeEnriquecidaEdicaoAtiva);

const totalSemEquipe = computed(() => servosDaEdicao.value.filter((m) => !m.equipeAlocada).length);

const totalPagosCompletos = computed(
  () => servosDaEdicao.value.filter((m) => m.statusPagamento === "PAGO").length,
);

const totalComPendenciaFinanceira = computed(
  () => servosDaEdicao.value.filter((m) => m.statusPagamento !== "PAGO").length,
);

const servosFiltrados = computed(() => {
  const termo = (busca.value || "").toLowerCase().trim();
  return servosDaEdicao.value.filter((m) => {
    if (filtroAlocacao.value === "SEM_EQUIPE" && m.equipeAlocada) return false;
    if (filtroAlocacao.value === "ALOCADOS" && !m.equipeAlocada) return false;
    if (filtroPagamento.value !== "TODOS" && m.statusPagamento !== filtroPagamento.value)
      return false;

    if (termo) {
      const texto = [
        m.pessoa.nomeCompleto,
        m.pessoa.cpf,
        m.pessoa.talentos,
        ...(m.pessoa.historicoEquipes || []),
        nomeEquipe(m.equipeAlocada),
        m.tamanhoCamisetaTema,
        m.tamanhoCamisetaServir,
      ]
        .join(" ")
        .toLowerCase();
      if (!texto.includes(termo)) return false;
    }
    return true;
  });
});

function totalDevidoMembro(membro) {
  if (membro?.valorTotalDevido !== undefined && membro?.valorTotalDevido !== null) {
    return Number(membro.valorTotalDevido);
  }
  return calcularTotalInscricaoEquipe(
    acampaStore.edicaoAtiva,
    membro?.tamanhoCamisetaTema,
    membro?.tamanhoCamisetaServir,
  ).total;
}

function resumoCaminhadaPessoa(pessoa, apto) {
  if (Array.isArray(pessoa?.modalidadesConcluidas) && pessoa.modalidadesConcluidas.length > 0) {
    return pessoa.modalidadesConcluidas.join(", ");
  }
  if (pessoa?.modalidadeNivelMaximo) {
    return pessoa.modalidadeNivelMaximo;
  }
  return apto ? "Apto" : "Sem caminhada";
}

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function nomeEquipe(codigo) {
  return acampaStore.obterNomeEquipe(codigo);
}

function corStatusPagamento(status) {
  if (status === "PAGO") return "success";
  if (status === "PARCIAL") return "warning";
  return "error";
}

function labelStatusPagamento(status) {
  if (status === "PAGO") return "Pagamento Completo";
  if (status === "PARCIAL") return "Pagamento Parcial";
  return "Pendente";
}

// Adicionar do Banco Geral
const dialogAdicionar = ref(false);
const novoMembro = ref({
  pessoaId: null,
  equipeAlocada: null,
  funcao: "SERVO",
  tamanhoCamisetaTema: "NAO_COMPRAR",
  tamanhoCamisetaServir: "NAO_COMPRAR",
  servindoOutroAcampamento: false,
  qualOutroAcampamento: "",
});

const resumoNovoMembro = computed(() =>
  calcularTotalInscricaoEquipe(
    acampaStore.edicaoAtiva,
    novoMembro.value.tamanhoCamisetaTema,
    novoMembro.value.tamanhoCamisetaServir,
  ),
);

const opcoesBancoGeral = computed(() => {
  const idsJaNaEdicao = new Set(
    acampaStore.equipeEnriquecidaEdicaoAtiva.map((m) => m.pessoa?.id || m.pessoaId),
  );
  return acampaStore.pessoasParoquiaAtiva.map((p) => {
    const jaNaEdicao = idsJaNaEdicao.has(p.id);
    const resumo = resumoCaminhadaPessoa(p, true);
    return {
      ...p,
      jaNaEdicao,
      tituloAutocomplete: `${p.nomeCompleto} (${p.cpf}) — ${resumo}${
        jaNaEdicao ? " [Já está nesta edição]" : ""
      }`,
    };
  });
});

const pessoaPreview = computed(
  () => acampaStore.pessoasParoquiaAtiva.find((p) => p.id === novoMembro.value.pessoaId) || null,
);

const elegibilidadePreview = computed(() => {
  if (!pessoaPreview.value) return { apto: true, motivo: "" };
  return validarElegibilidade(
    pessoaPreview.value.modalidadesConcluidas || pessoaPreview.value.modalidadeNivelMaximo,
    modalidadeEdicaoAtual.value,
    acampaStore.modalidadesParoquiaAtiva,
  );
});

function abrirModalAdicionar() {
  novoMembro.value = {
    pessoaId: null,
    equipeAlocada: null,
    funcao: "SERVO",
    tamanhoCamisetaTema: "NAO_COMPRAR",
    tamanhoCamisetaServir: "NAO_COMPRAR",
    servindoOutroAcampamento: false,
    qualOutroAcampamento: "",
  };
  dialogAdicionar.value = true;
}

async function salvarAdicao() {
  salvando.value = true;
  try {
    await acampaStore.alocarServoNaEdicao({
      edicaoId: acampaStore.edicaoAtiva?.id,
      ...novoMembro.value,
      qualOutroAcampamento: novoMembro.value.servindoOutroAcampamento
        ? novoMembro.value.qualOutroAcampamento
        : null,
    });
    dialogAdicionar.value = false;
    mostrarAviso("Servo adicionado à Equipe de Trabalho da edição!");
  } catch (err) {
    mostrarAviso(err.message || "Não foi possível adicionar o servo.", "error");
  } finally {
    salvando.value = false;
  }
}

// Modal Ficha Completa & Remanejamento
const dialogFichaServo = ref(false);
const membroSelecionado = ref(null);

function abrirFichaServo(membro) {
  membroSelecionado.value = membro;
  dialogFichaServo.value = true;
}

async function salvarEdicaoFicha({ inscricaoId, campos }) {
  salvando.value = true;
  try {
    await acampaStore.atualizarAlocacaoServo(inscricaoId, campos);
    dialogFichaServo.value = false;
    mostrarAviso("Dados, camisetas e remanejamento atualizados com sucesso!");
  } catch (err) {
    mostrarAviso(err.message || "Não foi possível atualizar a inscrição.", "error");
  } finally {
    salvando.value = false;
  }
}

// Cortar da Edição
const dialogCortar = ref(false);
const membroParaCortar = ref(null);

function confirmarCorte(membro) {
  dialogFichaServo.value = false;
  membroParaCortar.value = membro;
  dialogCortar.value = true;
}

async function executarCorte() {
  if (!membroParaCortar.value) return;
  const nome = membroParaCortar.value.pessoa.nomeCompleto;
  salvando.value = true;
  try {
    await acampaStore.cortarServoDaEdicao(membroParaCortar.value.id);
    dialogCortar.value = false;
    mostrarAviso(`${nome} foi cortado(a) desta edição e permanece salvo(a) no Banco Geral.`);
  } catch (err) {
    mostrarAviso(err.message || "Erro ao cortar servo da edição.", "error");
  } finally {
    salvando.value = false;
  }
}

const snackbar = ref(false);
const textoSnackbar = ref("");
const corSnackbar = ref("primary");

function mostrarAviso(texto, cor = "primary") {
  textoSnackbar.value = texto;
  corSnackbar.value = cor;
  snackbar.value = true;
}

function copiarLinkAtualizacao(pessoa) {
  const url = `${window.location.origin}/inscricao/equipe/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`;
  navigator.clipboard.writeText(url);
  mostrarAviso(`Link pré-preenchido de ${pessoa.nomeCompleto} copiado!`);
}

function copiarLinkGeralPagamento() {
  const url = `${window.location.origin}/pagamento/${acampaStore.edicaoAtiva?.id}`;
  navigator.clipboard.writeText(url);
  mostrarAviso("Link geral de pagamento (consulta por CPF) copiado!");
}

function copiarLinkPagamentoServo(pessoa) {
  const url = `${window.location.origin}/pagamento/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(pessoa.cpf)}`;
  navigator.clipboard.writeText(url);
  mostrarAviso(`Link de pagamento de ${pessoa.nomeCompleto} copiado!`);
}
</script>
