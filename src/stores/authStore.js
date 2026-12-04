import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('acampa_token') || null)
  const usuario = ref(JSON.parse(localStorage.getItem('acampa_usuario') || 'null'))

  const isAuthenticated = computed(() => Boolean(token.value && usuario.value))
  const paroquiaId = computed(() => usuario.value?.paroquiaId || 'par-rosario-pompeia')
  const modalidadeAtiva = computed(() => usuario.value?.modalidade || 'FAC')

  async function login({
    email,
    senha,
    paroquiaIdSelecionada = 'par-rosario-pompeia',
    paroquiaNome = 'Paróquia N. Sra. do Rosário - Pompeia/SP',
    modalidade = 'FAC',
  }) {
    const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

    if (!useMock) {
      const { data } = await api.post('/auth/login', { email, senha })
      token.value = data.token
      usuario.value = data.usuario
    } else {
      token.value = 'mock.jwt.token.acampamento.saas.2026'
      usuario.value = {
        id: `usr-${paroquiaIdSelecionada}-${modalidade.toLowerCase()}`,
        nome: `Direção ${modalidade}`,
        email,
        perfil: 'DIRECAO',
        paroquiaId: paroquiaIdSelecionada,
        paroquiaNome,
        modalidade, // Ex: 'FAC', 'JOAM', 'MIRIM', 'JUVENIL', 'SENIOR', 'ACAMPA_CASAIS', 'ACAMPA_2'
      }
    }

    localStorage.setItem('acampa_token', token.value)
    localStorage.setItem('acampa_usuario', JSON.stringify(usuario.value))
  }

  function logout() {
    token.value = null
    usuario.value = null
    localStorage.removeItem('acampa_token')
    localStorage.removeItem('acampa_usuario')
  }

  return {
    token,
    usuario,
    paroquiaId,
    modalidadeAtiva,
    isAuthenticated,
    login,
    logout,
  }
})