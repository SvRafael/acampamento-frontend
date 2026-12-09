<template>
  <div>
    <!-- Cabeçalho (oculto na impressão) -->
    <v-row class="mb-4 no-print" align="center">
      <v-col cols="12" md="7">
        <h2 class="text-h5 font-weight-bold text-secondary">Central de Relatórios & Exportação</h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Exporte planilhas para Excel (.csv) ou gere versões limpas para impressão e PDF da edição
          ativa.
        </p>
      </v-col>

      <v-col cols="12" md="5" class="d-flex flex-wrap justify-md-end ga-2">
        <v-btn
          color="success"
          variant="flat"
          prepend-icon="mdi-microsoft-excel"
          :disabled="!acampaStore.edicaoAtiva"
          @click="baixarExcel"
        >
          Exportar Excel (.CSV)
        </v-btn>

        <v-btn
          color="primary"
          variant="flat"
          prepend-icon="mdi-printer"
          :disabled="!acampaStore.edicaoAtiva"
          @click="imprimirPdf"
        >
          Imprimir / Salvar PDF
        </v-btn>
      </v-col>
    </v-row>

    <v-alert v-if="!acampaStore.edicaoAtiva" type="warning" variant="tonal" class="no-print">
      Nenhuma edição ativa selecionada para gerar relatórios.
    </v-alert>

    <template v-else>
      <!-- Controles de Seleção do Relatório (ocultos na impressão) -->
      <v-card class="pa-4 mb-5 no-print">
        <v-row align="center">
          <v-col cols="12" md="6">
            <v-select
              v-model="tipoRelatorio"
              :items="tiposRelatorio"
              item-title="titulo"
              item-value="codigo"
              label="Selecione o Relatório *"
              prepend-inner-icon="mdi-file-document-outline"
              hide-details
            />
          </v-col>

          <!-- Seletor específico quando escolher "EQUIPE_INDIVIDUAL" -->
          <v-col v-if="tipoRelatorio === 'EQUIPE_INDIVIDUAL'" cols="12" md="6">
            <v-select
              v-model="equipeSelecionadaCodigo"
              :items="opcoesEquipesDivisao"
              item-title="nome"
              item-value="codigo"
              label="Qual Equipe deseja imprimir / exportar? *"
              prepend-inner-icon="mdi-account-group"
              hide-details
            />
          </v-col>

          <!-- Filtro opcional para Campistas -->
          <v-col v-if="tipoRelatorio === 'CAMPISTAS'" cols="12" md="6">
            <v-select
              v-model="filtroCampistas"
              :items="[
                { title: 'Todos os Campistas Inscritos', value: 'TODOS' },
                { title: 'Apenas Pagamento Pendente / Parcial', value: 'PENDENTES' },
                { title: 'Apenas com Alerta Médico', value: 'MEDICO' },
                { title: 'Apenas Não Autorizados para Imagem', value: 'SEM_IMAGEM' },
              ]"
              label="Filtrar Campistas"
              hide-details
            />
          </v-col>

          <!-- Filtro opcional para Toda a Equipe -->
          <v-col v-if="tipoRelatorio === 'EQUIPE_GERAL'" cols="12" md="6">
            <v-select
              v-model="filtroEquipeGeral"
              :items="[
                { title: 'Todos os Servos Inscritos na Edição', value: 'TODOS' },
                { title: 'Apenas Servos já Alocados em Equipes', value: 'ALOCADOS' },
                { title: 'Apenas Coordenadores de Equipe', value: 'COORDENADORES' },
                { title: 'Apenas Taxa / Camiseta Pendente ou Parcial', value: 'PENDENTES' },
              ]"
              label="Filtrar Equipe"
              hide-details
            />
          </v-col>
        </v-row>
      </v-card>

      <!-- ==================== FOLHA DE PRÉ-VISUALIZAÇÃO / IMPRESSÃO A4 ==================== -->
      <v-card class="pa-6 area-impressao" elevation="2">
        <!-- Cabeçalho Institucional do Documento -->
        <div class="d-flex justify-space-between align-start pb-4 mb-4 border-b">
          <div>
            <div class="text-caption font-weight-bold text-primary text-uppercase">
              {{ acampaStore.paroquiaAtiva?.nome }} • {{ acampaStore.paroquiaAtiva?.cidade }}
            </div>
            <h3 class="text-h6 font-weight-bold text-secondary mt-1">
              {{ tituloDocumentoAtual }}
            </h3>
            <div class="text-caption text-medium-emphasis">
              Edição: <strong>{{ acampaStore.edicaoAtiva.nome }}</strong> ({{
                acampaStore.edicaoAtiva.modalidade
              }})
              <span v-if="acampaStore.edicaoAtiva.localEvento">
                • Local: {{ acampaStore.edicaoAtiva.localEvento }}
              </span>
            </div>
          </div>

          <div class="text-right text-caption text-medium-emphasis">
            <div>Emitido em: {{ dataEmissaoAtual }}</div>
            <div class="font-weight-bold text-secondary mt-1">
              Total de registros: {{ totalRegistrosAtual }}
            </div>
          </div>
        </div>

        <!-- 1. RELATÓRIO DE CAMPISTAS -->
        <v-table v-if="tipoRelatorio === 'CAMPISTAS'" density="compact" class="border">
          <thead>
            <tr class="bg-secondary">
              <th class="text-white" style="width: 50px">#</th>
              <th class="text-white">Nome do Campista</th>
              <th class="text-white">Nascimento</th>
              <th class="text-white">Responsável / Contato</th>
              <th class="text-white text-center">Camiseta</th>
              <th class="text-white text-center">Imagem</th>
              <th class="text-white text-center">Taxa</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="dadosCampistas.length === 0">
              <td colspan="7" class="text-center py-6 text-medium-emphasis">
                Nenhum campista encontrado para o filtro selecionado.
              </td>
            </tr>
            <tr v-for="c in dadosCampistas" :key="c.id">
              <td class="font-weight-bold">{{ c.numeroInscricao }}</td>
              <td>
                <div class="font-weight-bold text-secondary">{{ c.nomeCompleto }}</div>
                <div v-if="c.possuiAlertaMedico" class="text-caption text-error font-weight-bold">
                  Alerta Médico: {{ c.descricaoMedica }}
                </div>
              </td>
              <td class="text-caption">{{ formatarData(c.dataNascimento) }}</td>
              <td class="text-caption">
                <div>{{ c.responsavelNome }}</div>
                <div>{{ c.telefoneResponsavel }}</div>
              </td>
              <td class="text-center font-weight-bold">{{ c.tamanhoCamiseta || "-" }}</td>
              <td class="text-center text-caption">
                {{ c.usoImagemAceito ? "Sim" : "NÃO" }}
              </td>
              <td class="text-center text-caption font-weight-bold">
                {{ c.statusPagamento }} (R$ {{ Number(c.valorPago || 0).toFixed(2) }})
              </td>
            </tr>
          </tbody>
        </v-table>

        <!-- 2. RELATÓRIO DE TODA A EQUIPE DE TRABALHO -->
        <v-table v-if="tipoRelatorio === 'EQUIPE_GERAL'" density="compact" class="border">
          <thead>
            <tr class="bg-secondary">
              <th class="text-white">Equipe</th>
              <th class="text-white">Nome do Servo</th>
              <th class="text-white text-center">Função</th>
              <th class="text-white text-center">Camisetas</th>
              <th class="text-white">WhatsApp</th>
              <th class="text-white text-center">Faltas</th>
              <th class="text-white text-center">Taxa & Camisetas</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="dadosEquipeGeral.length === 0">
              <td colspan="7" class="text-center py-6 text-medium-emphasis">
                Nenhum servo encontrado para o filtro selecionado.
              </td>
            </tr>
            <tr v-for="m in dadosEquipeGeral" :key="m.id">
              <td class="font-weight-bold text-primary text-caption">
                {{ nomeEquipe(m.equipeAlocada) }}
              </td>
              <td>
                <div class="font-weight-bold text-secondary">{{ m.pessoa.nomeCompleto }}</div>
                <div class="text-caption text-medium-emphasis">
                  Fez: {{ resumoCaminhada(m.pessoa) }}
                  <span v-if="m.pessoa.talentos"> • {{ m.pessoa.talentos }}</span>
                </div>
              </td>
              <td class="text-center text-caption font-weight-bold">
                {{ m.funcao === "COORDENADOR" ? "COORDENADOR" : "Servo" }}
              </td>
              <td class="text-center text-caption">
                <div>
                  <strong>Tema:</strong>
                  {{ comprouCamiseta(m.tamanhoCamisetaTema) ? m.tamanhoCamisetaTema : "Não" }}
                </div>
                <div>
                  <strong>Servir:</strong>
                  {{ comprouCamiseta(m.tamanhoCamisetaServir) ? m.tamanhoCamisetaServir : "Não" }}
                </div>
              </td>
              <td class="text-caption">{{ m.pessoa.whatsapp || "-" }}</td>
              <td class="text-center text-caption">{{ m.faltasNaoJustificadas }}</td>
              <td class="text-center text-caption font-weight-bold">
                {{ m.statusPagamento }}
                <div>
                  R$ {{ Number(m.valorPago || 0).toFixed(2) }} / R$
                  {{ Number(m.valorTotalDevido || 0).toFixed(2) }}
                </div>
              </td>
            </tr>
          </tbody>
        </v-table>

        <!-- 3. RELATÓRIO DE EQUIPE POR DIVISÃO INDIVIDUAL (EX: APENAS ANJOS, APENAS MANUTENÇÃO) -->
        <div v-if="tipoRelatorio === 'EQUIPE_INDIVIDUAL'">
          <v-row dense class="mb-4">
            <v-col cols="4" sm="3">
              <v-card variant="outlined" class="pa-2 text-center bg-background">
                <div class="text-caption">Total na Equipe</div>
                <strong class="text-secondary">{{ dadosEquipeIndividual.length }}</strong>
              </v-card>
            </v-col>
            <v-col cols="4" sm="3">
              <v-card variant="outlined" class="pa-2 text-center bg-background">
                <div class="text-caption">Homens / Mulheres</div>
                <strong class="text-secondary">
                  {{ dadosEquipeIndividual.filter((m) => m.pessoa.sexo === "M").length }}M /
                  {{ dadosEquipeIndividual.filter((m) => m.pessoa.sexo === "F").length }}F
                </strong>
              </v-card>
            </v-col>
            <v-col cols="4" sm="3">
              <v-card variant="outlined" class="pa-2 text-center bg-background">
                <div class="text-caption">1º Servir</div>
                <strong class="text-primary">
                  {{
                    dadosEquipeIndividual.filter((m) => !(m.pessoa.historicoEquipes || []).length)
                      .length
                  }}
                </strong>
              </v-card>
            </v-col>
          </v-row>

          <v-table density="compact" class="border">
            <thead>
              <tr class="bg-secondary">
                <th class="text-white" style="width: 45px">#</th>
                <th class="text-white">Nome Completo</th>
                <th class="text-white text-center">Função</th>
                <th class="text-white text-center">Camisetas</th>
                <th class="text-white">WhatsApp</th>
                <th class="text-white">Talentos / Observações</th>
                <th class="text-white">Saúde / Alergias</th>
                <th class="text-white text-center" style="width: 80px">Check</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="dadosEquipeIndividual.length === 0">
                <td colspan="8" class="text-center py-6 text-medium-emphasis">
                  Nenhum servo alocado nesta equipe até o momento.
                </td>
              </tr>
              <tr v-for="(m, idx) in dadosEquipeIndividual" :key="m.id">
                <td class="text-caption">{{ idx + 1 }}</td>
                <td>
                  <div class="font-weight-bold text-secondary">{{ m.pessoa.nomeCompleto }}</div>
                  <div class="text-caption text-medium-emphasis">
                    Fez: {{ resumoCaminhada(m.pessoa) }}
                  </div>
                </td>
                <td class="text-center text-caption font-weight-bold">
                  {{ m.funcao === "COORDENADOR" ? "COORDENADOR" : "Servo" }}
                </td>
                <td class="text-center text-caption">
                  <div>
                    <strong>Tema:</strong>
                    {{ comprouCamiseta(m.tamanhoCamisetaTema) ? m.tamanhoCamisetaTema : "Não" }}
                  </div>
                  <div>
                    <strong>Servir:</strong>
                    {{ comprouCamiseta(m.tamanhoCamisetaServir) ? m.tamanhoCamisetaServir : "Não" }}
                  </div>
                </td>
                <td class="text-caption">{{ m.pessoa.whatsapp || "-" }}</td>
                <td class="text-caption">{{ m.pessoa.talentos || "-" }}</td>
                <td class="text-caption">
                  <span v-if="m.pessoa.tipoSanguineo">Sangue {{ m.pessoa.tipoSanguineo }} • </span>
                  <span>{{ m.pessoa.alergias || "Nenhuma" }}</span>
                </td>
                <td class="text-center text-caption">[ &nbsp;&nbsp; ]</td>
              </tr>
            </tbody>
          </v-table>
        </div>

        <!-- 4. FICHA DA ENFERMARIA & SAÚDE (LGPD) -->
        <v-table v-if="tipoRelatorio === 'ENFERMARIA'" density="compact" class="border">
          <thead>
            <tr class="bg-secondary">
              <th class="text-white">Grupo</th>
              <th class="text-white">Nome</th>
              <th class="text-white text-center">Sangue</th>
              <th class="text-white">Alergias / Descrição Clínica</th>
              <th class="text-white">Medicação Contínua & Horários</th>
              <th class="text-white">Contato Emergência</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="dadosEnfermaria.length === 0">
              <td colspan="6" class="text-center py-6 text-medium-emphasis">
                Nenhum alerta médico ou medicação contínua registrada nesta edição.
              </td>
            </tr>
            <tr v-for="item in dadosEnfermaria" :key="item.id">
              <td class="text-caption font-weight-bold">{{ item.grupo }}</td>
              <td class="font-weight-bold text-secondary">{{ item.nome }}</td>
              <td class="text-center text-caption font-weight-bold text-error">
                {{ item.tipoSanguineo || "-" }}
              </td>
              <td class="text-caption">{{ item.alergias }}</td>
              <td class="text-caption">{{ item.medicamentos }}</td>
              <td class="text-caption">{{ item.contato }}</td>
            </tr>
          </tbody>
        </v-table>

        <!-- 5. GRADE DE CAMISETAS (MALHARIA) -->
        <div v-if="tipoRelatorio === 'CAMISETAS'">
          <v-table density="comfortable" class="border" style="max-width: 820px">
            <thead>
              <tr class="bg-secondary">
                <th class="text-white">Tamanho</th>
                <th class="text-white text-center">Campistas</th>
                <th class="text-white text-center">Equipe (Camiseta Tema)</th>
                <th class="text-white text-center">Equipe (Camiseta Servir)</th>
                <th class="text-white text-center">Total Geral</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="linha in dadosGradeCamisetas" :key="linha.tamanho">
                <td class="font-weight-bold text-secondary">{{ linha.tamanho }}</td>
                <td class="text-center">{{ linha.campistas }}</td>
                <td class="text-center">{{ linha.equipeTema }}</td>
                <td class="text-center">{{ linha.equipeServir }}</td>
                <td class="text-center font-weight-bold text-primary">{{ linha.total }}</td>
              </tr>
              <tr class="bg-background font-weight-bold">
                <td>TOTAL A PRODUZIR</td>
                <td class="text-center">
                  {{ dadosGradeCamisetas.reduce((acc, l) => acc + l.campistas, 0) }}
                </td>
                <td class="text-center">
                  {{ dadosGradeCamisetas.reduce((acc, l) => acc + l.equipeTema, 0) }}
                </td>
                <td class="text-center">
                  {{ dadosGradeCamisetas.reduce((acc, l) => acc + l.equipeServir, 0) }}
                </td>
                <td class="text-center text-primary">
                  {{ dadosGradeCamisetas.reduce((acc, l) => acc + l.total, 0) }}
                </td>
              </tr>
            </tbody>
          </v-table>

          <div class="text-caption text-medium-emphasis mt-3">
            Conferência da Equipe ({{ acampaStore.equipeEnriquecidaEdicaoAtiva.length }} servos
            inscritos): <strong>{{ servosSemCamisetaTema }}</strong> optaram por não comprar a
            Camiseta Tema e <strong>{{ servosSemCamisetaServir }}</strong> optaram por não comprar a
            Camiseta do Servir.
          </div>
        </div>
      </v-card>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useAcampamentoStore } from "@/stores/acampamentoStore";
