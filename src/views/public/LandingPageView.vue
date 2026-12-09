<template>
  <v-app>
    <!-- ==================== BARRA DE NAVEGAÇÃO RESPONSIVA ==================== -->
    <v-app-bar flat color="white" class="border-b px-2 px-md-6" height="72">
      <div
        class="d-flex align-center cursor-pointer"
        style="cursor: pointer"
        @click="scrollToSection('topo')"
      >
        <v-avatar color="primary" size="38" class="mr-3">
          <v-icon icon="mdi-fire" color="white" size="22" />
        </v-avatar>
        <div>
          <div class="text-subtitle-1 font-weight-bold text-secondary" style="line-height: 1.1">
            AcampaGestão
          </div>
          <div class="text-caption text-medium-emphasis d-none d-sm-block">
            Sistema Paroquial de Acampamentos
          </div>
        </div>
      </div>

      <v-spacer />

      <!-- Links Desktop -->
      <div class="d-none md-flex d-md-flex align-center ga-1 mr-4">
        <v-btn variant="text" color="secondary" @click="scrollToSection('recursos')">
          Funcionalidades
        </v-btn>
        <v-btn variant="text" color="secondary" @click="scrollToSection('passaporte')">
          Passaporte Único
        </v-btn>
        <v-btn variant="text" color="secondary" @click="scrollToSection('planos')"> Planos </v-btn>
        <v-btn variant="text" color="secondary" @click="scrollToSection('faq')"> Dúvidas </v-btn>
      </div>

      <!-- Ações Desktop / Mobile -->
      <div class="d-flex align-center ga-2">
        <v-btn
          variant="outlined"
          color="primary"
          :size="smAndDown ? 'small' : 'default'"
          to="/login"
        >
          Entrar
        </v-btn>

        <v-btn color="primary" variant="flat" class="d-none d-sm-flex font-weight-bold" to="/login">
          Começar Agora
        </v-btn>

        <v-app-bar-nav-icon
          class="d-md-none"
          color="secondary"
          aria-label="Abrir menu"
          @click="drawerMobile = !drawerMobile"
        />
      </div>
    </v-app-bar>

    <!-- Drawer de Navegação Mobile -->
    <v-navigation-drawer v-model="drawerMobile" location="right" temporary width="280">
      <div class="pa-4 bg-secondary text-white d-flex justify-space-between align-center">
        <span class="font-weight-bold">Navegação</span>
        <v-btn
          icon="mdi-close"
          variant="text"
          color="white"
          size="small"
          @click="drawerMobile = false"
        />
      </div>

      <v-list nav class="pa-3">
        <v-list-item
          prepend-icon="mdi-view-grid-outline"
          title="Funcionalidades"
          @click="navegarMobile('recursos')"
        />
        <v-list-item
          prepend-icon="mdi-card-account-details-outline"
          title="Passaporte Único"
          @click="navegarMobile('passaporte')"
        />
        <v-list-item
          prepend-icon="mdi-crown-outline"
          title="Planos e Preços"
          @click="navegarMobile('planos')"
        />
        <v-list-item
          prepend-icon="mdi-help-circle-outline"
          title="Perguntas Frequentes"
          @click="navegarMobile('faq')"
        />
        <v-list-item
          prepend-icon="mdi-shield-check-outline"
          title="Política de Privacidade (LGPD)"
          to="/termos-lgpd"
        />
      </v-list>

      <template #append>
        <div class="pa-4 border-t">
          <v-btn color="primary" block size="large" class="font-weight-bold mb-2" to="/login">
            Cadastrar Paróquia
          </v-btn>
          <v-btn variant="outlined" color="secondary" block to="/login"> Acessar Painel </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <v-main id="topo" class="bg-background">
      <!-- ==================== HERO SECTION ==================== -->
      <section class="bg-secondary text-white py-10 py-md-16">
        <v-container style="max-width: 1200px">
          <v-row align="center">
            <v-col cols="12" md="6" class="pr-md-8">
              <v-chip
                color="blue-lighten-2"
                variant="tonal"
                size="small"
                class="font-weight-bold mb-4"
                prepend-icon="mdi-church"
              >
                GESTÃO COMPLETA PARA ACAMPAMENTOS PAROQUIAIS
              </v-chip>

              <h1
                class="text-h4 text-sm-h3 text-md-h2 font-weight-bold mb-4"
                style="line-height: 1.18"
              >
                Organize equipes, campistas e o caixa da sua paróquia sem planilhas espalhadas.
              </h1>

              <p class="text-body-1 text-blue-lighten-4 mb-6">
                Do link público de inscrição com pagamento via Pix e Cartão até a divisão das 14
                equipes, controle de formações e histórico unificado por CPF entre todas as frentes
                (Mirim, FAC, JOAM, Juvenil, Sênior e Casais).
              </p>

              <div class="d-flex flex-column flex-sm-row ga-3 mb-6">
                <v-btn
                  color="primary"
                  size="x-large"
                  variant="flat"
                  class="font-weight-bold px-6"
                  prepend-icon="mdi-rocket-launch"
                  to="/login"
                >
                  Cadastrar Minha Paróquia
                </v-btn>

                <v-btn
                  color="white"
                  size="x-large"
                  variant="outlined"
                  class="px-6"
                  prepend-icon="mdi-compass-outline"
                  @click="scrollToSection('recursos')"
                >
                  Conhecer Recursos
                </v-btn>
              </div>

              <div class="d-flex flex-wrap ga-4 text-caption text-blue-lighten-3">
                <span class="d-flex align-center">
                  <v-icon icon="mdi-check-circle" size="16" color="success" class="mr-1" />
                  Adequado à LGPD
                </span>
                <span class="d-flex align-center">
                  <v-icon icon="mdi-check-circle" size="16" color="success" class="mr-1" />
                  Pix e Cartão integrados
                </span>
                <span class="d-flex align-center">
                  <v-icon icon="mdi-check-circle" size="16" color="success" class="mr-1" />
                  100% acessível no celular
                </span>
              </div>
            </v-col>

            <!-- Preview Visual Responsivo do Passaporte Único -->
            <v-col cols="12" md="6" class="mt-6 mt-md-0">
              <v-card class="rounded-xl overflow-hidden text-secondary" elevation="10">
                <div
                  class="bg-primary pa-4 pa-sm-5 text-white d-flex justify-space-between align-center"
                >
                  <div>
                    <div class="text-overline text-blue-lighten-3">PASSAPORTE ÚNICO POR CPF</div>
                    <div class="text-subtitle-1 text-sm-h6 font-weight-bold">
                      Lucas Gabriel Ferreira
                    </div>
                  </div>
                  <v-chip color="success" variant="flat" size="small" class="font-weight-bold">
                    Apto p/ Servir
                  </v-chip>
                </div>

                <v-card-text class="pa-4 pa-sm-5 bg-white">
                  <div class="text-caption font-weight-bold text-medium-emphasis mb-2">
                    ACAMPAMENTOS CONCLUÍDOS NA PARÓQUIA
                  </div>
                  <div class="d-flex flex-wrap ga-1 mb-4">
                    <v-chip size="small" color="primary" variant="tonal" class="font-weight-bold">
                      MIRIM
                    </v-chip>
                    <v-chip size="small" color="primary" variant="tonal" class="font-weight-bold">
                      FAC
                    </v-chip>
                    <v-chip size="small" color="primary" variant="tonal" class="font-weight-bold">
                      JOAM
                    </v-chip>
                    <v-chip size="small" color="primary" variant="tonal" class="font-weight-bold">
                      ACAMPA_CASAIS
                    </v-chip>
                  </div>

                  <v-row dense class="mb-4">
                    <v-col cols="4">
                      <v-card variant="outlined" class="pa-2 pa-sm-3 text-center bg-background">
                        <div class="text-h6 font-weight-bold text-primary">5</div>
                        <div class="text-caption text-medium-emphasis">Serviços</div>
                      </v-card>
                    </v-col>
                    <v-col cols="4">
                      <v-card variant="outlined" class="pa-2 pa-sm-3 text-center bg-background">
                        <div class="text-h6 font-weight-bold text-secondary">4</div>
                        <div class="text-caption text-medium-emphasis">Concluídos</div>
                      </v-card>
                    </v-col>
                    <v-col cols="4">
                      <v-card variant="outlined" class="pa-2 pa-sm-3 text-center bg-background">
                        <div class="text-h6 font-weight-bold text-success">2</div>
                        <div class="text-caption text-medium-emphasis">Coordenações</div>
                      </v-card>
                    </v-col>
                  </v-row>

                  <v-alert type="success" variant="tonal" density="compact" class="text-caption">
                    <strong>Elegibilidade Validada:</strong> Pré-requisito atendido automaticamente
                    para todas as equipes da edição ativa.
                  </v-alert>
                </v-card-text>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== PILARES / FUNCIONALIDADES ==================== -->
      <section id="recursos" class="py-12 py-md-16">
        <v-container style="max-width: 1200px">
          <div class="text-center mx-auto mb-10" style="max-width: 720px">
            <div class="text-overline font-weight-bold text-primary">TUDO EM UM SÓ LUGAR</div>
            <h2 class="text-h5 text-sm-h4 font-weight-bold text-secondary mb-3">
              Pensado para a realidade das coordenações e secretarias
            </h2>
            <p class="text-body-2 text-sm-body-1 text-medium-emphasis">
              Cada etapa do acampamento conectada, evitando retrabalho na secretaria e falhas de
              comunicação entre equipes.
            </p>
          </div>

          <v-row>
            <v-col v-for="item in funcionalidades" :key="item.titulo" cols="12" sm="6" lg="4">
              <v-card class="pa-5 h-100 rounded-lg" elevation="2">
                <v-avatar :color="item.cor" variant="tonal" size="46" class="mb-4">
                  <v-icon :icon="item.icone" size="24" />
                </v-avatar>
                <h3 class="text-subtitle-1 font-weight-bold text-secondary mb-2">
                  {{ item.titulo }}
                </h3>
                <p class="text-body-2 text-medium-emphasis">
                  {{ item.descricao }}
                </p>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== PASSAPORTE ÚNICO & ISOLAMENTO POR FRENTE ==================== -->
      <section id="passaporte" class="py-12 py-md-16 bg-white border-t border-b">
        <v-container style="max-width: 1200px">
          <v-row align="center">
            <v-col cols="12" md="6">
              <div class="text-overline font-weight-bold text-primary">
                ARQUITETURA PAROQUIAL INTELIGENTE
              </div>
              <h2 class="text-h5 text-sm-h4 font-weight-bold text-secondary mb-4">
                Cada frente com sua autonomia. O histórico do servo unificado na paróquia.
              </h2>
              <p class="text-body-2 text-sm-body-1 text-medium-emphasis mb-4">
                No <strong>AcampaGestão</strong>, a direção do <em>JOAM</em> não enxerga o caixa nem
                a divisão de equipes do <em>Acampamento de Casais</em> ou do <em>Mirim</em>. Ao
                mesmo tempo, todas compartilham o mesmo <strong>Banco Único de Servos</strong>.
              </p>

              <v-list density="compact" class="bg-transparent pa-0">
                <v-list-item class="px-0">
                  <template #prepend>
                    <v-icon icon="mdi-check-decagram" color="primary" class="mr-3" />
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium text-wrap">
                    Autopreenchimento pelo CPF nas próximas inscrições de equipe
                  </v-list-item-title>
                </v-list-item>

                <v-list-item class="px-0">
                  <template #prepend>
                    <v-icon icon="mdi-check-decagram" color="primary" class="mr-3" />
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium text-wrap">
                    Registro de múltiplos acampamentos concluídos por pessoa
                  </v-list-item-title>
                </v-list-item>

                <v-list-item class="px-0">
                  <template #prepend>
                    <v-icon icon="mdi-check-decagram" color="primary" class="mr-3" />
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium text-wrap">
                    Promoção automática de campistas concluintes para o Banco de Servos
                  </v-list-item-title>
                </v-list-item>

                <v-list-item class="px-0">
                  <template #prepend>
                    <v-icon icon="mdi-check-decagram" color="primary" class="mr-3" />
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-medium text-wrap">
                    Alerta automático caso um servo tenha filho inscrito como campista
                  </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-col>

            <v-col cols="12" md="6" class="mt-6 mt-md-0">
              <v-row dense>
                <v-col cols="12" sm="6">
                  <v-card variant="outlined" class="pa-4 bg-background h-100">
                    <div class="d-flex align-center mb-2">
                      <v-icon icon="mdi-lock-outline" color="primary" class="mr-2" />
                      <strong class="text-secondary">Frentes Isoladas</strong>
                    </div>
                    <p class="text-caption text-medium-emphasis mb-2">
                      Login exclusivo por frente com isolamento de:
                    </p>
                    <div class="d-flex flex-wrap ga-1">
                      <v-chip size="x-small" color="secondary" variant="tonal">Livro Caixa</v-chip>
                      <v-chip size="x-small" color="secondary" variant="tonal">14 Equipes</v-chip>
                      <v-chip size="x-small" color="secondary" variant="tonal">Campistas</v-chip>
                      <v-chip size="x-small" color="secondary" variant="tonal">Formações</v-chip>
                    </div>
                  </v-card>
                </v-col>

                <v-col cols="12" sm="6">
                  <v-card variant="outlined" class="pa-4 bg-background h-100">
                    <div class="d-flex align-center mb-2">
                      <v-icon icon="mdi-share-variant-outline" color="success" class="mr-2" />
                      <strong class="text-secondary">Banco Compartilhado</strong>
                    </div>
                    <p class="text-caption text-medium-emphasis mb-2">
                      Passaporte Único cruzado entre direções:
                    </p>
                    <div class="d-flex flex-wrap ga-1">
                      <v-chip size="x-small" color="success" variant="tonal"
                        >Acamp. Concluídos</v-chip
                      >
                      <v-chip size="x-small" color="success" variant="tonal">Elegibilidade</v-chip>
                      <v-chip size="x-small" color="success" variant="tonal"
                        >Alertas Médicos</v-chip
                      >
                      <v-chip size="x-small" color="success" variant="tonal">Coordenações</v-chip>
                    </div>
                  </v-card>
                </v-col>

                <v-col cols="12" class="mt-2">
                  <v-card class="pa-4 bg-secondary text-white">
                    <div
                      class="d-flex flex-column flex-sm-row justify-space-between align-sm-center ga-2"
                    >
                      <div>
                        <div class="text-subtitle-2 font-weight-bold">
                          Portal de Pagamento Online para Pais e Servos
                        </div>
                        <div class="text-caption text-blue-lighten-3">
                          Baixa automática no painel financeiro ao confirmar Pix ou Cartão de
                          Crédito.
                        </div>
                      </div>
                      <v-chip color="success" variant="flat" size="small" class="font-weight-bold">
                        Sem Comprovante no WhatsApp
                      </v-chip>
                    </div>
                  </v-card>
                </v-col>
              </v-row>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== PLANOS E PREÇOS ==================== -->
      <section id="planos" class="py-12 py-md-16">
        <v-container style="max-width: 1200px">
          <div class="text-center mx-auto mb-8" style="max-width: 720px">
            <div class="text-overline font-weight-bold text-primary">PLANOS SAAS</div>
            <h2 class="text-h5 text-sm-h4 font-weight-bold text-secondary mb-3">
              Comece por uma frente ou implante na paróquia inteira
            </h2>
            <p class="text-body-2 text-sm-body-1 text-medium-emphasis mb-5">
              Você pode iniciar com apenas uma frente e fazer upgrade a qualquer momento sem perder
              nenhum dado cadastrado.
            </p>

            <v-btn-toggle
              v-model="cicloCobranca"
              mandatory
              color="primary"
              variant="outlined"
              divided
              density="comfortable"
            >
              <v-btn value="ANUAL" class="text-caption text-sm-body-2 font-weight-bold">
                Anual (Economize 20%)
              </v-btn>
              <v-btn value="MENSAL" class="text-caption text-sm-body-2 font-weight-bold">
                Mensal
              </v-btn>
            </v-btn-toggle>
          </div>

          <v-row align="stretch">
            <v-col v-for="plano in planos" :key="plano.codigo" cols="12" md="4">
              <v-card
                class="pa-5 pa-sm-6 h-100 d-flex flex-column rounded-xl"
                :elevation="plano.destaque ? 8 : 2"
                :style="plano.destaque ? 'border: 2px solid #1E3A8A;' : ''"
              >
                <div class="d-flex justify-space-between align-center mb-2">
                  <span class="text-h6 font-weight-bold text-secondary">{{ plano.nome }}</span>
                  <v-chip
                    v-if="plano.destaque"
                    color="primary"
                    variant="flat"
                    size="x-small"
                    class="font-weight-bold"
                  >
                    MAIS ESCOLHIDO
                  </v-chip>
                </div>

                <p class="text-caption text-medium-emphasis mb-4">
                  {{ plano.subtitulo }}
                </p>

                <div class="mb-5">
                  <span class="text-h4 font-weight-bold text-primary">
                    {{ cicloCobranca === "ANUAL" ? plano.precoAnual : plano.precoMensal }}
                  </span>
                  <span class="text-caption text-medium-emphasis">/mês</span>
                  <div class="text-caption text-medium-emphasis mt-1">
                    {{
                      cicloCobranca === "ANUAL"
                        ? "Cobrado anualmente"
                        : "Sem fidelidade, cancele quando quiser"
                    }}
                  </div>
                </div>

                <v-divider class="mb-4" />

                <v-list density="compact" class="bg-transparent pa-0 mb-6 flex-grow-1">
                  <v-list-item
                    v-for="beneficio in plano.beneficios"
                    :key="beneficio"
                    class="px-0 min-h-0 mb-1"
                  >
                    <template #prepend>
                      <v-icon icon="mdi-check" color="success" size="18" class="mr-2" />
                    </template>
                    <v-list-item-title class="text-body-2 text-wrap">
                      {{ beneficio }}
                    </v-list-item-title>
                  </v-list-item>
                </v-list>

                <v-btn
                  :color="plano.destaque ? 'primary' : 'secondary'"
                  :variant="plano.destaque ? 'flat' : 'outlined'"
                  size="large"
                  block
                  class="font-weight-bold"
                  to="/login"
                >
                  {{ plano.cta }}
                </v-btn>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== PERGUNTAS FREQUENTES (FAQ) ==================== -->
      <section id="faq" class="py-12 py-md-16 bg-white border-t">
        <v-container style="max-width: 880px">
          <div class="text-center mb-8">
            <div class="text-overline font-weight-bold text-primary">TIRE SUAS DÚVIDAS</div>
            <h2 class="text-h5 text-sm-h4 font-weight-bold text-secondary">Perguntas Frequentes</h2>
          </div>

          <v-expansion-panels variant="accordion">
            <v-expansion-panel
              v-for="faq in perguntasFrequentes"
              :key="faq.pergunta"
              :title="faq.pergunta"
              :text="faq.resposta"
            />
          </v-expansion-panels>
        </v-container>
      </section>

      <!-- ==================== CTA FINAL ==================== -->
      <section class="bg-primary text-white py-10 py-md-14">
        <v-container style="max-width: 960px" class="text-center">
          <h2 class="text-h5 text-sm-h4 font-weight-bold mb-3">
            Pronto para organizar o próximo acampamento da sua paróquia?
          </h2>
          <p
            class="text-body-2 text-sm-body-1 text-blue-lighten-4 mb-6 mx-auto"
            style="max-width: 640px"
          >
            Crie o ambiente da sua paróquia em menos de 2 minutos e já compartilhe os links de
            inscrição para campistas e equipe de trabalho.
          </p>
          <v-btn
            color="white"
            size="x-large"
            variant="flat"
            class="text-primary font-weight-bold px-8"
            to="/login"
          >
            Criar Conta da Paróquia
          </v-btn>
        </v-container>
      </section>
    </v-main>

    <!-- ==================== RODAPÉ ==================== -->
    <v-footer class="bg-secondary text-white py-8">
      <v-container style="max-width: 1200px">
        <v-row>
          <v-col cols="12" md="5">
            <div class="d-flex align-center mb-2">
              <v-icon icon="mdi-fire" color="blue-lighten-2" class="mr-2" />
              <span class="text-subtitle-1 font-weight-bold">AcampaGestão</span>
            </div>
            <p class="text-caption text-blue-lighten-3">
              Plataforma de gestão paroquial para acampamentos católicos: inscrições, equipes,
              formações, financeiro e Passaporte Único com conformidade LGPD.
            </p>
          </v-col>

          <v-col cols="6" md="3">
            <div class="text-caption font-weight-bold text-uppercase text-blue-lighten-2 mb-2">
              Plataforma
            </div>
            <div class="d-flex flex-column ga-1 text-caption">
              <a
                href="#recursos"
                class="text-white text-decoration-none"
                @click.prevent="scrollToSection('recursos')"
              >
                Funcionalidades
              </a>
              <a
                href="#passaporte"
                class="text-white text-decoration-none"
                @click.prevent="scrollToSection('passaporte')"
              >
                Passaporte Único
              </a>
              <a
                href="#planos"
                class="text-white text-decoration-none"
                @click.prevent="scrollToSection('planos')"
              >
                Planos SaaS
              </a>
            </div>
          </v-col>

          <v-col cols="6" md="4">
            <div class="text-caption font-weight-bold text-uppercase text-blue-lighten-2 mb-2">
              Acesso e Privacidade
            </div>
            <div class="d-flex flex-column ga-1 text-caption">
              <router-link to="/login" class="text-white text-decoration-none">
                Área da Direção / Secretaria
              </router-link>
              <router-link to="/termos-lgpd" class="text-white text-decoration-none">
                Termos de Uso e Política LGPD
              </router-link>
            </div>
          </v-col>
        </v-row>

        <v-divider class="my-6 border-opacity-25" />

        <div class="text-center text-caption text-blue-lighten-3">
          © {{ new Date().getFullYear() }} AcampaGestão. Todos os direitos reservados.
        </div>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script setup>
