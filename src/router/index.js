import { createRouter, createWebHistory } from "vue-router";
import { useAcampamentoStore } from "@/stores/acampamentoStore";

const routes = [
  {
    path: "/",
    name: "LandingPage",
    component: () => import("@/views/public/LandingPageView.vue"),
    meta: { publico: true },
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/LoginView.vue"),
    meta: { publico: true },
  },
  // Páginas públicas (fora do AdminLayout)
  {
    path: "/termos-lgpd",
    name: "TermosLgpd",
    component: () => import("@/views/public/TermosLgpdView.vue"),
    meta: { publico: true },
  },
  {
    path: "/pagamento/:edicaoId",
    name: "PagamentoPublico",
    component: () => import("@/views/public/PagamentoPublicoView.vue"),
    meta: { publico: true },
  },
  {
    path: "/inscricao/campista/:edicaoId",
    name: "InscricaoCampistaPublica",
    component: () => import("@/views/public/FormCampistaView.vue"),
    meta: { publico: true },
  },
  {
    path: "/inscricao/equipe/:edicaoId",
    name: "InscricaoEquipePublica",
    component: () => import("@/views/public/FormEquipeView.vue"),
    meta: { publico: true },
  },
  // Área Administrativa da Direção Geral (usa AdminLayout)
  {
    path: "/app",
    component: () => import("@/layouts/AdminLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        redirect: "/app/dashboard",
      },
      {
        path: "dashboard",
        name: "Dashboard",
        component: () => import("@/views/admin/DashboardView.vue"),
      },
      {
        path: "equipe-trabalho",
        name: "EquipeTrabalho",
        component: () => import("@/views/admin/EquipeTrabalhoView.vue"),
      },
      {
        path: "equipes",
        name: "DivisaoEquipes",
        component: () => import("@/views/admin/DivisaoEquipesView.vue"),
      },
      {
        path: "campistas",
        name: "Campistas",
        component: () => import("@/views/admin/CampistasView.vue"),
      },
      {
        path: "formacoes",
        name: "FormacoesPresenca",
        component: () => import("@/views/admin/FormacoesView.vue"),
      },
      {
        path: "financeiro",
        name: "Financeiro",
        component: () => import("@/views/admin/FinanceiroView.vue"),
      },
      {
        path: "relatorios",
        name: "Relatorios",
        component: () => import("@/views/admin/RelatoriosView.vue"),
      },
      {
        path: "banco-servos",
        name: "BancoServos",
        component: () => import("@/views/admin/BancoServosView.vue"),
      },
      {
        path: "configuracoes",
        name: "Configuracoes",
        component: () => import("@/views/admin/ConfiguracoesView.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: "smooth" };
    }
    return { top: 0 };
  },
});

router.beforeEach(async (to) => {
  const acampaStore = useAcampamentoStore();

  if (to.meta?.requiresAuth && !acampaStore.estaAutenticado) {
    return "/login";
  }

  if (to.path === "/login" && acampaStore.estaAutenticado) {
    return "/app/dashboard";
  }

  if (acampaStore.estaAutenticado && !acampaStore.paroquiaAtiva) {
    try {
      await acampaStore.carregarContextoAutenticado();
    } catch {
      acampaStore.logout();
      return "/login";
    }
  }
});

export default router;
