<template>
  <v-app>
    <!-- ==================== MENU LATERAL RESPONSIVO ==================== -->
    <v-navigation-drawer v-model="drawer" :permanent="mdAndUp" width="270" color="secondary">
      <div class="pa-4 d-flex align-center border-b border-opacity-25">
        <v-avatar color="primary" size="38" class="mr-3">
          <v-icon icon="mdi-fire" color="white" />
        </v-avatar>
        <div class="overflow-hidden">
          <div class="text-subtitle-2 font-weight-bold text-white text-truncate">
            {{ acampaStore.paroquiaAtiva?.nome || "AcampaGestão" }}
          </div>
          <v-chip
            size="x-small"
            color="blue-lighten-2"
            variant="tonal"
            class="font-weight-bold mt-1"
          >
            Frente: {{ acampaStore.modalidadeAtiva?.label || acampaStore.modalidadeLogada }}
          </v-chip>
        </div>
      </div>

      <v-list nav density="comfortable" class="pa-3">
        <v-list-item
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icone"
          :title="item.titulo"
          rounded="lg"
          class="mb-1"
        />
      </v-list>

      <template #append>
        <div class="pa-3 border-t border-opacity-25">
          <v-btn variant="tonal" color="error" block prepend-icon="mdi-logout" @click="sair">
            Sair
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- ==================== BARRA SUPERIOR ==================== -->
    <v-app-bar flat color="white" class="border-b px-2 px-sm-4" height="68">
      <v-app-bar-nav-icon v-if="!mdAndUp" @click="drawer = !drawer" />

      <div class="d-flex align-center ga-2 flex-grow-1" style="max-width: 680px">
        <v-select
          :model-value="acampaStore.edicaoAtivaId"
          :items="acampaStore.edicoesFrenteAtiva"
          item-title="nome"
          item-value="id"
          label="Edição Ativa"
          density="compact"
          variant="outlined"
          hide-details
          style="min-width: 180px; max-width: 320px"
          no-data-text="Nenhuma edição criada nesta frente"
          @update:model-value="acampaStore.selecionarEdicao"
        >
          <template #selection="{ item }">
            <span class="text-truncate font-weight-medium">
              {{ item.raw?.nome || "Selecione uma edição" }}
            </span>
          </template>
        </v-select>

        <!-- Botão Configurar Acampamento / Edição Ativa -->
        <v-btn
          v-if="acampaStore.edicaoAtiva"
          variant="tonal"
          color="secondary"
          size="small"
          height="40"
          :icon="!smAndUp"
          title="Configurar Acampamento (Edição Ativa)"
          @click="abrirModalEditarEdicao"
        >
          <v-icon icon="mdi-tune-variant" :start="smAndUp" />
          <span v-if="smAndUp">Configurar Acampamento</span>
        </v-btn>

        <!-- Botão Criar Nova Edição -->
        <v-btn
          variant="flat"
          color="primary"
          size="small"
          height="40"
          :icon="!smAndUp"
          :disabled="!acampaStore.acessoEscritaLiberado"
          title="Criar Nova Edição"
          @click="abrirModalNovaEdicao"
        >
          <v-icon icon="mdi-plus" :start="smAndUp" />
          <span v-if="smAndUp">Nova Edição</span>
        </v-btn>
      </div>

      <v-spacer />

      <v-chip
        v-if="acampaStore.edicaoAtivaEncerrada"
        color="grey-darken-1"
        variant="tonal"
        size="small"
        class="ml-2 d-none d-md-flex"
        prepend-icon="mdi-lock"
      >
        Edição Encerrada
      </v-chip>
    </v-app-bar>

    <!-- ==================== ÁREA PRINCIPAL ==================== -->
    <v-main class="bg-background">
      <v-container fluid class="pa-3 pa-sm-6" style="max-width: 1400px">
        <!-- Banner do Teste Gratuito de 5 Dias -->
        <v-alert
          v-if="acampaStore.paroquiaAtiva?.statusAssinatura === 'TRIAL'"
          :type="acampaStore.paroquiaAtiva.diasRestantesTrial <= 2 ? 'warning' : 'info'"
          variant="tonal"
          density="compact"
          class="mb-4"
        >
          <div class="d-flex flex-wrap justify-space-between align-center ga-2">
            <span>
              <strong>Período de Teste Gratuito:</strong>
              Restam <strong>{{ acampaStore.paroquiaAtiva.diasRestantesTrial }} dia(s)</strong> de
              avaliação gratuita com todos os recursos liberados.
            </span>
            <v-btn
              color="primary"
              size="small"
              variant="flat"
              :to="{ path: '/app/configuracoes', query: { aba: 'assinatura', checkout: '1' } }"
            >
              Ativar Assinatura Agora
            </v-btn>
          </div>
        </v-alert>

        <!-- Banner de Assinatura Expirada / Inadimplente -->
        <v-alert
          v-else-if="
            acampaStore.paroquiaAtiva?.statusAssinatura === 'TRIAL_EXPIRADO' ||
            acampaStore.paroquiaAtiva?.statusAssinatura === 'INADIMPLENTE'
          "
          type="error"
          variant="flat"
          density="compact"
          class="mb-4"
        >
          <div class="d-flex flex-wrap justify-space-between align-center ga-2">
            <span>
              <strong>Assinatura Pendente:</strong> Seu período de teste encerrou. Novas inscrições
              e edições estão pausadas até a ativação do plano.
            </span>
            <v-btn
              color="white"
              size="small"
              variant="flat"
              class="text-error font-weight-bold"
              :to="{ path: '/app/configuracoes', query: { aba: 'assinatura', checkout: '1' } }"
            >
              Regularizar Assinatura
            </v-btn>
          </div>
        </v-alert>

        <router-view />
      </v-container>
    </v-main>

    <!-- ==================== MODAL: NOVA EDIÇÃO / CONFIGURAR ACAMPAMENTO ==================== -->
    <v-dialog v-model="dialogEdicao" max-width="720" scrollable>
      <v-card rounded="lg">
        <v-card-title class="d-flex align-center justify-space-between pa-4 border-b">
          <div class="d-flex align-center ga-2">
            <v-icon
              :icon="modoEdicao === 'criar' ? 'mdi-calendar-plus' : 'mdi-tune-variant'"
              color="primary"
            />
            <span class="text-h6 font-weight-bold">
              {{
                modoEdicao === "criar"
                  ? "Criar Nova Edição de Acampamento"
                  : "Configurações do Acampamento"
              }}
            </span>
          </div>
          <v-btn icon="mdi-close" variant="text" size="small" @click="dialogEdicao = false" />
        </v-card-title>

        <v-card-text class="pa-4 pa-sm-6">
          <v-alert
            v-if="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
            type="warning"
            variant="tonal"
            density="compact"
            class="mb-4"
          >
            Esta edição já está encerrada. Os dados históricos estão bloqueados para alteração.
          </v-alert>

          <v-alert v-if="erroDialog" type="error" variant="tonal" density="compact" class="mb-4">
            {{ erroDialog }}
          </v-alert>

          <v-form ref="formEdicaoRef" @submit.prevent="salvarEdicao">
            <v-row dense>
              <v-col cols="12" sm="8">
                <v-text-field
                  v-model="formEdicao.nome"
                  label="Nome da Edição *"
                  placeholder="Ex: 12º FAC - Edição 2026"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                  required
                />
              </v-col>

              <v-col cols="12" sm="4">
                <v-select
                  v-model="formEdicao.status"
                  :items="opcoesStatusEdicao"
                  item-title="label"
                  item-value="value"
                  label="Status"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12">
                <v-text-field
                  v-model="formEdicao.localEvento"
                  label="Local / Chácara do Acampamento"
                  placeholder="Ex: Chácara São José"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="formEdicao.dataInicio"
                  label="Data de Início *"
                  type="date"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="formEdicao.dataFim"
                  label="Data de Término *"
                  type="date"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="4">
                <v-text-field
                  v-model.number="formEdicao.taxaCampista"
                  label="Taxa Campista (R$)"
                  type="number"
                  min="0"
                  step="0.01"
                  prefix="R$"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="4">
                <v-text-field
                  v-model.number="formEdicao.taxaEquipe"
                  label="Taxa Base Equipe (R$)"
                  type="number"
                  min="0"
                  step="0.01"
                  prefix="R$"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="4">
                <v-text-field
                  v-model.number="formEdicao.limiteFaltas"
                  label="Limite de Faltas"
                  type="number"
                  min="1"
                  variant="outlined"
                  density="comfortable"
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field
                  v-model.number="formEdicao.valorCamisetaTema"
                  label="Valor Camiseta Tema (R$)"
                  type="number"
                  min="0"
                  step="0.01"
                  prefix="R$"
                  variant="outlined"
                  density="comfortable"
                  hint="Somado à taxa caso o servo opte por comprar"
                  persistent-hint
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field
                  v-model.number="formEdicao.valorCamisetaServir"
                  label="Valor Camiseta do Servir (R$)"
                  type="number"
                  min="0"
                  step="0.01"
                  prefix="R$"
                  variant="outlined"
                  density="comfortable"
                  hint="Somado à taxa caso o servo opte por comprar"
                  persistent-hint
                  :disabled="modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada"
                />
              </v-col>
            </v-row>

            <!-- Datas / Encontros de Formação da Equipe -->
            <v-divider class="my-4" />
            <div class="d-flex align-center justify-space-between mb-2">
              <span class="text-subtitle-2 font-weight-bold">
                Datas / Encontros de Formação e Reuniões
              </span>
              <span v-if="previewNovaFormacao" class="text-caption text-primary font-weight-medium">
                Prévia: {{ previewNovaFormacao }}
              </span>
            </div>

            <v-card
              v-if="!(modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada)"
              variant="outlined"
              class="pa-3 mb-3 rounded-lg bg-grey-lighten-5"
            >
              <v-row dense align="center">
                <v-col cols="12" sm="5">
                  <v-text-field
                    v-model="novaFormacao.titulo"
                    label="Encontro / Reunião *"
                    placeholder="Ex: 1ª Formação"
                    variant="outlined"
                    density="compact"
                    bg-color="white"
                    hide-details
                    @keyup.enter.prevent="adicionarFormacao"
                  />
                </v-col>

                <v-col cols="7" sm="4">
                  <v-text-field
                    v-model="novaFormacao.data"
                    label="Data"
                    type="date"
                    variant="outlined"
                    density="compact"
                    bg-color="white"
                    hide-details
                    @keyup.enter.prevent="adicionarFormacao"
                  />
                </v-col>

                <v-col cols="5" sm="3">
                  <v-text-field
                    v-model="novaFormacao.hora"
                    label="Hora"
                    type="time"
                    variant="outlined"
                    density="compact"
                    bg-color="white"
                    hide-details
                    @keyup.enter.prevent="adicionarFormacao"
                  />
                </v-col>

                <v-col cols="12" class="d-flex justify-end mt-2">
                  <v-btn
                    color="secondary"
                    variant="flat"
                    size="small"
                    prepend-icon="mdi-calendar-plus"
                    :disabled="!novaFormacao.titulo.trim()"
                    @click="adicionarFormacao"
                  >
                    Adicionar Encontro
                  </v-btn>
                </v-col>
              </v-row>
            </v-card>

            <div v-if="formEdicao.datasFormacoes.length" class="d-flex flex-wrap ga-2 mb-2">
              <v-chip
                v-for="(item, idx) in formEdicao.datasFormacoes"
                :key="idx"
                color="primary"
                variant="tonal"
                prepend-icon="mdi-calendar-clock"
                :closable="!(modoEdicao === 'editar' && acampaStore.edicaoAtivaEncerrada)"
                @click:close="removerFormacao(idx)"
              >
                {{ item }}
              </v-chip>
            </div>
            <div v-else class="text-caption text-medium-emphasis">
              Nenhuma formação ou reunião cadastrada ainda para esta edição.
            </div>

            <!-- Links Públicos de Inscrição (apenas ao editar edição existente) -->
            <template v-if="modoEdicao === 'editar' && acampaStore.edicaoAtiva?.id">
              <v-divider class="my-4" />
              <div class="text-subtitle-2 font-weight-bold mb-2">
                Links Públicos de Inscrição desta Edição
              </div>
              <div class="d-flex flex-wrap ga-2">
                <v-btn
                  size="small"
                  variant="outlined"
                  color="primary"
                  prepend-icon="mdi-content-copy"
                  @click="
                    copiarLink(
                      `/inscricao/campista/${acampaStore.edicaoAtiva.id}`,
                      'Link de Campistas',
                    )
                  "
                >
                  Copiar Link Campistas
                </v-btn>
                <v-btn
                  size="small"
                  variant="outlined"
                  color="secondary"
                  prepend-icon="mdi-content-copy"
                  @click="
                    copiarLink(`/inscricao/equipe/${acampaStore.edicaoAtiva.id}`, 'Link de Equipe')
                  "
                >
                  Copiar Link Equipe
                </v-btn>
              </div>
            </template>

            <!-- Encerramento da Edição -->
            <template v-if="modoEdicao === 'editar' && !acampaStore.edicaoAtivaEncerrada">
              <v-divider class="my-4" />
              <v-card variant="tonal" color="warning" class="pa-3">
                <div class="d-flex flex-wrap justify-space-between align-center ga-2">
                  <div>
                    <div class="text-subtitle-2 font-weight-bold">Encerrar Acampamento</div>
                    <div class="text-caption">
                      Conclui a edição e atualiza o Passaporte Único dos campistas e servos.
                    </div>
                  </div>
                  <v-btn
                    color="warning"
                    variant="flat"
                    size="small"
                    :loading="encerrandoEdicao"
                    @click="encerrarEdicaoAtual"
                  >
                    Encerrar Edição
                  </v-btn>
                </div>
              </v-card>
            </template>
          </v-form>
        </v-card-text>

        <v-card-actions class="pa-4 border-t justify-end ga-2">
          <v-btn variant="text" @click="dialogEdicao = false">Fechar</v-btn>
          <v-btn
            v-if="modoEdicao === 'criar' || !acampaStore.edicaoAtivaEncerrada"
            color="primary"
            variant="flat"
            :loading="salvandoEdicao"
            @click="salvarEdicao"
          >
            {{ modoEdicao === "criar" ? "Criar Edição" : "Salvar Alterações" }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar.ativo" :color="snackbar.cor" timeout="3000">
      {{ snackbar.texto }}
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useDisplay } from "vuetify";
import { useAcampamentoStore } from "@/stores/acampamentoStore";

