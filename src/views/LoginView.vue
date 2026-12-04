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
              Acesso Restrito • Direção, Coordenação e Saúde
            </p>
          </div>

          <v-alert
            v-if="erroLogin"
            type="error"
            variant="tonal"
            density="compact"
            class="mb-4"
          >
            {{ erroLogin }}
          </v-alert>

          <v-form @submit.prevent="entrar">
            <v-text-field
              v-model="email"
              label="E-mail institucional"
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

            <v-select
              v-model="perfilSelecionado"
              :items="perfisDisponiveis"
              item-title="label"
              item-value="value"
              label="Perfil de Acesso (Simulação LGPD)"
              prepend-inner-icon="mdi-shield-account"
              class="mb-2"
            />

            <v-select
              v-if="perfilSelecionado === 'COORDENACAO'"
              v-model="equipeCoordenada"
              :items="EQUIPES_14"
              item-title="nome"
              item-value="codigo"
              label="Equipe Coordenada"
              prepend-inner-icon="mdi-account-group"
              class="mb-2"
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
            Ambiente protegido conforme a LGPD (Arts. 11 e 14). Dados clínicos restritos à Direção e Saúde.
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
import { EQUIPES_14 } from '@/domain/regrasAcampamento'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('direcao@paroquia.org.br')
const senha = ref('12345678')
const mostrarSenha = ref(false)
const perfilSelecionado = ref('DIRECAO')
const equipeCoordenada = ref('ANJOS')
const carregando = ref(false)
const erroLogin = ref('')

const perfisDisponiveis = [
  { label: 'Direção Geral (Acesso Total)', value: 'DIRECAO' },
  { label: 'Coordenação de Equipe (Acesso Restrito à Equipe)', value: 'COORDENACAO' },
  { label: 'Equipe de Saúde (Acesso às Fichas Médicas)', value: 'SAUDE' },
]

async function entrar() {
  carregando.value = true
  erroLogin.value = ''
  try {
    await authStore.login({
      email: email.value,
      senha: senha.value,
      perfil: perfilSelecionado.value,
      equipeCoordenada: equipeCoordenada.value,
    })
    router.push({ name: 'Dashboard' })
  } catch (err) {
    erroLogin.value = 'Não foi possível autenticar. Verifique suas credenciais.'
  } finally {
    carregando.value = false
  }
}
</script>