import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const routes = [
  {
    path: '/',
    redirect: '/login',
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { publico: true },
  },
  // Rotas públicas de inscrição (acessadas por link no WhatsApp / Instagram)
  {
    path: '/inscricao/campista/:edicaoId',
    name: 'InscricaoCampistaPublica',
    component: () => import('@/views/public/FormCampistaView.vue'),
    meta: { publico: true },
  },
  {
    path: '/inscricao/equipe/:edicaoId',
    name: 'InscricaoEquipePublica',
    component: () => import('@/views/public/FormEquipeView.vue'),
    meta: { publico: true },
  },
  // Área Administrativa Protegida
  {
    path: '/app',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/app/dashboard',
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/admin/DashboardView.vue'),
        meta: { perfis: ['DIRECAO', 'COORDENACAO', 'SAUDE'] },
      },
      {
        path: 'equipes',
        name: 'DivisaoEquipes',
        component: () => import('@/views/admin/DivisaoEquipesView.vue'),
        meta: { perfis: ['DIRECAO', 'COORDENACAO'] },
      },
      {
        path: 'equipe-trabalho',
        name: 'EquipeTrabalho',
        component: () => import('@/views/admin/EquipeTrabalhoView.vue'),
        meta: { perfis: ['DIRECAO', 'COORDENACAO'] },
      },
      {
        path: 'campistas',
        name: 'Campistas',
        component: () => import('@/views/admin/CampistasView.vue'),
        meta: { perfis: ['DIRECAO', 'SAUDE', 'COORDENACAO'] },
      },
      {
        path: 'formacoes',
        name: 'FormacoesPresenca',
        component: () => import('@/views/admin/FormacoesView.vue'),
        meta: { perfis: ['DIRECAO', 'COORDENACAO'] },
      },
      {
        path: 'financeiro',
        name: 'Financeiro',
        component: () => import('@/views/admin/FinanceiroView.vue'),
        meta: { perfis: ['DIRECAO'] }, // Restrito apenas à Direção
      },
      {
        path: 'banco-servos',
        name: 'BancoServos',
        component: () => import('@/views/admin/BancoServosView.vue'),
        meta: { perfis: ['DIRECAO'] }, // Restrito apenas à Direção
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'Login' })
  }

  if (to.name === 'Login' && authStore.isAuthenticated) {
    return next({ name: 'Dashboard' })
  }

  const perfisPermitidos = to.meta.perfis
  if (perfisPermitidos && !perfisPermitidos.includes(authStore.usuario?.perfil)) {
    return next({ name: 'Dashboard' })
  }

  return next()
})

export default router