import { EQUIPES_14, TAMANHOS_CAMISETA, comprouCamiseta } from "@/domain/regrasAcampamento";
import { exportarCsvExcel } from "@/utils/validadores";

const acampaStore = useAcampamentoStore();

const tiposRelatorio = [
  {
    codigo: "EQUIPE_INDIVIDUAL",
    titulo: "Equipe por Divisão Individual (Ex: Apenas Anjos, Manutenção...)",
  },
  { codigo: "EQUIPE_GERAL", titulo: "Toda a Equipe de Trabalho (Lista Geral de Servos)" },
  { codigo: "CAMPISTAS", titulo: "Campistas Inscritos (Lista Completa)" },
  { codigo: "ENFERMARIA", titulo: "Ficha da Enfermaria & Saúde (Alergias e Remédios)" },
  { codigo: "CAMISETAS", titulo: "Grade de Camisetas por Tamanho (Malharia)" },
];

const tipoRelatorio = ref("EQUIPE_INDIVIDUAL");
const equipeSelecionadaCodigo = ref(null);
const filtroCampistas = ref("TODOS");
const filtroEquipeGeral = ref("TODOS");

const opcoesEquipesDivisao = computed(() => [
  ...acampaStore.equipesFrenteAtiva.map((e) => ({
    codigo: e.codigo,
    nome: `Equipe: ${e.nome}`,
  })),
  { codigo: "SEM_EQUIPE", nome: "Aguardando Divisão (Sem Equipe)" },
]);

