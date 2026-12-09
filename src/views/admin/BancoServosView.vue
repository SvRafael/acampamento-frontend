<template>
  <div>
    <!-- Cabeçalho -->
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="8">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Banco Único de Servos — {{ acampaStore.paroquiaAtiva?.nome || "Paróquia" }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Passaporte único por CPF compartilhado entre todas as frentes da paróquia.
        </p>
      </v-col>

      <v-col cols="12" md="4" class="d-flex justify-md-end">
        <v-btn
          color="primary"
          size="large"
          prepend-icon="mdi-account-plus"
          @click="abrirModalPessoa()"
        >
          Cadastrar no Banco
        </v-btn>
      </v-col>
    </v-row>

    <!-- Indicadores Rápidos -->
    <v-row class="mb-4">
      <v-col cols="12" sm="4">
        <v-card class="pa-4" style="border-left: 4px solid #1e3a8a">
          <div class="text-caption font-weight-bold text-medium-emphasis">TOTAL NO BANCO ÚNICO</div>
          <div class="text-h5 font-weight-bold text-secondary mt-1">
            {{ acampaStore.pessoas.length }} pessoas
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="4">
        <v-card class="pa-4" style="border-left: 4px solid #16a34a">
          <div class="text-caption font-weight-bold text-medium-emphasis">
            APTOS PARA {{ acampaStore.edicaoAtiva?.modalidade || "EDIÇÃO ATIVA" }}
          </div>
          <div class="text-h5 font-weight-bold text-success mt-1">
            {{ totalAptosEdicaoAtiva }} servos
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="4">
        <v-card class="pa-4" style="border-left: 4px solid #0284c7">
          <div class="text-caption font-weight-bold text-medium-emphasis">
            ALOCADOS NA EDIÇÃO ATIVA
          </div>
          <div class="text-h5 font-weight-bold text-primary mt-1">
            {{ acampaStore.equipeEnriquecidaEdicaoAtiva.length }} alocados
          </div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Filtros -->
    <v-card class="pa-4 mb-4">
      <v-row dense align="center">
        <v-col cols="12" md="5">
          <v-text-field
            v-model="busca"
            label="Buscar por nome, apelido, CPF, telefone ou paróquia..."
            prepend-inner-icon="mdi-magnify"
            clearable
            hide-details
            density="comfortable"
          />
        </v-col>

        <v-col cols="12" sm="6" md="4">
          <v-select
            v-model="filtroModalidade"
            :items="acampaStore.modalidadesParoquiaAtiva"
            item-title="label"
            item-value="codigo"
            label="Filtrar por Acampamento Concluído"
            prepend-inner-icon="mdi-tent"
            clearable
            hide-details
            density="comfortable"
          />
        </v-col>

        <v-col cols="12" sm="6" md="3">
          <v-select
            v-model="filtroElegibilidade"
            :items="[
              { title: 'Todos os cadastros', value: 'TODOS' },
              { title: 'Aptos para edição ativa', value: 'APTOS' },
              { title: 'Não aptos / Pendentes', value: 'NAO_APTOS' },
            ]"
            label="Elegibilidade"
            hide-details
            density="comfortable"
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Tabela do Banco Único -->
    <v-card class="overflow-hidden">
      <v-table density="comfortable">
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Servo / Passaporte</th>
            <th class="text-white">CPF / Contato</th>
            <th class="text-white text-center">Camiseta</th>
            <th class="text-white">Acampamentos Concluídos</th>
            <th v-if="acampaStore.edicaoAtiva" class="text-white text-center">
              Elegibilidade ({{ acampaStore.edicaoAtiva.modalidade }})
            </th>
            <th class="text-white text-center">Histórico</th>
            <th class="text-white text-center" style="width: 170px">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="pessoasFiltradas.length === 0">
            <td
              :colspan="acampaStore.edicaoAtiva ? 7 : 6"
              class="text-center py-8 text-medium-emphasis"
            >
              Nenhuma pessoa encontrada com os filtros informados.
            </td>
          </tr>

          <tr v-for="pessoa in pessoasFiltradas" :key="pessoa.id">
            <td class="py-2">
              <div class="font-weight-bold text-secondary">
                {{ pessoa.nomeCompleto }}
                <v-chip
                  v-if="pessoa.restricoesMedicas"
                  size="x-small"
                  color="error"
                  variant="tonal"
                  class="ml-1"
                  prepend-icon="mdi-medical-bag"
                >
                  Alerta Médico
                </v-chip>
              </div>
              <div class="text-caption text-medium-emphasis">
                <span v-if="pessoa.apelido">“{{ pessoa.apelido }}” • </span>
                {{ pessoa.paroquiaOrigem || acampaStore.paroquiaAtiva?.nome }}
              </div>
            </td>

            <td>
              <div class="text-body-2 font-weight-medium">{{ pessoa.cpf || "—" }}</div>
              <div class="text-caption text-medium-emphasis">
                {{ pessoa.telefone || "Sem telefone" }}
              </div>
            </td>

            <td class="text-center">
              <v-chip size="x-small" variant="outlined" color="secondary" class="font-weight-bold">
                {{ pessoa.tamanhoCamiseta || "—" }}
              </v-chip>
            </td>

            <td class="py-2">
              <div class="d-flex flex-wrap ga-1">
                <v-chip
                  v-for="cod in pessoa.modalidadesLista"
                  :key="cod"
                  size="x-small"
                  color="primary"
                  variant="tonal"
                  class="font-weight-bold"
                >
                  {{ nomeModalidade(cod) }}
                </v-chip>
                <span
                  v-if="pessoa.modalidadesLista.length === 0"
                  class="text-caption text-medium-emphasis"
                >
                  Nenhum registrado
                </span>
              </div>
            </td>

            <td v-if="acampaStore.edicaoAtiva" class="text-center">
              <v-tooltip :text="pessoa.elegibilidade.motivo" location="top">
                <template #activator="{ props }">
                  <v-chip
                    v-bind="props"
                    size="x-small"
                    :color="pessoa.elegibilidade.apto ? 'success' : 'warning'"
                    variant="tonal"
                    class="font-weight-bold"
                  >
                    {{ pessoa.elegibilidade.apto ? "Apto" : "Restrição" }}
                  </v-chip>
                </template>
              </v-tooltip>
            </td>

            <td class="text-center">
              <div class="text-caption">
                <strong>{{ pessoa.resumoHistorico.totalComoServo }}</strong> serv. •
                <strong>{{ pessoa.resumoHistorico.totalComoCampista }}</strong> camp.
              </div>
            </td>

            <td class="text-center">
              <v-btn
                icon="mdi-card-account-details-outline"
                size="small"
                variant="text"
                color="secondary"
                title="Abrir Passaporte Completo"
                @click="abrirPassaporte(pessoa)"
              />
              <v-btn
                icon="mdi-pencil"
                size="small"
                variant="text"
                color="primary"
                title="Editar Ficha"
                @click="abrirModalPessoa(pessoa)"
              />
              <v-btn
                v-if="acampaStore.edicaoAtiva && !acampaStore.edicaoAtivaEncerrada"
                icon="mdi-account-arrow-right"
                size="small"
                variant="text"
                :color="pessoa.jaAlocadoNaEdicao ? 'grey' : 'success'"
                :disabled="pessoa.jaAlocadoNaEdicao"
                :title="
                  pessoa.jaAlocadoNaEdicao ? 'Já está na edição ativa' : 'Alocar na edição ativa'
                "
                @click="abrirModalAlocar(pessoa)"
              />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- ==================== MODAL 1: PASSAPORTE COMPLETO ==================== -->
    <v-dialog v-model="dialogPassaporte" max-width="720">
      <v-card v-if="pessoaPassaporte" class="overflow-hidden">
        <div class="bg-secondary pa-5 text-white">
          <div class="d-flex justify-space-between align-start">
            <div>
              <div class="text-overline text-blue-lighten-3">PASSAPORTE ÚNICO DA PARÓQUIA</div>
              <h3 class="text-h6 font-weight-bold">
                {{ pessoaPassaporte.nomeCompleto }}
                <span v-if="pessoaPassaporte.apelido" class="text-body-1 font-weight-regular">
                  ({{ pessoaPassaporte.apelido }})
                </span>
              </h3>
              <div class="text-caption text-blue-lighten-4 mt-1">
                CPF: {{ pessoaPassaporte.cpf || "Não informado" }} • WhatsApp:
                {{ pessoaPassaporte.telefone || "Não informado" }} • Camiseta:
                {{ pessoaPassaporte.tamanhoCamiseta || "—" }}
              </div>
            </div>
            <v-btn
              icon="mdi-close"
              variant="text"
              color="white"
              @click="dialogPassaporte = false"
            />
          </div>
        </div>

        <v-card-text class="pa-5" style="max-height: 75vh; overflow-y: auto">
          <!-- Acampamentos Concluídos -->
          <div class="mb-4">
            <div class="text-caption font-weight-bold text-medium-emphasis mb-1">
              ACAMPAMENTOS CONCLUÍDOS
            </div>
            <div class="d-flex flex-wrap ga-1">
              <v-chip
                v-for="cod in normalizarModalidadesConcluidas(
                  pessoaPassaporte.modalidadesConcluidas || pessoaPassaporte.modalidadeConcluida,
                )"
                :key="cod"
                size="small"
                color="primary"
                variant="flat"
                class="font-weight-bold"
              >
                {{ nomeModalidade(cod) }}
              </v-chip>
              <span
                v-if="
                  normalizarModalidadesConcluidas(
                    pessoaPassaporte.modalidadesConcluidas || pessoaPassaporte.modalidadeConcluida,
                  ).length === 0
                "
                class="text-body-2 text-medium-emphasis"
              >
                Nenhum acampamento concluído registrado.
              </span>
            </div>
          </div>

          <!-- Resumo Numérico -->
          <v-row dense class="mb-4">
            <v-col cols="4">
              <v-card variant="outlined" class="pa-3 text-center bg-background">
                <div class="text-h6 font-weight-bold text-primary">
                  {{ historicoPassaporte.totalComoServo || 0 }}
                </div>
                <div class="text-caption text-medium-emphasis">Vezes como Servo</div>
              </v-card>
            </v-col>
            <v-col cols="4">
              <v-card variant="outlined" class="pa-3 text-center bg-background">
                <div class="text-h6 font-weight-bold text-secondary">
                  {{ historicoPassaporte.totalComoCampista || 0 }}
                </div>
                <div class="text-caption text-medium-emphasis">Vezes como Campista</div>
              </v-card>
            </v-col>
            <v-col cols="4">
              <v-card variant="outlined" class="pa-3 text-center bg-background">
                <div class="text-h6 font-weight-bold text-success">
                  {{ historicoPassaporte.totalCoordenacoes || 0 }}
                </div>
                <div class="text-caption text-medium-emphasis">Coordenações</div>
              </v-card>
            </v-col>
          </v-row>

          <!-- Dados Complementares & Saúde -->
          <v-alert
            v-if="pessoaPassaporte.restricoesMedicas"
            type="error"
            variant="tonal"
            density="compact"
            class="mb-4"
          >
            <strong>Alerta Médico / Restrições:</strong> {{ pessoaPassaporte.restricoesMedicas }}
          </v-alert>

          <v-row dense class="text-body-2 mb-4">
            <v-col cols="12" sm="6">
              <strong>Data de Nascimento:</strong> {{ pessoaPassaporte.dataNascimento || "—" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>E-mail:</strong> {{ pessoaPassaporte.email || "—" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Paróquia de Origem:</strong> {{ pessoaPassaporte.paroquiaOrigem || "—" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Emergência:</strong>
              {{ pessoaPassaporte.contatoEmergenciaNome || "—" }}
              <span v-if="pessoaPassaporte.contatoEmergenciaTelefone">
                ({{ pessoaPassaporte.contatoEmergenciaTelefone }})
              </span>
            </v-col>
            <v-col v-if="pessoaPassaporte.sacramentos?.length" cols="12">
              <strong>Sacramentos:</strong> {{ pessoaPassaporte.sacramentos.join(", ") }}
            </v-col>
            <v-col v-if="pessoaPassaporte.cursosSantoAndre?.length" cols="12">
              <strong>Cursos Escola de Santo André:</strong>
              {{ pessoaPassaporte.cursosSantoAndre.join(", ") }}
            </v-col>
          </v-row>

          <v-divider class="my-3" />

          <!-- Histórico Detalhado -->
          <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
            Histórico de Participações
          </div>

          <div
            v-if="
              !historicoPassaporte.comoServo?.length &&
              !historicoPassaporte.comoCampista?.length &&
              !historicoPassaporte.legadoEquipes?.length
            "
            class="text-caption text-medium-emphasis"
          >
            Nenhuma participação anterior registrada no sistema ainda.
          </div>

          <v-list v-else density="compact" class="border rounded">
            <v-list-item
              v-for="(item, idx) in historicoPassaporte.comoServo"
              :key="`servo-${idx}`"
              prepend-icon="mdi-account-hard-hat"
            >
              <v-list-item-title class="font-weight-medium">
                {{ item.edicaoNome || item.modalidade }} —
                {{ acampaStore.obterNomeEquipe(item.equipe) }}
              </v-list-item-title>
              <v-list-item-subtitle>
                Função: {{ item.funcao === "COORDENADOR" ? "Coordenador(a)" : "Servo(a)" }}
                <span v-if="item.ano"> • {{ item.ano }}</span>
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item
              v-for="(item, idx) in historicoPassaporte.comoCampista"
              :key="`camp-${idx}`"
              prepend-icon="mdi-tent"
            >
              <v-list-item-title class="font-weight-medium">
                Campista — {{ item.edicaoNome || item.modalidade }}
              </v-list-item-title>
              <v-list-item-subtitle>
                Concluiu o acampamento <span v-if="item.ano">({{ item.ano }})</span>
              </v-list-item-subtitle>
            </v-list-item>

            <v-list-item
              v-for="(item, idx) in historicoPassaporte.legadoEquipes"
              :key="`leg-${idx}`"
              prepend-icon="mdi-history"
            >
              <v-list-item-title class="font-weight-medium">
                {{ item.descricao || item }}
              </v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card-text>

        <v-divider />
        <v-card-actions class="pa-3 justify-end">
          <v-btn
            color="primary"
            variant="tonal"
            prepend-icon="mdi-pencil"
            @click="
              dialogPassaporte = false;
              abrirModalPessoa(pessoaPassaporte);
            "
          >
            Editar Ficha
          </v-btn>
          <v-btn variant="text" @click="dialogPassaporte = false">Fechar</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ==================== MODAL 2: CADASTRAR / EDITAR PESSOA ==================== -->
    <v-dialog v-model="dialogPessoa" max-width="760" persistent>
      <v-card class="pa-5">
        <v-card-title class="text-h6 font-weight-bold text-secondary px-0">
          {{ formPessoa.id ? "Editar Ficha no Banco Único" : "Cadastrar Pessoa no Banco Único" }}
        </v-card-title>

        <v-card-text class="px-0 pt-3" style="max-height: 75vh; overflow-y: auto">
          <v-form ref="formPessoaRef" @submit.prevent="salvarPessoa">
            <v-row dense>
              <v-col cols="12" sm="8">
                <v-text-field
                  v-model="formPessoa.nomeCompleto"
                  label="Nome Completo *"
                  :rules="[(v) => !!v?.trim() || 'Informe o nome completo']"
                  required
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-text-field v-model="formPessoa.apelido" label="Apelido / Como chamar" />
              </v-col>

              <v-col cols="12" sm="4">
                <v-text-field
                  v-model="formPessoa.cpf"
                  label="CPF *"
                  placeholder="000.000.000-00"
                  :rules="[(v) => !!v?.trim() || 'Informe o CPF']"
                  required
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-text-field
                  v-model="formPessoa.dataNascimento"
                  label="Data de Nascimento"
                  type="date"
                />
              </v-col>
              <v-col cols="12" sm="4">
                <v-select
                  v-model="formPessoa.tamanhoCamiseta"
                  :items="TAMANHOS_CAMISETA"
                  label="Tamanho Camiseta"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field v-model="formPessoa.telefone" label="WhatsApp / Telefone" />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field v-model="formPessoa.email" label="E-mail" type="email" />
              </v-col>

              <v-col cols="12">
                <v-text-field
                  v-model="formPessoa.paroquiaOrigem"
                  label="Paróquia / Comunidade de Origem"
                />
              </v-col>

              <v-col cols="12">
                <v-select
                  v-model="formPessoa.modalidadesConcluidas"
                  :items="acampaStore.modalidadesParoquiaAtiva"
                  item-title="label"
                  item-value="codigo"
                  label="Acampamentos Concluídos"
                  hint="Selecione todos os acampamentos que esta pessoa já concluiu"
                  persistent-hint
                  multiple
                  chips
                  closable-chips
                  class="mb-2"
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-select
                  v-model="formPessoa.sacramentos"
                  :items="SACRAMENTOS"
                  label="Sacramentos"
                  multiple
                  chips
                  closable-chips
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-select
                  v-model="formPessoa.cursosSantoAndre"
                  :items="CURSOS_SANTO_ANDRE"
                  label="Cursos Escola de Santo André"
                  multiple
                  chips
                  closable-chips
                />
              </v-col>

              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="formPessoa.contatoEmergenciaNome"
                  label="Nome Contato de Emergência"
                />
              </v-col>
              <v-col cols="12" sm="6">
                <v-text-field
                  v-model="formPessoa.contatoEmergenciaTelefone"
                  label="Telefone Emergência"
                />
              </v-col>

              <v-col cols="12">
                <v-textarea
                  v-model="formPessoa.restricoesMedicas"
                  label="Alergias, medicamentos ou restrições médicas"
                  rows="2"
                />
              </v-col>
            </v-row>
          </v-form>
        </v-card-text>

        <v-card-actions class="px-0 justify-end">
          <v-btn variant="text" :disabled="salvando" @click="dialogPessoa = false">
            Cancelar
          </v-btn>
          <v-btn color="primary" variant="flat" :loading="salvando" @click="salvarPessoa">
            Salvar no Banco Único
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- ==================== MODAL 3: ALOCAR NA EDIÇÃO ATIVA ==================== -->
    <v-dialog v-model="dialogAlocar" max-width="480">
      <v-card v-if="pessoaAlocar" class="pa-5">
        <v-card-title class="text-h6 font-weight-bold text-secondary px-0">
          Alocar em {{ acampaStore.edicaoAtiva?.nome }}
        </v-card-title>
        <p class="text-body-2 text-medium-emphasis mb-3">
          Servo: <strong>{{ pessoaAlocar.nomeCompleto }}</strong>
        </p>

        <v-alert
          v-if="!pessoaAlocar.elegibilidade?.apto"
          type="warning"
          variant="tonal"
          density="compact"
          class="mb-3"
        >
          {{ pessoaAlocar.elegibilidade?.motivo }}
        </v-alert>

        <v-select
          v-model="formAlocar.equipeAlocada"
          :items="acampaStore.equipes"
          item-title="nome"
          item-value="codigo"
          label="Equipe de Trabalho"
          clearable
          class="mb-2"
        />

        <v-select
          v-model="formAlocar.funcao"
          :items="[
            { title: 'Servo(a) de Equipe', value: 'SERVO' },
            { title: 'Coordenador(a) de Equipe', value: 'COORDENADOR' },
          ]"
          label="Função"
          class="mb-2"
        />

        <v-select
          v-model="formAlocar.statusPagamento"
          :items="[
            { title: 'Pendente', value: 'PENDENTE' },
            { title: 'Pago Integralmente', value: 'PAGO' },
            { title: 'Parcial', value: 'PARCIAL' },
            { title: 'Isento', value: 'ISENTO' },
          ]"
          label="Status da Taxa de Equipe"
        />

        <v-card-actions class="px-0 justify-end mt-3">
          <v-btn variant="text" :disabled="salvando" @click="dialogAlocar = false">Cancelar</v-btn>
          <v-btn color="success" variant="flat" :loading="salvando" @click="confirmarAlocacao">
            Confirmar Alocação
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="primary" timeout="3500">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import {
  TAMANHOS_CAMISETA,
  SACRAMENTOS,
  CURSOS_SANTO_ANDRE,
  normalizarModalidadesConcluidas,
  validarElegibilidade,
} from "@/domain/regrasAcampamento";

const acampaStore = useAcampamentoStore();

const busca = ref("");
const filtroModalidade = ref(null);
const filtroElegibilidade = ref("TODOS");

const salvando = ref(false);
const snackbar = ref(false);
const textoSnackbar = ref("");

// ==================== LISTAGEM & FILTROS ====================

const idsJaAlocados = computed(
  () =>
    new Set(
      acampaStore.equipeEnriquecidaEdicaoAtiva.map((item) => item.pessoaId || item.pessoa?.id),
    ),
);

const pessoasEnriquecidas = computed(() => {
  const modalidadeAlvo = acampaStore.edicaoAtiva?.modalidade;
  const frentesParoquia = acampaStore.modalidadesParoquiaAtiva;

  return (acampaStore.pessoas || []).map((p) => {
    const modalidadesLista = normalizarModalidadesConcluidas(
      p.modalidadesConcluidas || p.modalidadeConcluida,
    );
    const elegibilidade = validarElegibilidade(modalidadesLista, modalidadeAlvo, frentesParoquia);
    const resumoHistorico = p.historicoCompleto || {
      totalComoCampista: 0,
      totalComoServo: 0,
      totalCoordenacoes: 0,
    };

    return {
      ...p,
      modalidadesLista,
      elegibilidade,
      resumoHistorico,
      jaAlocadoNaEdicao: idsJaAlocados.value.has(p.id),
    };
  });
});

const totalAptosEdicaoAtiva = computed(
  () => pessoasEnriquecidas.value.filter((p) => p.elegibilidade.apto).length,
);

const pessoasFiltradas = computed(() => {
  const termo = (busca.value || "").trim().toLowerCase();

  return pessoasEnriquecidas.value.filter((p) => {
    if (filtroModalidade.value && !p.modalidadesLista.includes(filtroModalidade.value)) {
      return false;
    }

    if (filtroElegibilidade.value === "APTOS" && !p.elegibilidade.apto) {
      return false;
    }
    if (filtroElegibilidade.value === "NAO_APTOS" && p.elegibilidade.apto) {
      return false;
    }

    if (!termo) return true;

    const alvoBusca = [p.nomeCompleto, p.apelido, p.cpf, p.telefone, p.email, p.paroquiaOrigem]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return alvoBusca.includes(termo);
  });
});

function nomeModalidade(codigo) {
  const enc = acampaStore.modalidadesParoquiaAtiva.find(
    (m) => String(m.codigo).toUpperCase() === String(codigo).toUpperCase(),
  );
  return enc ? enc.codigo : codigo;
}

// ==================== PASSAPORTE COMPLETO ====================

const dialogPassaporte = ref(false);
const pessoaPassaporte = ref(null);

const historicoPassaporte = computed(() => {
  if (!pessoaPassaporte.value) {
    return {
      comoCampista: [],
      comoServo: [],
      legadoEquipes: [],
      totalComoCampista: 0,
      totalComoServo: 0,
      totalCoordenacoes: 0,
    };
  }
  return acampaStore.obterHistoricoCompletoPessoa(pessoaPassaporte.value.id);
});

function abrirPassaporte(pessoa) {
  pessoaPassaporte.value = pessoa;
  dialogPassaporte.value = true;
}

// ==================== CADASTRO / EDIÇÃO NO BANCO ÚNICO ====================

const dialogPessoa = ref(false);
const formPessoaRef = ref(null);

const criarFormPessoaVazio = () => ({
  id: null,
  nomeCompleto: "",
  apelido: "",
  cpf: "",
  dataNascimento: "",
  telefone: "",
  email: "",
  paroquiaOrigem: acampaStore.paroquiaAtiva?.nome || "",
  tamanhoCamiseta: "M",
  modalidadesConcluidas: [],
  sacramentos: [],
  cursosSantoAndre: [],
  contatoEmergenciaNome: "",
  contatoEmergenciaTelefone: "",
  restricoesMedicas: "",
});

const formPessoa = ref(criarFormPessoaVazio());

function abrirModalPessoa(pessoa = null) {
  if (pessoa) {
    formPessoa.value = {
      id: pessoa.id,
      nomeCompleto: pessoa.nomeCompleto || "",
      apelido: pessoa.apelido || "",
      cpf: pessoa.cpf || "",
      dataNascimento: pessoa.dataNascimento || "",
      telefone: pessoa.telefone || "",
      email: pessoa.email || "",
      paroquiaOrigem: pessoa.paroquiaOrigem || "",
      tamanhoCamiseta: pessoa.tamanhoCamiseta || "M",
      modalidadesConcluidas: normalizarModalidadesConcluidas(
        pessoa.modalidadesConcluidas || pessoa.modalidadeConcluida,
      ),
      sacramentos: [...(pessoa.sacramentos || [])],
      cursosSantoAndre: [...(pessoa.cursosSantoAndre || [])],
      contatoEmergenciaNome: pessoa.contatoEmergenciaNome || "",
      contatoEmergenciaTelefone: pessoa.contatoEmergenciaTelefone || "",
      restricoesMedicas: pessoa.restricoesMedicas || "",
    };
  } else {
    formPessoa.value = criarFormPessoaVazio();
  }
  dialogPessoa.value = true;
}

async function salvarPessoa() {
  const { valid } = await formPessoaRef.value.validate();
  if (!valid) return;

  salvando.value = true;
  try {
    await acampaStore.salvarPessoaNoBancoUnico({
      ...formPessoa.value,
      modalidadeConcluida: formPessoa.value.modalidadesConcluidas[0] || null,
    });
    dialogPessoa.value = false;
    textoSnackbar.value = "Ficha salva no Banco Único da Paróquia!";
    snackbar.value = true;
  } catch (err) {
    textoSnackbar.value = err.message || "Erro ao salvar cadastro.";
    snackbar.value = true;
  } finally {
    salvando.value = false;
  }
}

// ==================== ALOCAÇÃO RÁPIDA NA EDIÇÃO ATIVA ====================

const dialogAlocar = ref(false);
const pessoaAlocar = ref(null);
const formAlocar = ref({
  equipeAlocada: null,
  funcao: "SERVO",
  statusPagamento: "PENDENTE",
});

function abrirModalAlocar(pessoa) {
  pessoaAlocar.value = pessoa;
  formAlocar.value = {
    equipeAlocada: null,
    funcao: "SERVO",
    statusPagamento: "PENDENTE",
  };
  dialogAlocar.value = true;
}

async function confirmarAlocacao() {
  if (!pessoaAlocar.value || !acampaStore.edicaoAtiva) return;

  salvando.value = true;
  try {
    await acampaStore.alocarServoNaEdicao({
      edicaoId: acampaStore.edicaoAtiva.id,
      pessoaId: pessoaAlocar.value.id,
      equipeAlocada: formAlocar.value.equipeAlocada,
      funcao: formAlocar.value.funcao,
      statusPagamento: formAlocar.value.statusPagamento,
    });
    dialogAlocar.value = false;
    textoSnackbar.value = `${pessoaAlocar.value.nomeCompleto} alocado(a) na edição ativa!`;
    snackbar.value = true;
  } catch (err) {
    textoSnackbar.value = err.message || "Erro ao alocar servo.";
    snackbar.value = true;
  } finally {
    salvando.value = false;
  }
}
</script>