import { ref } from "vue";
import { useDisplay } from "vuetify";

const { smAndDown } = useDisplay();

const drawerMobile = ref(false);
const cicloCobranca = ref("ANUAL");

const funcionalidades = [
  {
    titulo: "Passaporte Único por CPF",
    descricao:
      "Registra todos os acampamentos concluídos pelo servo (Mirim, FAC, JOAM, Juvenil, Sênior, Casais) e consolida seu histórico em toda a paróquia.",
    icone: "mdi-card-account-details-outline",
    cor: "primary",
  },
  {
    titulo: "Elegibilidade Automática",
    descricao:
      "Valida regras de caminhada e pré-requisitos de cada frente no ato da inscrição, alertando a direção antes mesmo da divisão das equipes.",
    icone: "mdi-shield-check-outline",
    cor: "success",
  },
  {
    titulo: "Inscrições e Checkout Online",
    descricao:
      "Links públicos para campistas e equipe com autopreenchimento por CPF, aceite LGPD e pagamento via Pix ou Cartão de Crédito com baixa automática.",
    icone: "mdi-cash-fast",
    cor: "info",
  },
  {
    titulo: "Divisão das 14 Equipes",
    descricao:
      "Organize coordenadores e servos por equipe com filtros rápidos, restrições médicas em destaque e aviso de pais servindo com filhos campistas.",
    icone: "mdi-account-group-outline",
    cor: "secondary",
  },
  {
    titulo: "Chamada de Formações",
    descricao:
      "Controle presença, falta justificada e falta injustificada nos encontros preparatórios com alerta automático ao atingir o limite configurado.",
    icone: "mdi-calendar-check-outline",
    cor: "warning",
  },
  {
    titulo: "Livro Caixa e Prestação de Contas",
    descricao:
      "Acompanhe entradas de inscrições, doações, promoções, saídas e saldo líquido em tempo real com total isolamento financeiro entre frentes.",
    icone: "mdi-finance",
    cor: "success",
  },
];

