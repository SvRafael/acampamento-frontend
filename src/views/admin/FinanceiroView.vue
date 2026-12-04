<template>
  <div>
    <v-row class="mb-4" align="center">
      <v-col cols="12" md="8">
        <h2 class="text-h5 font-weight-bold text-secondary">
          Financeiro & Livro Caixa — {{ acampaStore.edicaoAtiva?.nome }}
        </h2>
        <p class="text-body-2 text-medium-emphasis mt-1">
          Controle unificado de taxas de inscrição, doações, cantina e despesas por equipe.
        </p>
      </v-col>

      <v-col cols="12" md="4" class="d-flex justify-md-end">
        <v-btn
          color="primary"
          prepend-icon="mdi-plus-circle"
          @click="dialogNovoLancamento = true"
        >
          Novo Lançamento
        </v-btn>
      </v-col>
    </v-row>

    <!-- Resumo Financeiro -->
    <v-row class="mb-4">
      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4" style="border-left: 4px solid #16A34A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">TAXAS RECEBIDAS</div>
          <div class="text-h6 font-weight-bold text-success mt-1">
            {{
              formatarMoeda(
                acampaStore.resumoFinanceiro.arrecadadoCampistas +
                  acampaStore.resumoFinanceiro.arrecadadoEquipe
              )
            }}
          </div>
          <div class="text-caption text-medium-emphasis">
            Campistas: {{ formatarMoeda(acampaStore.resumoFinanceiro.arrecadadoCampistas) }} |
            Equipe: {{ formatarMoeda(acampaStore.resumoFinanceiro.arrecadadoEquipe) }}
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4" style="border-left: 4px solid #0284C7;">
          <div class="text-caption font-weight-bold text-medium-emphasis">DOAÇÕES / CANTINA</div>
          <div class="text-h6 font-weight-bold text-info mt-1">
            {{ formatarMoeda(acampaStore.resumoFinanceiro.entradasExtras) }}
          </div>
          <div class="text-caption text-medium-emphasis">Entradas avulsas no caixa</div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4" style="border-left: 4px solid #DC2626;">
          <div class="text-caption font-weight-bold text-medium-emphasis">SAÍDAS / DESPESAS</div>
          <div class="text-h6 font-weight-bold text-error mt-1">
            {{ formatarMoeda(acampaStore.resumoFinanceiro.totalSaidas) }}
          </div>
          <div class="text-caption text-medium-emphasis">Compras e estrutura</div>
        </v-card>
      </v-col>

      <v-col cols="12" sm="6" lg="3">
        <v-card class="pa-4" style="border-left: 4px solid #1E3A8A;">
          <div class="text-caption font-weight-bold text-medium-emphasis">SALDO LÍQUIDO</div>
          <div class="text-h6 font-weight-bold text-primary mt-1">
            {{ formatarMoeda(acampaStore.resumoFinanceiro.saldoLiquido) }}
          </div>
          <div class="text-caption text-medium-emphasis">Disponível em caixa</div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Tabela de Movimentações -->
    <v-card>
      <v-table>
        <thead>
          <tr class="bg-secondary">
            <th class="text-white">Data</th>
            <th class="text-white text-center">Tipo</th>
            <th class="text-white">Categoria</th>
            <th class="text-white">Equipe</th>
            <th class="text-white">Descrição</th>
            <th class="text-white text-center">Forma</th>
            <th class="text-white text-right">Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="mov in acampaStore.movimentacoesEdicaoAtiva" :key="mov.id">
            <td>{{ mov.data }}</td>
            <td class="text-center">
              <v-chip
                size="x-small"
                :color="mov.tipo === 'ENTRADA' ? 'success' : 'error'"
                variant="flat"
                class="font-weight-bold"
              >
                {{ mov.tipo }}
              </v-chip>
            </td>
            <td class="font-weight-medium">{{ mov.categoria }}</td>
            <td>{{ nomeEquipe(mov.equipe) }}</td>
            <td>{{ mov.descricao }}</td>
            <td class="text-center">{{ mov.formaPagamento }}</td>
            <td
              class="text-right font-weight-bold"
              :class="mov.tipo === 'ENTRADA' ? 'text-success' : 'text-error'"
            >
              {{ mov.tipo === 'ENTRADA' ? '+' : '-' }} {{ formatarMoeda(mov.valor) }}
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <!-- Modal Novo Lançamento -->
    <v-dialog v-model="dialogNovoLancamento" max-width="540">
      <v-card class="pa-4">
        <v-card-title class="text-h6 font-weight-bold text-secondary">
          Registrar Entrada ou Saída
        </v-card-title>
        <v-card-text class="mt-2">
          <v-form @submit.prevent="salvarLancamento">
            <v-row>
              <v-col cols="6">
                <v-select
                  v-model="novoMov.tipo"
                  :items="[
                    { title: 'Entrada (+)', value: 'ENTRADA' },
                    { title: 'Saída (-)', value: 'SAIDA' },
                  ]"
                  label="Tipo"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model="novoMov.data"
                  label="Data"
                  type="date"
                  required
                />
              </v-col>
            </v-row>

            <v-select
              v-model="novoMov.categoria"
              :items="CATEGORIAS_FINANCEIRAS"
              label="Categoria"
              class="mb-2"
            />

            <v-select
              v-model="novoMov.equipe"
              :items="EQUIPES_14"
              item-title="nome"
              item-value="codigo"
              label="Equipe Relacionada"
              class="mb-2"
            />

            <v-text-field
              v-model="novoMov.descricao"
              label="Descrição (Fornecedor, doador ou item)"
              required
              class="mb-2"
            />

            <v-row>
              <v-col cols="6">
                <v-select
                  v-model="novoMov.formaPagamento"
                  :items="FORMAS_PAGAMENTO"
                  label="Forma de Pagamento"
                />
              </v-col>
              <v-col cols="6">
                <v-text-field
                  v-model.number="novoMov.valor"
                  label="Valor (R$)"
                  type="number"
                  step="0.01"
                  prefix="R$"
                  required
                />
              </v-col>
            </v-row>

            <div class="d-flex justify-end ga-2 mt-4">
              <v-btn variant="text" @click="dialogNovoLancamento = false">Cancelar</v-btn>
              <v-btn type="submit" color="primary">Salvar Lançamento</v-btn>
            </div>
          </v-form>
        </v-card-text>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { EQUIPES_14, CATEGORIAS_FINANCEIRAS, FORMAS_PAGAMENTO } from '@/domain/regrasAcampamento'

const acampaStore = useAcampamentoStore()

const dialogNovoLancamento = ref(false)
const novoMov = ref({
  data: new Date().toISOString().slice(0, 10),
  tipo: 'SAIDA',
  categoria: 'Alimentação / Cozinha',
  equipe: 'COZINHA',
  descricao: '',
  formaPagamento: 'Pix',
  valor: 0,
})

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function nomeEquipe(codigo) {
  return EQUIPES_14.find((e) => e.codigo === codigo)?.nome || codigo || '-'
}

function salvarLancamento() {
  if (!novoMov.value.descricao || novoMov.value.valor <= 0) return
  acampaStore.adicionarMovimentacaoFinanceira({ ...novoMov.value })
  dialogNovoLancamento.value = false
  novoMov.value.descricao = ''
  novoMov.value.valor = 0
}
</script>