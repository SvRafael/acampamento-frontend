<template>
  <v-container fluid class="fill-height bg-secondary pa-4">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card class="pa-6 pa-sm-8" elevation="8">
          <div class="text-center mb-6">
            <v-avatar color="primary" size="64" class="mb-3">
              <v-icon icon="mdi-cross" size="34" color="white" />
            </v-avatar>
            <h1 class="text-h5 font-weight-bold text-secondary">
              Gestão de Acampamentos
            </h1>
            <p class="text-body-2 text-medium-emphasis mt-1">
              Acesso Exclusivo • Direção por Frente
            </p>
          </div>

          <v-form @submit.prevent="entrar">
            <v-select
              v-model="paroquiaSelecionada"
              :items="acampaStore.paroquias"
              :item-title="(p) => `${p.nome} (${p.cidade})`"
              item-value="id"
              label="Paróquia"
              prepend-inner-icon="mdi-church"
              class="mb-2"
            />

            <v-select
              v-model="modalidadeSelecionada"
              :items="LISTA_MODALIDADES"
              item-title="label"
              item-value="codigo"
              label="Frente / Acampamento da Direção"
              prepend-inner-icon="mdi-tent"
              class="mb-2"
              @update:model-value="atualizarSugestaoEmail"
            />

            <v-text-field
              v-model="email"
              label="E-mail da Direção (ex: acampamentofac@gmail.com)"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              required
              class="mb-2"
            />

            <v-text-field
              v-model="senha"
              label="Senha"
              :type="mostrarSenha ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="mostrarSenha ? 'mdi-eye-off' : 'mdi-eye'"
              required
              class="mb-2"
              @click:append-inner="mostrarSenha = !mostrarSenha"
            />

            <v-btn
              type="submit"
              color="primary"
              block
              size="large"
              :loading="carregando"
              class="mt-3"
              prepend-icon="mdi-login"
            >
              Entrar no Painel
            </v-btn>
          </v-form>

          <v-divider class="my-5" />

          <div class="text-caption text-medium-emphasis text-center">
            <v-icon icon="mdi-shield-check" size="16" color="primary" class="mr-1" />
            Cada frente acessa apenas suas edições, equipes e caixa; o Cadastro Geral de Campistas é compartilhado na paróquia.
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useAcampamentoStore } from '@/stores/acampamentoStore'
import { LISTA_MODALIDADES } from '@/domain/regrasAcampamento'

const router = useRouter()
const authStore = useAuthStore()
const acampaStore = useAcampamentoStore()

const paroquiaSelecionada = ref('par-rosario-pompeia')
const modalidadeSelecionada = ref('FAC')
const email = ref('acampamentofac@gmail.com')
const senha = ref('12345678')
const mostrarSenha = ref(false)
const carregando = ref(false)

function atualizarSugestaoEmail(mod) {
  const slug = (mod || 'fac').toLowerCase().replace(/[^a-z0-9]/g, '')
  email.value = `acampamento${slug}@gmail.com`
}

async function entrar() {
  carregando.value = true
  try {
    const paroquiaObj = acampaStore.paroquias.find((p) => p.id === paroquiaSelecionada.value)
    await authStore.login({
      email: email.value,
      senha: senha.value,
      paroquiaIdSelecionada: paroquiaSelecionada.value,
      paroquiaNome: paroquiaObj ? `${paroquiaObj.nome} - ${paroquiaObj.cidade}` : '',
      modalidade: modalidadeSelecionada.value,
    })
    router.push({ name: 'Dashboard' })
  } finally {
    carregando.value = false
  }
}
</script>