const planos = [
  {
    codigo: "FRENTE_UNICA",
    nome: "Frente Única",
    subtitulo: "Ideal para uma coordenação iniciar a organização digital do seu acampamento.",
    precoAnual: "R$ 79",
    precoMensal: "R$ 99",
    destaque: false,
    cta: "Começar com 1 Frente",
    beneficios: [
      "1 frente ativa (ex.: FAC, JOAM ou Casais)",
      "Edições e campistas ilimitados na frente",
      "Links públicos de inscrição e checkout Pix/Cartão",
      "Controle de formações, equipes e livro caixa",
      "Upgrade para Paróquia Completa a qualquer momento",
    ],
  },
  {
    codigo: "PAROQUIA_COMPLETA",
    nome: "Paróquia Completa",
    subtitulo: "Todas as frentes da paróquia conectadas pelo Passaporte Único por CPF.",
    precoAnual: "R$ 189",
    precoMensal: "R$ 239",
    destaque: true,
    cta: "Implantar na Paróquia",
    beneficios: [
      "Frentes ilimitadas (Mirim, FAC, JOAM, Juvenil, Sênior, Casais)",
      "Passaporte Único compartilhado entre todas as direções",
      "Validação automática de acampamentos concluídos",
      "Isolamento financeiro e operacional por direção",
      "Promoção automática de campistas para servos ao encerrar edição",
    ],
  },
  {
    codigo: "REDE_FORANIA",
    nome: "Rede / Forania",
    subtitulo: "Para paróquias com múltiplas capelas ou coordenações regionais.",
    precoAnual: "R$ 379",
    precoMensal: "R$ 469",
    destaque: false,
    cta: "Contratar Rede / Forania",
    beneficios: [
      "Múltiplas paróquias ou comunidades vinculadas",
      "Histórico cruzado de servos entre paróquias da rede",
      "Importação assistida de planilhas históricas",
      "Configuração personalizada de equipes e pré-requisitos",
      "Suporte prioritário para secretarias e tesourarias",
    ],
  },
];