watch(
  () => acampaStore.equipesFrenteAtiva,
  (lista) => {
    if (lista.length > 0 && !equipeSelecionadaCodigo.value) {
      equipeSelecionadaCodigo.value = lista[0].codigo;
    }
  },
  { immediate: true },
);

function nomeEquipe(codigo) {
  if (!codigo || codigo === "SEM_EQUIPE") return "Aguardando Divisão";
  const custom = acampaStore.equipesFrenteAtiva.find((e) => e.codigo === codigo);
  if (custom) return custom.nome;
  return EQUIPES_14.find((e) => e.codigo === codigo)?.nome || codigo;
}

function resumoCaminhada(pessoa) {
  if (Array.isArray(pessoa?.modalidadesConcluidas) && pessoa.modalidadesConcluidas.length > 0) {
    return pessoa.modalidadesConcluidas.join(", ");
  }
  return pessoa?.modalidadeNivelMaximo || "-";
}

function formatarData(iso) {
  if (!iso || !iso.includes("-")) return iso || "-";
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

const dataEmissaoAtual = computed(() =>
  new Date().toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }),
);

// ==================== DADOS PROCESSADOS POR RELATÓRIO ====================

const dadosCampistas = computed(() => {
  return acampaStore.campistasEdicaoAtiva.filter((c) => {
    if (filtroCampistas.value === "PENDENTES" && c.statusPagamento === "PAGO") return false;
    if (filtroCampistas.value === "MEDICO" && !c.possuiAlertaMedico) return false;
    if (filtroCampistas.value === "SEM_IMAGEM" && c.usoImagemAceito) return false;
    return true;
  });
});

