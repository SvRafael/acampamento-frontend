<template>
  <v-container fluid class="fill-height bg-secondary pa-4">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="9" md="6" lg="5">
        <v-card class="pa-6 pa-sm-8" elevation="8">
          <div class="text-center mb-5">
            <v-avatar color="primary" size="60" class="mb-3">
              <v-icon icon="mdi-cross" size="32" color="white" />
            </v-avatar>
            <h1 class="text-h5 font-weight-bold text-secondary">
              Gestão de Acampamentos
            </h1>
            <p class="text-body-2 text-medium-emphasis mt-1">
              Plataforma SaaS Paroquial • Direção Geral
            </p>
          </div>

          <v-btn-toggle
            v-model="modoAcesso"
            color="primary"
            mandatory
            divided
            class="w-100 mb-5 border"
          >
            <v-btn value="LOGIN" class="flex-grow-1" prepend-icon="mdi-login">
              Entrar no Painel
            </v-btn>
            <v-btn value="ONBOARDING" class="flex-grow-1" prepend-icon="mdi-plus-box">
              Cadastrar Nova Frente
            </v-btn>
          </v-btn-toggle>

          <!-- ==================== MODO 1: LOGIN EXISTENTE ==================== -->
          <v-form v-if="modoAcesso === 'LOGIN'" @submit.prevent="entrar">
            <v-select
              v-model="paroquiaSelecionada"
              :items="acampaStore.paroquias"
              :item-title="(p) => `${p.nome} (${p.cidade})`"
              item-value="id"
              label="Paróquia"
              prepend-inner-icon="mdi-church"
              class="mb-2"
              @update:model-value="aoTrocarParoquiaLogin"
            />

            <v-select
              v-model="modalidadeSelecionada"
              :items="modalidadesDaParoquiaLogin"
              item-title="label"
              item-value="codigo"
              label="Frente / Acampamento da Direção"
              prepend-inner-icon="mdi-tent"
              class="mb-2"
              @update:model-value="atualizarSugestaoEmail"
            />

            <v-text-field
              v-model="email"
              label="E-mail da Direção"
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

          <!-- ==================== MODO 2: 1º ACESSO / ASSINATURA SAAS ==================== -->
          <v-form v-else @submit.prevent="cadastrarEEntrar">
            <v-select
              v-model="onboarding.paroquiaId"
              :items="opcoesParoquiaOnboarding"
              item-title="titulo"
              item-value="id"
              label="Selecione a Paróquia ou Cadastre Nova *"
              prepend-inner-icon="mdi-church"
              class="mb-2"
            />

            <template v-if="onboarding.paroquiaId === 'NOVA_PAROQUIA'">
              <v-row dense class="mb-2">
                <v-col cols="12" sm="7">
                  <v-text-field
                    v-model="onboarding.novaParoquiaNome"
                    label="Nome da Paróquia *"
                    placeholder="Ex: Paróquia Santo Antônio"
                    required
                  />
                </v-col>
                <v-col cols="12" sm="5">
                  <v-text-field
                    v-model="onboarding.novaParoquiaCidade"
                    label="Cidade/UF *"
                    placeholder="Ex: Marília/SP"
                    required
                  />
                </v-col>
              </v-row>

              <v-select
                v-model="onboarding.planoSelecionado"
                :items="[
                  { title: 'Plano Frente Única (1 frente ativa — R$ 82/mês anual)', value: 'FRENTE_UNICA' },
                  { title: 'Plano Paróquia Completa (Frentes ilimitadas — R$ 189/mês anual)', value: 'PAROQUIA_COMPLETA' },
                  { title: 'Plano Rede / Forania (Multi-paróquias — R$ 379/mês anual)', value: 'REDE_FORANIA' },
                ]"
                label="Plano de Assinatura *"
                prepend-inner-icon="mdi-crown"
                class="mb-2"
              />
            </template>

            <v-alert
              v-if="paroquiaExistenteExigeUpgrade"
              type="warning"
              variant="tonal"
              density="compact"
              class="mb-3 text-caption"
            >
              Esta paróquia está atualmente no plano <strong>Frente Única (1/1)</strong>. Ao ativar esta 2ª frente, a assinatura da paróquia será atualizada automaticamente para <strong>Paróquia Completa</strong> (mantendo todo o histórico anterior).
            </v-alert>

            <v-text-field
              v-model="onboarding.nomeFrente"
              label="Nome do Acampamento / Frente *"
              placeholder="Ex: Acampamento Mariano"
              prepend-inner-icon="mdi-tent"
              required
              class="mb-2"
            />

            <v-select
              v-if="onboarding.paroquiaId !== 'NOVA_PAROQUIA'"
              v-model="onboarding.requisitoCodigo"
              :items="opcoesRequisitoOnboarding"
              item-title="label"
              item-value="codigo"
              label="Pré-requisito para Servir (Opcional)"
              prepend-inner-icon="mdi-shield-check-outline"
              class="mb-2"
            />

            <v-text-field
              v-model="onboarding.email"
              label="E-mail da Direção desta Frente *"
              placeholder="Ex: acampamentomariano@gmail.com"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              required
              class="mb-2"
            />

            <v-text-field
              v-model="onboarding.senha"
              label="Crie uma Senha de Acesso *"
              type="password"
              prepend-inner-icon="mdi-lock-outline"
              required
              class="mb-2"
            />

            <v-btn
              type="submit"
              color="primary"
              block
              size="large"
              :loading="carregando"
              class="mt-3"
              prepend-icon="mdi-check-decagram"
            >
              {{ paroquiaExistenteExigeUpgrade ? 'Fazer Upgrade & Ativar Frente' : 'Ativar Frente e Acessar Painel' }}
            </v-btn>
          </v-form>

          <v-divider class="my-5" />

          <div class="d-flex justify-space-between align-center text-caption text-medium-emphasis">
            <router-link :to="{ name: 'LandingPage' }" class="text-primary text-decoration-none font-weight-bold">
              ← Conhecer planos e recursos
            </router-link>
            <span>Isolamento por Paróquia e Frente</span>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useAcampamentoStore } from '@/stores/acampamentoStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const acampaStore = useAcampamentoStore()