const perguntasFrequentes = [
  {
    pergunta: "Uma frente consegue ver o caixa ou as equipes de outra frente da mesma paróquia?",
    resposta:
      "Não. Cada frente possui login e senha próprios com isolamento total de edições, campistas, divisão de equipes, formações e livro caixa. Apenas o cadastro básico do Passaporte Único (CPF, caminhada e histórico de participação) é compartilhado para facilitar as inscrições.",
  },
  {
    pergunta: "Como funciona o registro de múltiplos acampamentos concluídos?",
    resposta:
      "Na inscrição ou na ficha do servo no Banco Único, é possível selecionar todos os acampamentos que a pessoa já concluiu (por exemplo: Mirim, FAC, JOAM e Acampamento de Casais). Além disso, ao finalizar uma edição, os campistas concluintes podem ser promovidos automaticamente para o Banco de Servos.",
  },
  {
    pergunta: "Os pais e servos precisam criar senha para pagar a taxa de inscrição?",
    resposta:
      "Não. Após preencher o formulário público de inscrição, o participante acessa o portal de pagamento da edição e pode quitar a taxa via Pix ou Cartão de Crédito, com atualização automática do status financeiro no painel.",
  },
  {
    pergunta: "O sistema atende às exigências da LGPD para dados de menores e saúde?",
    resposta:
      "Sim. Os formulários exigem aceite explícito dos termos da LGPD, possuem política de privacidade dedicada e mantêm dados sensíveis (alergias, medicamentos de uso contínuo e alertas médicos) restritos às coordenações autorizadas.",
  },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
}

function navegarMobile(id) {
  drawerMobile.value = false;
  setTimeout(() => scrollToSection(id), 150);
}
</script>