const dadosEquipeGeral = computed(() => {
  return acampaStore.equipeEnriquecidaEdicaoAtiva
    .filter((m) => {
      if (filtroEquipeGeral.value === "ALOCADOS" && !m.equipeAlocada) return false;
      if (filtroEquipeGeral.value === "COORDENADORES" && m.funcao !== "COORDENADOR") return false;
      if (filtroEquipeGeral.value === "PENDENTES" && m.statusPagamento === "PAGO") return false;
      return true;
    })
    .slice()
    .sort((a, b) => {
      const eqA = nomeEquipe(a.equipeAlocada);
      const eqB = nomeEquipe(b.equipeAlocada);
      if (eqA !== eqB) return eqA.localeCompare(eqB);
      if (a.funcao === "COORDENADOR" && b.funcao !== "COORDENADOR") return -1;
      if (a.funcao !== "COORDENADOR" && b.funcao === "COORDENADOR") return 1;
      return (a.pessoa.nomeCompleto || "").localeCompare(b.pessoa.nomeCompleto || "");
    });
});

const dadosEquipeIndividual = computed(() => {
  return acampaStore.equipeEnriquecidaEdicaoAtiva
    .filter((m) => {
      if (equipeSelecionadaCodigo.value === "SEM_EQUIPE") return !m.equipeAlocada;
      return m.equipeAlocada === equipeSelecionadaCodigo.value;
    })
    .slice()
    .sort((a, b) => {
      if (a.funcao === "COORDENADOR" && b.funcao !== "COORDENADOR") return -1;
      if (a.funcao !== "COORDENADOR" && b.funcao === "COORDENADOR") return 1;
      return (a.pessoa.nomeCompleto || "").localeCompare(b.pessoa.nomeCompleto || "");
    });
});