const modoAcesso = ref('LOGIN')
const carregando = ref(false)

// ==================== MODO LOGIN ====================
const paroquiaSelecionada = ref('par-rosario-pompeia')
const modalidadeSelecionada = ref('FAC')
const email = ref('acampamentofac@gmail.com')
const senha = ref('12345678')
const mostrarSenha = ref(false)

const modalidadesDaParoquiaLogin = computed(() =>
  acampaStore.listarModalidadesDaParoquia(paroquiaSelecionada.value)
)

function aoTrocarParoquiaLogin(novaParoquiaId) {
  const lista = acampaStore.listarModalidadesDaParoquia(novaParoquiaId)
  if (lista.length > 0) {
    modalidadeSelecionada.value = lista[0].codigo
    atualizarSugestaoEmail(lista[0].codigo)
  }
}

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

// ==================== MODO ONBOARDING / 1º ACESSO ====================
const onboarding = ref({
  paroquiaId: 'NOVA_PAROQUIA',
  novaParoquiaNome: '',
  novaParoquiaCidade: '',
  planoSelecionado: 'PAROQUIA_COMPLETA',
  nomeFrente: '',
  requisitoCodigo: null,
  email: '',
  senha: '',
})

onMounted(() => {
  if (route.query.modo === 'onboarding') {
    modoAcesso.value = 'ONBOARDING'
  }
  if (route.query.plano) {
    onboarding.value.planoSelecionado = String(route.query.plano)
  }
})

const opcoesParoquiaOnboarding = computed(() => [
  { id: 'NOVA_PAROQUIA', titulo: '+ Cadastrar Nova Paróquia (Assinatura SaaS)' },
  ...acampaStore.paroquias.map((p) => ({
    id: p.id,
    titulo: `${p.nome} (${p.cidade})`,
  })),
])

const paroquiaExistenteExigeUpgrade = computed(() => {
  if (onboarding.value.paroquiaId === 'NOVA_PAROQUIA') return false
  const p = acampaStore.paroquias.find((item) => item.id === onboarding.value.paroquiaId)
  if (!p) return false
  const frentes = acampaStore.listarModalidadesDaParoquia(p.id)
  return (p.plano || 'PAROQUIA_COMPLETA') === 'FRENTE_UNICA' && frentes.length >= 1
})

const opcoesRequisitoOnboarding = computed(() => [
  { codigo: null, label: 'Nenhum (Entrada livre, sem pré-requisito)' },
  ...acampaStore.listarModalidadesDaParoquia(onboarding.value.paroquiaId).map((m) => ({
    codigo: m.codigo,
    label: `Exige ter concluído ${m.label}`,
  })),
])

async function cadastrarEEntrar() {
  if (!onboarding.value.nomeFrente || !onboarding.value.email) return
  if (
    onboarding.value.paroquiaId === 'NOVA_PAROQUIA' &&
    (!onboarding.value.novaParoquiaNome || !onboarding.value.novaParoquiaCidade)
  ) {
    return
  }

  carregando.value = true
  try {
    const criada = acampaStore.cadastrarFrenteSaas({
      paroquiaIdExistente: onboarding.value.paroquiaId,
      novaParoquiaNome: onboarding.value.novaParoquiaNome,
      novaParoquiaCidade: onboarding.value.novaParoquiaCidade,
      nomeFrente: onboarding.value.nomeFrente,
      requisitoCodigo: onboarding.value.requisitoCodigo,
      planoSelecionado: onboarding.value.planoSelecionado,
      confirmarUpgradeSeNecessario: true,
    })

    await authStore.login({
      email: onboarding.value.email,
      senha: onboarding.value.senha,
      paroquiaIdSelecionada: criada.paroquiaId,
      paroquiaNome: criada.paroquiaNome,
      modalidade: criada.modalidadeCodigo,
    })

    router.push({ name: 'Dashboard' })
  } finally {
    carregando.value = false
  }
}
</script>