const router = useRouter();
const { smAndUp, mdAndUp } = useDisplay();
const acampaStore = useAcampamentoStore();

const drawer = ref(true);
const dialogEdicao = ref(false);
const modoEdicao = ref("criar");
const salvandoEdicao = ref(false);
const encerrandoEdicao = ref(false);
const erroDialog = ref("");

const novaFormacao = reactive({
  titulo: "1ª Formação",
  data: "",
  hora: "",
});

const snackbar = reactive({
  ativo: false,
  texto: "",
  cor: "success",
});

const opcoesStatusEdicao = [
  { label: "Planejamento", value: "PLANEJAMENTO" },
  { label: "Inscrições Abertas", value: "INSCRICOES_ABERTAS" },
  { label: "Em Andamento", value: "EM_ANDAMENTO" },
];

const formEdicao = reactive({
  nome: "",
  localEvento: "",
  status: "INSCRICOES_ABERTAS",
  dataInicio: "",
  dataFim: "",
  taxaCampista: 0,
  taxaEquipe: 0,
  valorCamisetaTema: 0,
  valorCamisetaServir: 0,
  limiteFaltas: 2,
  datasFormacoes: [],
});

const menuItems = [
  { titulo: "Dashboard", icone: "mdi-view-dashboard-outline", to: "/app/dashboard" },
  { titulo: "Equipe de Trabalho", icone: "mdi-account-group-outline", to: "/app/equipe-trabalho" },
  { titulo: "Divisão das 14 Equipes", icone: "mdi-sitemap-outline", to: "/app/equipes" },
  { titulo: "Chamada & Formações", icone: "mdi-calendar-check-outline", to: "/app/formacoes" },
  { titulo: "Campistas", icone: "mdi-account-child-outline", to: "/app/campistas" },
  {
    titulo: "Banco Único (Passaporte)",
    icone: "mdi-card-account-details-outline",
    to: "/app/banco-servos",
  },
  { titulo: "Livro Caixa", icone: "mdi-finance", to: "/app/financeiro" },
  { titulo: "Relatórios", icone: "mdi-file-chart-outline", to: "/app/relatorios" },
  { titulo: "Configurações & Plano", icone: "mdi-cog-outline", to: "/app/configuracoes" },
];