const dadosEnfermaria = computed(() => {
  const lista = [];

  acampaStore.campistasEdicaoAtiva.forEach((c) => {
    const meds = (c.medicamentosContinuos || [])
      .map(
        (med) =>
          `${med.nome} (${[med.manha && `M:${med.manha}`, med.tarde && `T:${med.tarde}`, med.noite && `N:${med.noite}`].filter(Boolean).join(" ")})`,
      )
      .join(" | ");

    if (c.possuiAlertaMedico || meds) {
      lista.push({
        id: `enf-cmp-${c.id}`,
        grupo: `Campista #${c.numeroInscricao}`,
        nome: c.nomeCompleto,
        tipoSanguineo: "-",
        alergias: c.descricaoMedica || "Alerta médico sinalizado",
        medicamentos: meds || "Nenhum contínuo",
        contato: `${c.responsavelNome} (${c.telefoneResponsavel})`,
      });
    }
  });

  acampaStore.equipeEnriquecidaEdicaoAtiva.forEach((m) => {
    const alergia = (m.pessoa.alergias || "").trim();
    const temAlergia = alergia && !["nenhuma", "não", "nao", "-"].includes(alergia.toLowerCase());

    if (temAlergia) {
      lista.push({
        id: `enf-srv-${m.id}`,
        grupo: `Equipe (${nomeEquipe(m.equipeAlocada)})`,
        nome: m.pessoa.nomeCompleto,
        tipoSanguineo: m.pessoa.tipoSanguineo || "-",
        alergias: alergia,
        medicamentos: "-",
        contato: m.pessoa.whatsapp || "-",
      });
    }
  });

  return lista;
});

