<template>
  <v-container class="py-6" style="max-width: 920px;">
    <v-card class="overflow-hidden" elevation="3">
      <!-- Cabeçalho Azul Marinho -->
      <div class="bg-secondary pa-6 text-white">
        <div class="d-flex flex-wrap justify-space-between align-center ga-2">
          <div>
            <div class="text-overline text-blue-lighten-3" style="line-height: 1.2;">
              DOCUMENTO LEGAL E TRANSPARÊNCIA • LGPD & DIREITO DE IMAGEM
            </div>
            <h1 class="text-h5 font-weight-bold mt-1">
              Termos de Privacidade, Proteção de Dados e Uso de Imagem
            </h1>
            <p v-if="paroquiaContexto" class="text-body-2 text-blue-lighten-4 mt-1">
              Entidade Organizadora (Controladora): <strong>{{ paroquiaContexto.nome }}</strong>
              <span v-if="paroquiaContexto.cidade"> ({{ paroquiaContexto.cidade }})</span>
              <span v-if="edicaoContexto"> • Edição: <strong>{{ edicaoContexto.nome }}</strong></span>
            </p>
          </div>

          <v-btn
            color="white"
            variant="outlined"
            size="small"
            prepend-icon="mdi-printer"
            @click="imprimirTermos"
          >
            Imprimir / PDF
          </v-btn>
        </div>
      </div>

      <v-card-text class="pa-6 pa-md-8 text-body-1">
        <v-alert type="info" variant="tonal" density="compact" class="mb-6">
          Este instrumento estabelece as diretrizes de tratamento de dados pessoais em conformidade com a
          <strong>Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD)</strong> e as condições de
          autorização para captação e uso de imagem e voz nos termos do <strong>Art. 5º, X, da Constituição Federal</strong>
          e do <strong>Art. 20 do Código Civil Brasileiro</strong>.
        </v-alert>

        <!-- SEÇÃO 1: LGPD -->
        <section id="politica-lgpd" class="mb-8">
          <h2 class="text-h6 font-weight-bold text-secondary mb-3 d-flex align-center">
            <v-icon icon="mdi-shield-lock" color="primary" class="mr-2" />
            1. Política de Privacidade e Proteção de Dados Pessoais (LGPD)
          </h2>

          <h3 class="text-subtitle-1 font-weight-bold text-primary mt-4 mb-1">
            1.1. Agentes de Tratamento
          </h3>
          <p class="text-body-2 text-medium-emphasis mb-3">
            <strong>Controladora dos Dados:</strong> A Paróquia organizadora do encontro religioso
            <span v-if="paroquiaContexto">(<strong>{{ paroquiaContexto.nome }}</strong>)</span>, responsável pelas
            decisões referentes à organização pastoral, logística e acolhida dos participantes.<br />
            <strong>Operadora Tecnológica:</strong> A plataforma SaaS <em>Gestão de Acampamentos</em>, responsável pelo
            armazenamento seguro em nuvem, isolamento lógico entre paróquias e controle de acesso restrito à Direção Geral.
          </p>

          <h3 class="text-subtitle-1 font-weight-bold text-primary mt-4 mb-1">
            1.2. Finalidade da Coleta e Base Legal (Arts. 7º e 11 da LGPD)
          </h3>
          <p class="text-body-2 text-medium-emphasis mb-2">
            Os dados cadastrais coletados nas fichas de <strong>Campistas</strong> e de <strong>Servos (Equipe de Trabalho)</strong>
            são utilizados exclusivamente para finalidades legítimas e pastorais, sem qualquer comercialização ou compartilhamento
            publicitário com terceiros:
          </p>
          <ul class="text-body-2 text-medium-emphasis pl-5 mb-3">
            <li class="mb-1">
              <strong>Identificação e Logística:</strong> Organização das equipes de trabalho, divisão de alojamentos,
              confecção de crachás, camisetas e controle de frequência nas formações preparatórias;
            </li>
            <li class="mb-1">
              <strong>Dados Sensíveis de Saúde (Art. 11, II, "a" e "e" da LGPD):</strong> Informações sobre tipo sanguíneo,
              alergias alimentares ou medicamentosas, restrições clínicas e horários de medicação contínua são coletadas
              estritamente para prevenção de riscos e atendimento emergencial pela equipe de saúde durante o retiro;
            </li>
            <li class="mb-1">
              <strong>Comunicação Institucional:</strong> Envio de avisos sobre encontros de formação, orientações de
              enxoval e mensagens pastorais via WhatsApp ou e-mail;
            </li>
            <li>
              <strong>Passaporte Único e Histórico Paroquial:</strong> Preservação do histórico de participação e
              serviço do participante por meio de seu CPF, facilitando futuras inscrições e a validação de pré-requisitos
              entre edições e paróquias vinculadas.
            </li>
          </ul>

          <h3 class="text-subtitle-1 font-weight-bold text-primary mt-4 mb-1">
            1.3. Dados de Crianças e Adolescentes (Art. 14 da LGPD)
          </h3>
          <p class="text-body-2 text-medium-emphasis mb-3">
            Tratando-se de campistas menores de 18 (dezoito) anos, o tratamento dos dados pessoais e sensíveis de saúde
            é realizado no melhor interesse do menor e condicionado ao <strong>consentimento específico e em destaque dado
            por pelo menos um dos pais ou pelo responsável legal</strong> no ato do preenchimento da ficha de inscrição.
          </p>

          <h3 class="text-subtitle-1 font-weight-bold text-primary mt-4 mb-1">
            1.4. Armazenamento, Segurança e Direitos do Titular (Art. 18 da LGPD)
          </h3>
          <p class="text-body-2 text-medium-emphasis">
            Os dados são protegidos por autenticação individualizada, segregação por paróquia e trilhas de controle
            administrativo. A qualquer momento, o titular (ou seu responsável legal) poderá solicitar à Secretaria
            Paroquial ou à Direção do Acampamento: (i) confirmação e acesso aos dados cadastrados; (ii) correção de
            dados incompletos ou desatualizados; e (iii) revogação do consentimento ou anonimização/eliminação dos dados,
            ressalvadas as hipóteses legais de guarda.
          </p>
        </section>

        <v-divider class="my-6" />

        <!-- SEÇÃO 2: DIREITO DE IMAGEM -->
        <section id="direito-imagem">
          <h2 class="text-h6 font-weight-bold text-secondary mb-3 d-flex align-center">
            <v-icon icon="mdi-camera-account" color="primary" class="mr-2" />
            2. Termo de Autorização de Uso de Imagem e Voz
          </h2>

          <p class="text-body-2 text-medium-emphasis mb-3">
            Caso o participante (ou seu responsável legal, quando menor de idade) assinale a opção de
            <strong>Autorização de Uso de Imagem e Voz</strong> no formulário de inscrição, concede à Paróquia organizadora,
            a título <strong>gratuito, voluntário e sem fins lucrativos</strong>, autorização para captação, fixação e
            utilização de sua imagem e voz em fotografias e gravações audiovisuais realizadas durante as atividades
            do acampamento, missas de envio/encerramento e encontros de formação.
          </p>

          <h3 class="text-subtitle-1 font-weight-bold text-primary mt-4 mb-1">
            2.1. Meios de Veiculação Pastoral Permitidos
          </h3>
          <ul class="text-body-2 text-medium-emphasis pl-5 mb-3">
            <li class="mb-1">
              Perfis oficiais da Paróquia e das frentes de acampamento em redes sociais (Instagram, Facebook, YouTube) e
              site paroquial, com finalidade exclusivamente evangelizadora e de divulgação pastoral;
            </li>
            <li class="mb-1">
              Vídeos de retrospectiva, murais internos da comunidade, apresentações em encontros pós-acampamento e
              informativos paroquiais impressos ou digitais;
            </li>
            <li>
              Acervo histórico e fotográfico interno da Paróquia.
            </li>
          </ul>

          <h3 class="text-subtitle-1 font-weight-bold text-primary mt-4 mb-1">
            2.2. Caráter Facultativo e Revogação
          </h3>
          <v-alert type="success" variant="tonal" density="compact" class="text-body-2">
            <strong>Importante:</strong> A autorização de uso de imagem é <strong>totalmente facultativa</strong>.
            A não concessão deste consentimento <strong>não impede nem prejudica</strong> a inscrição ou a participação
            do campista ou do servo no acampamento. Quando não autorizado, a equipe de Comunicação será sinalizada no
            sistema para evitar a divulgação pública de registros individuais do participante. O consentimento pode ser
            revogado a qualquer tempo mediante solicitação direta à Direção do Acampamento.
          </v-alert>
        </section>
      </v-card-text>

      <v-divider />

      <v-card-actions class="pa-4 bg-background d-flex justify-space-between">
        <v-btn
          variant="text"
          color="secondary"
          prepend-icon="mdi-arrow-left"
          @click="voltar"
        >
          Voltar
        </v-btn>

        <v-btn
          color="primary"
          variant="flat"
          prepend-icon="mdi-check"
          @click="fecharOuVoltar"
        >
          Li e Compreendi
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAcampamentoStore } from '@/stores/acampamentoStore'

const route = useRoute()
const router = useRouter()
const acampaStore = useAcampamentoStore()

const edicaoContexto = computed(() => {
  const edId = route.query.edicaoId
  if (!edId) return null
  return acampaStore.edicoes.find((e) => e.id === edId) || null
})

const paroquiaContexto = computed(() => {
  const parId = edicaoContexto.value?.paroquiaId || route.query.paroquiaId
  if (!parId) return null
  return acampaStore.paroquias.find((p) => p.id === parId) || null
})

function imprimirTermos() {
  window.print()
}

function voltar() {
  if (window.history.length > 1) {
    router.back()
    return
  }
  window.close()
  // Fallback caso o navegador bloqueie window.close() em aba aberta manualmente
  if (route.query.edicaoId) {
    router.push({ name: 'InscricaoEquipePublica', params: { edicaoId: String(route.query.edicaoId) } })
  }
}

function fecharOuVoltar() {
  window.close()
  voltar()
}
</script>