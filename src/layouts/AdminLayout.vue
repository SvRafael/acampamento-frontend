<template>
  <v-navigation-drawer
    v-model="drawer"
    color="secondary"
    width="265"
    class="text-white"
    style="background-color: #0F172A !important;"
  >
    <div class="pa-4 d-flex align-center">
      <v-avatar color="primary" size="40" class="mr-3">
        <v-icon icon="mdi-cross" color="white" />
      </v-avatar>
      <div>
        <div class="text-subtitle-1 font-weight-bold text-white">
          Frente {{ acampaStore.modalidadeLogada }}
        </div>
        <div class="text-caption text-blue-lighten-3">
          {{ acampaStore.paroquiaAtiva?.nome }}
        </div>
      </div>
    </div>

    <v-divider color="white" class="opacity-20" />

    <v-list nav density="comfortable" class="mt-2 bg-transparent">
      <v-list-item
        v-for="item in itensMenu"
        :key="item.to"
        :to="item.to"
        :prepend-icon="item.icon"
        :title="item.title"
        rounded="lg"
        base-color="white"
        active-class="bg-primary text-white font-weight-bold"
        class="mb-1"
      />
    </v-list>

    <template #append>
      <div class="pa-3">
        <v-card color="primary" variant="flat" class="pa-3 mb-3 text-white">
          <div class="text-caption font-weight-bold">
            Direção {{ acampaStore.modalidadeLogada }}
          </div>
          <div class="text-caption text-blue-lighten-3 text-truncate">
            {{ authStore.usuario?.email }}
          </div>
          <div class="text-caption text-blue-lighten-4">
            {{ acampaStore.paroquiaAtiva?.cidade }}
          </div>
        </v-card>

        <v-btn
          block
          color="white"
          variant="outlined"
          prepend-icon="mdi-logout"
          @click="sair"
        >
          Sair do Sistema
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>

  <v-app-bar color="white" elevation="1" border="b">
    <v-app-bar-nav-icon color="secondary" @click="drawer = !drawer" />

    <v-toolbar-title class="text-secondary font-weight-bold d-none d-sm-flex">
      {{ acampaStore.edicaoAtiva?.nome || `Acampamentos ${acampaStore.modalidadeLogada}` }}
    </v-toolbar-title>

    <v-spacer />

    <!-- Seletor de Edição da Frente Logada (inclui histórico encerrado) -->
    <div style="min-width: 270px" class="mr-2">
      <v-select
        :model-value="acampaStore.edicaoAtiva?.id"
        :items="acampaStore.edicoesParoquiaAtiva"
        :item-title="(e) => `${e.nome}${e.status === 'ENCERRADO' ? ' [Encerrado]' : ''}`"
        item-value="id"
        :label="`Edições ${acampaStore.modalidadeLogada}`"
        density="compact"
        hide-details
        prepend-inner-icon="mdi-tent"
        no-data-text="Nenhuma edição criada ainda"
        @update:model-value="acampaStore.selecionarEdicao"
      />
    </div>

    <v-btn
      icon="mdi-plus-circle"
      color="primary"
      variant="text"
      :title="`Criar Nova Edição (${acampaStore.modalidadeLogada})`"
      class="mr-1"
      @click="abrirModalNovaEdicao"
    />

    <v-chip
      :color="acampaStore.edicaoAtivaEncerrada ? 'grey-darken-2' : 'primary'"
      variant="flat"
      size="small"
      class="mr-4 font-weight-bold"
    >
      {{ acampaStore.modalidadeLogada }}
    </v-chip>
  </v-app-bar>

  <v-main class="bg-background">
    <v-container fluid class="pa-4 pa-md-6">
      <!-- Aviso caso esta frente ainda não possua nenhuma edição cadastrada -->
      <v-alert
        v-if="!acampaStore.edicaoAtiva"
        type="warning"
        variant="tonal"
        icon="mdi-tent"
        class="mb-4"
      >
        <div class="d-flex flex-wrap justify-space-between align-center ga-2">
          <span>
            Ainda não há nenhuma edição criada para <strong>{{ acampaStore.modalidadeLogada }}</strong> na
            <strong>{{ acampaStore.paroquiaAtiva?.nome }}</strong>.
          </span>
          <v-btn color="primary" size="small" @click="abrirModalNovaEdicao">
            Criar 1ª Edição {{ acampaStore.modalidadeLogada }}
          </v-btn>
        </div>
      </v-alert>

      <!-- Banner de Revisita Histórica quando o acampamento já foi finalizado -->
      <v-alert
        v-else-if="acampaStore.edicaoAtivaEncerrada"
        type="info"
        variant="tonal"
        icon="mdi-archive-check"
        class="mb-4"
        density="compact"
      >
        <strong>Acampamento Finalizado (Modo Consulta Histórica):</strong> Esta edição já foi encerrada. Você pode revisitar todos os servos, equipes, campistas e resultados financeiros livremente.
      </v-alert>

      <router-view />
    </v-container>
  </v-main>

  <!-- Modal: Criar Nova Edição da Frente Logada -->
  <v-dialog v-model="dialogNovaEdicao" max-width="560">
    <v-card class="pa-4">
      <v-card-title class="text-h6 font-weight-bold text-secondary">
        Nova Edição ({{ acampaStore.modalidadeLogada }}) — {{ acampaStore.paroquiaAtiva?.nome }}
      </v-card-title>
      <v-card-text>
        <v-form @submit.prevent="salvarNovaEdicao">
          <v-text-field
            v-model="novaEdicao.nome"
            :label="`Nome da Edição (ex: 13º Acampamento ${acampaStore.modalidadeLogada})`"
            required
            class="mb-2"
          />

          <v-select
            v-model="novaEdicao.modalidade"
            :items="LISTA_MODALIDADES"
            item-title="label"
            item-value="codigo"
            label="Frente / Modalidade (Vinculada ao seu login)"
            disabled
            class="mb-2"
          />

          <v-text-field
            v-model="novaEdicao.localEvento"
            label="Local do Acampamento"
            required
            class="mb-2"
          />

          <v-row>
            <v-col cols="6">
              <v-text-field
                v-model="novaEdicao.dataInicio"
                label="Data Início"
                type="date"
                required
              />
            </v-col>
            <v-col cols="6">
              <v-text-field
                v-model="novaEdicao.dataFim"
                label="Data Fim"
                type="date"
                required
              />
            </v-col>
          </v-row>

          <v-row>
            <v-col cols="6">
              <v-text-field
                v-model.number="novaEdicao.taxaCampista"
                label="Taxa Campista (R$)"
                type="number"
                prefix="R$"
                required
              />
            </v-col>
            <v-col cols="6">
              <v-text-field
                v-model.number="novaEdicao.taxaEquipe"
                label="Taxa Equipe (R$)"
                type="number"
                prefix="R$"
                required
              />
            </v-col>
          </v-row>

          <div class="d-flex justify-end ga-2 mt-4">
            <v-btn variant="text" @click="dialogNovaEdicao = false">Cancelar</v-btn>
            <v-btn type="submit" color="primary">Criar Edição</v-btn>
          </div>
        </v-form>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { LISTA_MODALIDADES } from '@/domain/regrasAcampamento'

