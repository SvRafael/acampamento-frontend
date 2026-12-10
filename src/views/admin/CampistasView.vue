<template>
  <div>
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="6">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Campistas & Saúde — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Controle de inscritos, alertas médicos (LGPD), autorização de imagem e cobrança de taxas.
        </p>
      </v-col>

      <v-col cols="12" md="6" class="d-flex flex-wrap justify-md-end ga-2">
        <v-btn
          color="secondary"
          variant="outlined"
          prepend-icon="mdi-qrcode"
          :disabled="!acampaStore.edicaoAtiva"
          @click="copiarLinkGeralPagamento"
        >
          Link Pagamento (Grupo)
        </v-btn>

        <v-btn
          color="primary"
          variant="tonal"
          prepend-icon="mdi-link-variant"
          :disabled="!acampaStore.edicaoAtiva"
          @click="copiarLinkInscricaoCampista"
        >
          Link Inscrição
        </v-btn>
      </v-col>
    </v-row>

    <!-- Filtros -->
    <v-card class="pa-4 mb-4">
      <v-row>
        <v-col cols="12" md="7">
          <v-text-field
            v-model="busca"
            label="Buscar campista por nome, CPF, responsável ou escola..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            clearable
          />
        </v-col>
        <v-col cols="12" md="5">
          <v-select
            v-model="filtroStatus"
            :items="[
              { title: 'Todos os Campistas', value: 'TODOS' },
              { title: 'Com Alerta Médico / Remédios', value: 'MEDICO' },
              { title: 'Pagamento Pendente / Parcial', value: 'PENDENTE' },
              { title: 'Não Autorizados para Imagem', value: 'SEM_IMAGEM' },
            ]"
            label="Filtrar Campistas"
            hide-details
          />
        </v-col>
      </v-row>
    </v-card>

    <!-- Tabela de Campistas -->
    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white" style="width: 60px">#</th>
            <th class="text-white">Campista / Responsável</th>
            <th class="text-white text-center">Camiseta</th>
            <th class="text-white">Saúde & Imagem (LGPD)</th>
            <th class="text-white text-center">Taxa</th>
            <th class="text-white text-center" style="width: 170px">Ações</th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="campistasFiltrados.length === 0">
            <td colspan="6" class="text-center py-6 text-medium-emphasis">
              Nenhum campista encontrado nesta edição.
            </td>
          </tr>

          <tr
            v-for="cmp in campistasFiltrados"
            :key="cmp.id"
            style="cursor: pointer"
            @click="abrirFichaCampista(cmp)"
          >
            <td class="font-weight-bold text-secondary">{{ cmp.numeroInscricao }}</td>

            <td>
              <div class="font-weight-bold text-secondary">{{ cmp.nomeCompleto }}</div>
              <div class="text-caption text-medium-emphasis">
                CPF: {{ cmp.cpf || "Não inf." }} • Resp.: {{ cmp.responsavelNome }} ({{
                  cmp.telefoneResponsavel
                }})
              </div>
            </td>

            <td class="text-center">
              <v-chip size="small" color="secondary" variant="outlined" class="font-weight-bold">
                {{ cmp.tamanhoCamiseta || "-" }}
              </v-chip>
            </td>

            <td>
              <div class="d-flex flex-wrap ga-1">
                <v-chip
                  v-if="temAlertaClinico(cmp)"
                  size="x-small"
                  color="error"
                  variant="flat"
                  prepend-icon="mdi-medical-bag"
                >
                  Alerta Médico
                </v-chip>
                <v-chip v-else size="x-small" color="success" variant="tonal">
                  Sem restrições
                </v-chip>

                <v-chip
                  v-if="(cmp.medicamentosContinuos || []).length > 0"
                  size="x-small"
                  color="primary"
                  variant="tonal"
                  prepend-icon="mdi-pill"
                >
                  {{ cmp.medicamentosContinuos.length }} remédio(s)
                </v-chip>

                <v-chip
                  size="x-small"
                  :color="cmp.usoImagemAceito ? 'info' : 'error'"
                  variant="tonal"
                  :prepend-icon="cmp.usoImagemAceito ? 'mdi-camera-check' : 'mdi-camera-off'"
                >
                  {{ cmp.usoImagemAceito ? "Imagem OK" : "Não divulgar imagem" }}
                </v-chip>
              </div>
            </td>

            <td class="text-center">
              <v-chip
                size="small"
                :color="
                  cmp.statusPagamento === 'PAGO'
                    ? 'success'
                    : cmp.statusPagamento === 'PARCIAL'
                      ? 'warning'
                      : 'error'
                "
                variant="flat"
                class="font-weight-bold"
              >
                R$ {{ Number(cmp.valorPago || 0).toFixed(2) }} /
                {{ Number(acampaStore.edicaoAtiva?.taxaCampista || 0).toFixed(2) }}
              </v-chip>
            </td>

            <td class="text-center" @click.stop>
              <v-btn
                v-if="
                  !acampaStore.edicaoAtivaEncerrada && cmp.statusPagamento !== 'PAGO' && cmp.cpf
                "
                size="small"
                color="success"
                variant="tonal"
                icon="mdi-cash-fast"
                title="Copiar link individual de pagamento (WhatsApp)"
                class="mr-1"
                @click="copiarLinkPagamentoCampista(cmp)"
              />

              <v-btn
                size="small"
                color="primary"
                variant="tonal"
                icon="mdi-eye"
                title="Ver ficha médica e pagamento"
                @click="abrirFichaCampista(cmp)"
              />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal Detalhes Médicos & Pagamento Manual -->
    <v-dialog v-model="dialogCampista" max-width="680" scrollable>
      <v-card v-if="campistaSelecionado" class="overflow-hidden">
        <div class="bg-secondary pa-4 text-white d-flex justify-space-between align-center">
          <div>
            <div class="text-overline text-blue-lighten-3">
              FICHA DO CAMPISTA #{{ campistaSelecionado.numeroInscricao }}
            </div>
            <h3 class="text-h6 font-weight-bold">{{ campistaSelecionado.nomeCompleto }}</h3>
          </div>
          <v-btn
            icon="mdi-close"
            size="small"
            variant="text"
            color="white"
            @click="dialogCampista = false"
          />
        </div>

        <v-card-text class="pa-5">
          <v-alert
            v-if="temAlertaClinico(campistaSelecionado)"
            type="error"
            variant="tonal"
            icon="mdi-medical-bag"
            class="mb-4"
          >
            <strong>Alerta Clínico / Alergias:</strong>
            {{
              campistaSelecionado.descricaoMedica ||
              "Sinalizado com restrição médica ou uso de medicação."
            }}
          </v-alert>

          <!-- Medicamentos e Protocolos SOS -->
          <div class="mb-4">
            <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
              Medicamentos & Protocolos SOS (Enfermaria)
            </div>

            <div v-if="medicamentosCampistaSelecionado.length > 0" class="d-flex flex-column ga-2">
              <v-card
                v-for="(med, idx) in medicamentosCampistaSelecionado"
                :key="`${med.nome}-${idx}`"
                variant="outlined"
                class="pa-3 bg-background"
                :style="
                  med.tipoUso === 'SOS'
                    ? 'border-left: 4px solid #DC2626 !important;'
                    : 'border-left: 4px solid #1E3A8A !important;'
                "
              >
                <div class="d-flex flex-wrap align-center ga-2">
                  <v-chip
                    size="x-small"
                    :color="med.tipoUso === 'SOS' ? 'error' : 'primary'"
                    variant="flat"
                    class="font-weight-bold"
                  >
                    {{ med.tipoUso === "SOS" ? "SOS / EMERGÊNCIA" : "HORÁRIO FIXO" }}
                  </v-chip>
                  <strong class="text-body-2 text-secondary">{{ med.nome }}</strong>
                </div>

                <div class="text-caption text-medium-emphasis mt-1">
                  <strong>{{ med.tipoUso === "SOS" ? "Quando usar:" : "Horário(s):" }}</strong>
                  {{ med.horario }}
                  <span v-if="med.observacao">
                    • <em>{{ med.observacao }}</em></span
                  >
                </div>
              </v-card>
            </div>

            <div v-else class="text-caption text-medium-emphasis">
              Nenhum medicamento contínuo ou protocolo SOS informado.
            </div>
          </div>

          <v-divider class="my-3" />

          <v-row dense class="text-body-2 mb-4">
            <v-col cols="12" sm="6">
              <strong>CPF:</strong> {{ campistaSelecionado.cpf || "Não informado" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Nascimento:</strong> {{ campistaSelecionado.dataNascimento || "-" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Pai:</strong> {{ campistaSelecionado.nomePai || "-" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Mãe:</strong> {{ campistaSelecionado.nomeMae || "-" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Responsável:</strong> {{ campistaSelecionado.responsavelNome }} (RG:
              {{ campistaSelecionado.responsavelRg }})
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Telefone Resp.:</strong> {{ campistaSelecionado.telefoneResponsavel }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Escola:</strong> {{ campistaSelecionado.escola || "-" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Familiar na Equipe:</strong>
              {{ campistaSelecionado.familiarTrabalhando || "Nenhum" }}
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Sacramentos:</strong>
              {{ (campistaSelecionado.sacramentos || []).join(", ") || "Nenhum informado" }}
              <span v-if="campistaSelecionado.fezMirim"> • Fez Mirim</span>
            </v-col>
            <v-col cols="12" sm="6">
              <strong>Direito de Imagem:</strong>
              {{ campistaSelecionado.usoImagemAceito ? "Autorizado" : "NÃO AUTORIZADO" }}
            </v-col>
          </v-row>

          <v-divider class="my-3" />

          <div class="text-subtitle-2 font-weight-bold text-primary mb-2">
            Baixa Manual de Pagamento (Secretaria / Dinheiro)
          </div>
          <v-row align="center">
            <v-col cols="12" sm="7">
              <v-text-field
                v-model.number="valorPagoEdit"
                label="Valor Total Pago (R$)"
                type="number"
                step="0.01"
                prefix="R$"
                :disabled="acampaStore.edicaoAtivaEncerrada"
                hide-details
              />
            </v-col>
            <v-col cols="12" sm="5">
              <v-btn
                v-if="!acampaStore.edicaoAtivaEncerrada"
                color="success"
                variant="tonal"
                block
                @click="valorPagoEdit = Number(acampaStore.edicaoAtiva?.taxaCampista || 0)"
              >
                Quitar Integral
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>

        <v-card-actions class="pa-4 justify-end">
          <v-btn variant="text" @click="dialogCampista = false">Fechar</v-btn>
          <v-btn
            v-if="!acampaStore.edicaoAtivaEncerrada"
            color="primary"
            variant="flat"
            @click="salvarPagamentoCampista"
          >
            Salvar Pagamento
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snackbar" color="primary" timeout="3000">
      {{ textoSnackbar }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useAcampamentoStore } from "@/stores/acampamentoStore";

const acampaStore = useAcampamentoStore();
const busca = ref("");
const filtroStatus = ref("TODOS");
const snackbar = ref(false);
const textoSnackbar = ref("");

function temAlertaClinico(cmp) {
  return Boolean(
    cmp?.possuiAlertaMedico ||
    cmp?.descricaoMedica?.trim() ||
    (cmp?.medicamentosContinuos || []).length > 0,
  );
}

const campistasFiltrados = computed(() => {
  const termo = (busca.value || "").toLowerCase().trim();

  return acampaStore.campistasEdicaoAtiva.filter((c) => {
    if (filtroStatus.value === "MEDICO" && !temAlertaClinico(c)) return false;
    if (filtroStatus.value === "PENDENTE" && c.statusPagamento === "PAGO") return false;
    if (filtroStatus.value === "SEM_IMAGEM" && c.usoImagemAceito) return false;

    if (termo) {
      const alvo = [c.nomeCompleto, c.cpf, c.responsavelNome, c.escola, c.descricaoMedica]
        .join(" ")
        .toLowerCase();
      if (!alvo.includes(termo)) return false;
    }
    return true;
  });
});

function copiarLinkInscricaoCampista() {
  const url = `${window.location.origin}/inscricao/campista/${acampaStore.edicaoAtiva?.id}`;
  navigator.clipboard.writeText(url);
  textoSnackbar.value = "Link público de inscrição de campista copiado!";
  snackbar.value = true;
}

function copiarLinkGeralPagamento() {
  const url = `${window.location.origin}/pagamento/${acampaStore.edicaoAtiva?.id}`;
  navigator.clipboard.writeText(url);
  textoSnackbar.value = "Link geral de pagamento (consulta por CPF) copiado!";
  snackbar.value = true;
}

function copiarLinkPagamentoCampista(cmp) {
  const url = `${window.location.origin}/pagamento/${acampaStore.edicaoAtiva?.id}?cpf=${encodeURIComponent(cmp.cpf)}`;
  navigator.clipboard.writeText(url);
  textoSnackbar.value = `Link de pagamento de ${cmp.nomeCompleto} copiado!`;
  snackbar.value = true;
}

const dialogCampista = ref(false);
const campistaSelecionado = ref(null);
const valorPagoEdit = ref(0);

const medicamentosCampistaSelecionado = computed(() => {
  const lista = campistaSelecionado.value?.medicamentosContinuos || [];
  return lista.map((med) => {
    if (med.horario) {
      return {
        nome: med.nome,
        tipoUso: med.tipoUso || "HORARIO_FIXO",
        horario: med.horario,
        observacao: med.observacao || "",
      };
    }

    const turnosLegado = [
      med.manha ? `Manhã: ${med.manha}` : null,
      med.tarde ? `Tarde: ${med.tarde}` : null,
      med.noite ? `Noite: ${med.noite}` : null,
    ].filter(Boolean);

    return {
      nome: med.nome,
      tipoUso: "HORARIO_FIXO",
      horario: turnosLegado.length > 0 ? turnosLegado.join(" • ") : "Conforme prescrição",
      observacao: med.observacao || "",
    };
  });
});

function abrirFichaCampista(cmp) {
  campistaSelecionado.value = cmp;
  valorPagoEdit.value = Number(cmp.valorPago || 0);
  dialogCampista.value = true;
}

function salvarPagamentoCampista() {
  if (!campistaSelecionado.value) return;
  acampaStore.atualizarPagamentoCampista(campistaSelecionado.value.id, valorPagoEdit.value);
  dialogCampista.value = false;
  textoSnackbar.value = "Pagamento do campista atualizado!";
  snackbar.value = true;
}
</script>