function formatarEncontroTexto(titulo, dataIso, horaIso) {
  const nomeLimpo = String(titulo || "").trim();
  if (!nomeLimpo) return "";

  let parteData = "";
  if (dataIso && dataIso.includes("-")) {
    const [ano, mes, dia] = dataIso.split("-");
    parteData = `${dia}/${mes}/${ano}`;
  }

  let parteHora = "";
  if (horaIso && horaIso.includes(":")) {
    const [hora, minuto] = horaIso.split(":");
    parteHora = minuto === "00" ? `${hora}h` : `${hora}h${minuto}`;
  }

  const dataHora = [parteData, parteHora].filter(Boolean).join(" ");
  return dataHora ? `${nomeLimpo}, ${dataHora}` : nomeLimpo;
}

const previewNovaFormacao = computed(() =>
  formatarEncontroTexto(novaFormacao.titulo, novaFormacao.data, novaFormacao.hora),
);

function prepararProximoEncontro() {
  novaFormacao.titulo = `${formEdicao.datasFormacoes.length + 1}ª Formação`;
  novaFormacao.data = "";
  novaFormacao.hora = "";
}

onMounted(async () => {
  if (!mdAndUp.value) {
    drawer.value = false;
  }
  await acampaStore.carregarContextoAutenticado();
});

