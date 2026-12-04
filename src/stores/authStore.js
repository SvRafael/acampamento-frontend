import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('acampa_token') || null)
  const usuario = ref(JSON.parse(localStorage.getItem('acampa_usuario') || 'null'))

  const isAuthenticated = computed(() => Boolean(token.value && usuario.value))
  const isDirecao = computed(() => usuario.value?.perfil === 'DIRECAO')
  const isCoordenacao = computed(() => usuario.value?.perfil === 'COORDENACAO')
  const isSaude = computed(() => usuario.value?.perfil === 'SAUDE')

  async function login({ email, senha, perfil = 'DIRECAO', equipeCoordenada = null }) {
    const useMock = import.meta.env.VITE_USE_MOCK !== 'false'

    if (!useMock) {
      const { data } = await api.post('/auth/login', { email, senha })
      token.value = data.token
      usuario.value = data.usuario
    } else {
      const nomesPorPerfil = {
        DIRECAO: 'Direção Geral - Paróquia N. Sra. do Rosário',
        COORDENACAO: `Coordenação (${equipeCoordenada || 'Anjos'})`,
        SAUDE: 'Equipe de Saúde / Enfermagem',
      }

      token.value = 'mock.jwt.token.acampamento.2026'
      usuario.value = {
        id: 'usr-001',
        nome: nomesPorPerfil[perfil],
        email,
        perfil,
        equipeCoordenada: perfil === 'COORDENACAO' ? (equipeCoordenada || 'ANJOS') : null,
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
    isAuthenticated,
    isDirecao,
    isCoordenacao,
    isSaude,
    login,
    logout,
  }
})