const dadosGradeCamisetas = computed(() => {
  const tamanhos = [...TAMANHOS_CAMISETA, "Não Inf."];
  return tamanhos.map((tam) => {
    const qtdCampistas = acampaStore.campistasEdicaoAtiva.filter(
      (c) => (c.tamanhoCamiseta || "Não Inf.") === tam,
    ).length;

    const qtdEquipeTema = acampaStore.equipeEnriquecidaEdicaoAtiva.filter(
      (m) => comprouCamiseta(m.tamanhoCamisetaTema) && m.tamanhoCamisetaTema === tam,
    ).length;

    const qtdEquipeServir = acampaStore.equipeEnriquecidaEdicaoAtiva.filter(
      (m) => comprouCamiseta(m.tamanhoCamisetaServir) && m.tamanhoCamisetaServir === tam,
    ).length;

    return {
      tamanho: tam,
      campistas: qtdCampistas,
      equipeTema: qtdEquipeTema,
      equipeServir: qtdEquipeServir,
      total: qtdCampistas + qtdEquipeTema + qtdEquipeServir,
    };
  });
});

const servosSemCamisetaTema = computed(
  () =>
    acampaStore.equipeEnriquecidaEdicaoAtiva.filter((m) => !comprouCamiseta(m.tamanhoCamisetaTema))
      .length,
);