function mostrarAviso(texto, cor = "success") {
  snackbar.texto = texto;
  snackbar.cor = cor;
  snackbar.ativo = true;
}

function abrirModalNovaEdicao() {
  modoEdicao.value = "criar";
  erroDialog.value = "";
  formEdicao.nome = "";
  formEdicao.localEvento = "";
  formEdicao.status = "INSCRICOES_ABERTAS";
  formEdicao.dataInicio = "";
  formEdicao.dataFim = "";
  formEdicao.taxaCampista = 0;
  formEdicao.taxaEquipe = 0;
  formEdicao.valorCamisetaTema = 0;
  formEdicao.valorCamisetaServir = 0;
  formEdicao.limiteFaltas = 2;
  formEdicao.datasFormacoes = [];
  prepararProximoEncontro();
  dialogEdicao.value = true;
}

function abrirModalEditarEdicao() {
  const ed = acampaStore.edicaoAtiva;
  if (!ed) return;
  modoEdicao.value = "editar";
  erroDialog.value = "";
  formEdicao.nome = ed.nome || ed.titulo || "";
  formEdicao.localEvento = ed.localEvento || "";
  formEdicao.status = ed.status || "INSCRICOES_ABERTAS";
  formEdicao.dataInicio = ed.dataInicio || "";
  formEdicao.dataFim = ed.dataFim || "";
  formEdicao.taxaCampista = Number(ed.taxaCampista ?? ed.valorCampista ?? 0);
  formEdicao.taxaEquipe = Number(ed.taxaEquipe ?? ed.valorEquipe ?? 0);
  formEdicao.valorCamisetaTema = Number(ed.valorCamisetaTema ?? 0);
  formEdicao.valorCamisetaServir = Number(ed.valorCamisetaServir ?? 0);
  formEdicao.limiteFaltas = Number(ed.limiteFaltas ?? 2);
  formEdicao.datasFormacoes = [...(ed.datasFormacoes || [])];
  prepararProximoEncontro();
  dialogEdicao.value = true;
}

