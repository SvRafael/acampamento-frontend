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
          Acampamentos
        </div>
        <div class="text-caption text-blue-lighten-3">
          Gestão Paroquial
        </div>
      </div>
    </div>

    <v-divider color="white" class="opacity-20" />

    <v-list nav density="comfortable" class="mt-2 bg-transparent">
      <v-list-item
        v-for="item in itensMenuFiltrados"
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
            {{ authStore.usuario?.nome }}
          </div>
          <div class="text-caption text-blue-lighten-3">
            Perfil: {{ authStore.usuario?.perfil }}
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
      {{ acampaStore.edicaoAtiva?.nome }}
    </v-toolbar-title>

    <v-spacer />

    <!-- Seletor de Frente / Edição de Acampamento -->
    <div style="min-width: 240px" class="mr-2">
      <v-select
        :model-value="acampaStore.edicaoAtivaId"
        :items="acampaStore.edicoes"
        item-title="nome"
        item-value="id"
        label="Frente / Edição Ativa"
        density="compact"
        hide-details
        prepend-inner-icon="mdi-tent"
        @update:model-value="acampaStore.selecionarEdicao"
      />
    </div>

    <v-btn
      v-if="authStore.isDirecao"
      icon="mdi-plus-circle"
      color="primary"
      variant="text"
      title="Criar Nova Edição de Acampamento"
      class="mr-1"
      @click="dialogNovaEdicao = true"
    />

    <v-chip color="primary" variant="flat" size="small" class="mr-4 font-weight-bold">
      {{ acampaStore.edicaoAtiva?.modalidade }}
    </v-chip>
  </v-app-bar>

  <v-main class="bg-background">
    <v-container fluid class="pa-4 pa-md-6">
      <router-view />
    </v-container>
  </v-main>

  <!-- Modal: Criar Nova Frente / Edição de Acampamento -->
  <v-dialog v-model="dialogNovaEdicao" max-width="560">
    <v-card class="pa-4">
      <v-card-title class="text-h6 font-weight-bold text-secondary">
        Nova Frente / Edição de Acampamento
      </v-card-title>
      <v-card-text>
        <v-form @submit.prevent="salvarNovaEdicao">
          <v-text-field
            v-model="novaEdicao.nome"
            label="Nome da Edição (ex: 13º Acampamento FAC)"
            required
            class="mb-2"
          />

          <v-select
            v-model="novaEdicao.modalidade"
            :items="LISTA_MODALIDADES"
            item-title="label"
            item-value="codigo"
            label="Modalidade (Define a regra de elegibilidade)"
            required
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
import { ref, computed } from 'vue'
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
  modalidade: 'FAC',
  localEvento: 'Terra Nova - Pompeia/SP',
  dataInicio: '2026-10-15',
  dataFim: '2026-10-18',
  taxaCampista: 250,
  taxaEquipe: 150,
  status: 'INSCRICOES_ABERTAS',
  datasFormacoes: ['1ª Formação', '2ª Formação', 'Igreja Viva', '3ª Formação', 'Vivência', 'Missa de Envio'],
})

const todosItensMenu = [
  { title: 'Dashboard Gerencial', icon: 'mdi-view-dashboard', to: '/app/dashboard', perfis: ['DIRECAO', 'COORDENACAO', 'SAUDE'] },
  { title: 'Equipe de Trabalho', icon: 'mdi-account-check', to: '/app/equipe-trabalho', perfis: ['DIRECAO', 'COORDENACAO'] },
  { title: 'Divisão das Equipes', icon: 'mdi-account-group', to: '/app/equipes', perfis: ['DIRECAO', 'COORDENACAO'] },
  { title: 'Campistas & Saúde', icon: 'mdi-account-school', to: '/app/campistas', perfis: ['DIRECAO', 'SAUDE', 'COORDENACAO'] },
  { title: 'Formações e Presença', icon: 'mdi-calendar-check', to: '/app/formacoes', perfis: ['DIRECAO', 'COORDENACAO'] },
  { title: 'Financeiro & Caixa', icon: 'mdi-cash-register', to: '/app/financeiro', perfis: ['DIRECAO'] },
  { title: 'Banco Único de Servos', icon: 'mdi-database-account', to: '/app/banco-servos', perfis: ['DIRECAO'] },
]

const itensMenuFiltrados = computed(() =>
  todosItensMenu.filter((item) => item.perfis.includes(authStore.usuario?.perfil))
)

function salvarNovaEdicao() {
  if (!novaEdicao.value.nome) return
  acampaStore.criarNovaEdicao({ ...novaEdicao.value })
  dialogNovaEdicao.value = false
  novaEdicao.value.nome = ''
}

function sair() {
  authStore.logout()
  router.push({ name: 'Login' })
}
</script>