const servosSemCamisetaServir = computed(
  () =>
    acampaStore.equipeEnriquecidaEdicaoAtiva.filter(
      (m) => !comprouCamiseta(m.tamanhoCamisetaServir),
    ).length,
);

const tituloDocumentoAtual = computed(() => {
  if (tipoRelatorio.value === "EQUIPE_INDIVIDUAL") {
    return `Relação de Servos — ${nomeEquipe(equipeSelecionadaCodigo.value)}`;
  }
  return tiposRelatorio.find((t) => t.codigo === tipoRelatorio.value)?.titulo || "Relatório";
});

const totalRegistrosAtual = computed(() => {
  if (tipoRelatorio.value === "CAMPISTAS") return dadosCampistas.value.length;
  if (tipoRelatorio.value === "EQUIPE_GERAL") return dadosEquipeGeral.value.length;
  if (tipoRelatorio.value === "EQUIPE_INDIVIDUAL") return dadosEquipeIndividual.value.length;
  if (tipoRelatorio.value === "ENFERMARIA") return dadosEnfermaria.value.length;
  return acampaStore.campistasEdicaoAtiva.length + acampaStore.equipeEnriquecidaEdicaoAtiva.length;
});

// ==================== AÇÕES: IMPRIMIR PDF & EXPORTAR EXCEL ====================

function imprimirPdf() {
  window.print();
}