function adicionarFormacao() {
  const textoFormatado = previewNovaFormacao.value;
  if (!textoFormatado) return;
  if (!formEdicao.datasFormacoes.includes(textoFormatado)) {
    formEdicao.datasFormacoes.push(textoFormatado);
  }
  prepararProximoEncontro();
}

function removerFormacao(index) {
  formEdicao.datasFormacoes.splice(index, 1);
}

async function salvarEdicao() {
  erroDialog.value = "";
  if (!formEdicao.nome.trim()) {
    erroDialog.value = "Informe o nome da edição.";
    return;
  }
  if (!formEdicao.dataInicio || !formEdicao.dataFim) {
    erroDialog.value = "Informe as datas de início e término do acampamento.";
    return;
  }

  const payload = {
    nome: formEdicao.nome.trim(),
    localEvento: formEdicao.localEvento.trim() || null,
    status: formEdicao.status,
    dataInicio: formEdicao.dataInicio,
    dataFim: formEdicao.dataFim,
    taxaCampista: Number(formEdicao.taxaCampista || 0),
    taxaEquipe: Number(formEdicao.taxaEquipe || 0),
    valorCamisetaTema: Number(formEdicao.valorCamisetaTema || 0),
    valorCamisetaServir: Number(formEdicao.valorCamisetaServir || 0),
    limiteFaltas: Number(formEdicao.limiteFaltas || 2),
    datasFormacoes: [...formEdicao.datasFormacoes],
  };

  salvandoEdicao.value = true;
  try {
    if (modoEdicao.value === "criar") {
      await acampaStore.criarEdicao(payload);
      mostrarAviso("Nova edição criada com sucesso!");
    } else if (acampaStore.edicaoAtiva?.id) {
      await acampaStore.atualizarEdicao(acampaStore.edicaoAtiva.id, payload);
      mostrarAviso("Configurações do acampamento salvas!");
    }
    dialogEdicao.value = false;
  } catch (err) {
    erroDialog.value = err?.message || "Não foi possível salvar os dados da edição.";
  } finally {
    salvandoEdicao.value = false;
  }
}

async function encerrarEdicaoAtual() {
  const ed = acampaStore.edicaoAtiva;
  if (!ed?.id) return;
  if (!window.confirm(`Deseja realmente encerrar a edição "${ed.nome}"?`)) return;

  encerrandoEdicao.value = true;
  try {
    await acampaStore.finalizarEdicao(ed.id, { promoverCampistasParaServos: true });
    dialogEdicao.value = false;
    mostrarAviso("Edição encerrada e Passaporte Único atualizado!");
  } catch (err) {
    erroDialog.value = err?.message || "Erro ao encerrar a edição.";
  } finally {
    encerrandoEdicao.value = false;
  }
}

async function copiarLink(rota, descricao) {
  const url = `${window.location.origin}${rota}`;
  try {
    await navigator.clipboard.writeText(url);
    mostrarAviso(`${descricao} copiado para a área de transferência!`);
  } catch {
    mostrarAviso(url, "info");
  }
}

function sair() {
  acampaStore.logout();
  router.push("/login");
}
</script>