const drawer = ref(true)
const router = useRouter()
const authStore = useAuthStore()
const acampaStore = useAcampamentoStore()

const dialogNovaEdicao = ref(false)
const novaEdicao = ref({
  nome: '',
  modalidade: acampaStore.modalidadeLogada,
  localEvento: 'Terra Nova - Pompeia/SP',
  dataInicio: '2026-10-15',
  dataFim: '2026-10-18',
  taxaCampista: 250,
  taxaEquipe: 150,
  datasFormacoes: ['1ª Formação', '2ª Formação', 'Igreja Viva', '3ª Formação', 'Vivência', 'Missa de Envio'],
})

function abrirModalNovaEdicao() {
  novaEdicao.value.modalidade = acampaStore.modalidadeLogada
  novaEdicao.value.nome = ''
  dialogNovaEdicao.value = true
}

const itensMenu = [
  { title: 'Dashboard Gerencial', icon: 'mdi-view-dashboard', to: '/app/dashboard' },
  { title: 'Equipe de Trabalho', icon: 'mdi-account-check', to: '/app/equipe-trabalho' },
  { title: 'Divisão de Equipe', icon: 'mdi-account-group', to: '/app/equipes' },
  { title: 'Campistas & Saúde', icon: 'mdi-account-school', to: '/app/campistas' },
  { title: 'Formações e Presença', icon: 'mdi-calendar-check', to: '/app/formacoes' },
  { title: 'Financeiro & Caixa', icon: 'mdi-cash-register', to: '/app/financeiro' },
  { title: '"Relatórios & Exportação', icon: 'mdi-file-chart', to: '/app/relatorios' },
  { title: 'Banco Único de Servos', icon: 'mdi-database-account', to: '/app/banco-servos' },
  { title: 'Configurações', icon: 'mdi-cog', to: '/app/configuracoes' },
]

function salvarNovaEdicao() {
  if (!novaEdicao.value.nome) return
  acampaStore.criarNovaEdicao({
    ...novaEdicao.value,
    modalidade: acampaStore.modalidadeLogada,
  })
  dialogNovaEdicao.value = false
  novaEdicao.value.nome = ''
}

function sair() {
  authStore.logout()
  router.push({ name: 'Login' })
}
</script>