function baixarExcel() {
  const slugEdicao = (acampaStore.edicaoAtiva?.nome || "edicao")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "_");

  if (tipoRelatorio.value === "CAMPISTAS") {
    exportarCsvExcel(
      `campistas_${slugEdicao}`,
      [
        "Inscricao",
        "Nome Completo",
        "CPF",
        "Data Nascimento",
        "Sexo",
        "Responsavel",
        "Telefone Responsavel",
        "Camiseta",
        "Alerta Medico",
        "Descricao Medica",
        "Uso Imagem",
        "Status Pagamento",
        "Valor Pago (R$)",
      ],
      dadosCampistas.value.map((c) => [
        c.numeroInscricao,
        c.nomeCompleto,
        c.cpf,
        formatarData(c.dataNascimento),
        c.sexo,
        c.responsavelNome,
        c.telefoneResponsavel,
        c.tamanhoCamiseta,
        c.possuiAlertaMedico ? "SIM" : "NAO",
        c.descricaoMedica,
        c.usoImagemAceito ? "AUTORIZADO" : "NAO AUTORIZADO",
        c.statusPagamento,
        Number(c.valorPago || 0)
          .toFixed(2)
          .replace(".", ","),
      ]),
    );
    return;
  }

  if (tipoRelatorio.value === "EQUIPE_GERAL") {
    exportarCsvExcel(
      `equipe_geral_${slugEdicao}`,
      [
        "Equipe",
        "Funcao",
        "Nome Completo",
        "CPF",
        "Sexo",
        "WhatsApp",
        "Acampamento Concluido",
        "Camiseta Tema",
        "Camiseta Servir",
        "Talentos",
        "Faltas",
        "Uso Imagem",
        "Status Pagamento",
        "Total Devido (R$)",
        "Valor Pago (R$)",
      ],
      dadosEquipeGeral.value.map((m) => [
        nomeEquipe(m.equipeAlocada),
        m.funcao,
        m.pessoa.nomeCompleto,
        m.pessoa.cpf,
        m.pessoa.sexo,
        m.pessoa.whatsapp,
        resumoCaminhada(m.pessoa),
        comprouCamiseta(m.tamanhoCamisetaTema) ? m.tamanhoCamisetaTema : "NAO COMPROU",
        comprouCamiseta(m.tamanhoCamisetaServir) ? m.tamanhoCamisetaServir : "NAO COMPROU",
        m.pessoa.talentos,
        m.faltasNaoJustificadas,
        m.pessoa.usoImagemAceito ? "AUTORIZADO" : "NAO AUTORIZADO",
        m.statusPagamento,
        Number(m.valorTotalDevido || 0)
          .toFixed(2)
          .replace(".", ","),
        Number(m.valorPago || 0)
          .toFixed(2)
          .replace(".", ","),
      ]),
    );
    return;
  }

  if (tipoRelatorio.value === "EQUIPE_INDIVIDUAL") {
    const slugEq = nomeEquipe(equipeSelecionadaCodigo.value)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "_");
    exportarCsvExcel(
      `equipe_${slugEq}_${slugEdicao}`,
      [
        "Equipe",
        "Funcao",
        "Nome Completo",
        "CPF",
        "Sexo",
        "WhatsApp",
        "Acampamento Concluido",
        "Camiseta Tema",
        "Camiseta Servir",
        "Talentos",
        "Tipo Sanguineo",
        "Alergias",
        "Status Pagamento",
      ],
      dadosEquipeIndividual.value.map((m) => [
        nomeEquipe(m.equipeAlocada),
        m.funcao,
        m.pessoa.nomeCompleto,
        m.pessoa.cpf,
        m.pessoa.sexo,
        m.pessoa.whatsapp,
        resumoCaminhada(m.pessoa),
        comprouCamiseta(m.tamanhoCamisetaTema) ? m.tamanhoCamisetaTema : "NAO COMPROU",
        comprouCamiseta(m.tamanhoCamisetaServir) ? m.tamanhoCamisetaServir : "NAO COMPROU",
        m.pessoa.talentos,
        m.pessoa.tipoSanguineo,
        m.pessoa.alergias,
        m.statusPagamento,
      ]),
    );
    return;
  }

  if (tipoRelatorio.value === "ENFERMARIA") {
    exportarCsvExcel(
      `enfermaria_saude_${slugEdicao}`,
      [
        "Grupo",
        "Nome",
        "Tipo Sanguineo",
        "Alergias / Descricao",
        "Medicamentos Continuos",
        "Contato",
      ],
      dadosEnfermaria.value.map((item) => [
        item.grupo,
        item.nome,
        item.tipoSanguineo,
        item.alergias,
        item.medicamentos,
        item.contato,
      ]),
    );
    return;
  }

  if (tipoRelatorio.value === "CAMISETAS") {
    exportarCsvExcel(
      `grade_camisetas_${slugEdicao}`,
      ["Tamanho", "Campistas", "Equipe (Camiseta Tema)", "Equipe (Camiseta Servir)", "Total Geral"],
      dadosGradeCamisetas.value.map((l) => [
        l.tamanho,
        l.campistas,
        l.equipeTema,
        l.equipeServir,
        l.total,
      ]),
    );
  }
}
</script>

<style>
@media print {
  .v-navigation-drawer,
  .v-app-bar,
  .no-print {
    display: none !important;
  }

  .v-main {
    padding: 0 !important;
  }

  body,
  .v-application {
    background: #ffffff !important;
  }

  .area-impressao {
    box-shadow: none !important;
    border: none !important;
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }
}
</style>
