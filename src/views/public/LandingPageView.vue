<template>
  <div class="landing-page bg-background">
    <!-- ==================== HEADER FIXO ==================== -->
    <header class="landing-header border-b">
      <v-container class="py-3 d-flex align-center justify-space-between">
        <div class="d-flex align-center ga-3">
          <v-avatar color="primary" size="38" class="elevation-2">
            <v-icon icon="mdi-tent" color="white" size="22" />
          </v-avatar>
          <div>
            <div class="text-subtitle-1 font-weight-bold text-white" style="line-height: 1.1">
              AcampaGestão
            </div>
            <div class="text-caption text-blue-lighten-3 d-none d-sm-block">
              Gestão de Acampamentos Paroquiais
            </div>
          </div>
        </div>

        <nav
          aria-label="Navegação principal"
          class="d-none d-md-flex align-center ga-6 text-body-2 font-weight-medium"
        >
          <a href="#comparativo" class="nav-link">Por que usar</a>
          <a href="#como-funciona" class="nav-link">Como funciona</a>
          <a href="#funcionalidades" class="nav-link">Funcionalidades</a>
          <a href="#telas" class="nav-link">Telas do Sistema</a>
          <a href="#planos" class="nav-link">Planos</a>
          <a href="#faq" class="nav-link">Dúvidas</a>
        </nav>

        <div class="d-flex align-center ga-2">
          <v-btn variant="text" color="white" size="small" to="/login"> Entrar </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            size="small"
            class="font-weight-bold px-4"
            to="/login?modo=cadastro"
          >
            Testar 5 Dias Grátis
          </v-btn>
        </div>
      </v-container>
    </header>

    <main>
      <!-- ==================== HERO SECTION ==================== -->
      <section class="hero-section text-white py-12 py-md-16">
        <v-container>
          <v-row align="center">
            <v-col cols="12" lg="6">
              <v-chip
                color="primary"
                variant="flat"
                size="small"
                prepend-icon="mdi-star-four-points"
                class="font-weight-bold mb-4"
              >
                5 DIAS GRÁTIS • SEM CARTÃO DE CRÉDITO
              </v-chip>

              <h1 class="text-h4 text-sm-h3 font-weight-bold mb-4" style="line-height: 1.18">
                A gestão completa do seu Acampamento Paroquial — da inscrição ao fechamento de
                caixa.
              </h1>

              <p class="text-body-1 text-blue-lighten-4 mb-6" style="line-height: 1.65">
                Substitua formulários soltos e planilhas por um sistema feito para a realidade
                católica: <strong>Passaporte Único por CPF</strong>, divisão inteligente das
                <strong>14 equipes</strong>, ficha médica com <strong>protocolos SOS</strong>,
                camisetas Tema e Servir e prestação de contas transparente para o pároco.
              </p>

              <div class="d-flex flex-wrap ga-3 mb-6">
                <v-btn
                  color="primary"
                  size="x-large"
                  prepend-icon="mdi-rocket-launch"
                  class="font-weight-bold px-6"
                  to="/login?modo=cadastro"
                >
                  Criar Ambiente da Paróquia
                </v-btn>

                <v-btn
                  variant="outlined"
                  color="white"
                  size="x-large"
                  prepend-icon="mdi-play-circle-outline"
                  href="#telas"
                >
                  Explorar Telas
                </v-btn>
              </div>

              <div class="d-flex flex-wrap ga-4 text-caption text-blue-lighten-3">
                <span class="d-flex align-center ga-1">
                  <v-icon icon="mdi-check-circle" size="16" color="success" />
                  0% comissão sobre inscrições
                </span>
                <span class="d-flex align-center ga-1">
                  <v-icon icon="mdi-check-circle" size="16" color="success" />
                  Direto no Pix da paróquia
                </span>
                <span class="d-flex align-center ga-1">
                  <v-icon icon="mdi-check-circle" size="16" color="success" />
                  LGPD & Direito de Imagem
                </span>
              </div>
            </v-col>

            <!-- Vitrine Visual Hero (Painel Executivo Realista) -->
            <v-col cols="12" lg="6" class="mt-8 mt-lg-0">
              <v-card class="rounded-xl overflow-hidden text-secondary hero-mockup" elevation="16">
                <!-- Barra estilo navegador -->
                <div class="bg-grey-darken-4 px-4 py-2 d-flex align-center justify-space-between">
                  <div class="d-flex ga-1">
                    <span class="dot bg-error" />
                    <span class="dot bg-warning" />
                    <span class="dot bg-success" />
                  </div>
                  <span class="text-caption text-grey-lighten-1">
                    app.acampagestao.com.br/app/dashboard
                  </span>
                  <v-chip size="x-small" color="success" variant="flat" class="font-weight-bold">
                    Frente: FAC
                  </v-chip>
                </div>

                <div class="pa-4 pa-sm-5 bg-background">
                  <!-- Cabeçalho da Edição no Mockup -->
                  <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-4">
                    <div>
                      <div
                        class="text-overline text-primary font-weight-bold"
                        style="line-height: 1.1"
                      >
                        PARÓQUIA SÃO JOSÉ • EDIÇÃO ATIVA
                      </div>
                      <div class="text-h6 font-weight-bold">18º FAC — Formação de Adolescentes</div>
                    </div>
                    <v-chip
                      color="primary"
                      variant="tonal"
                      size="small"
                      prepend-icon="mdi-account-check"
                    >
                      142 Servos • 96 Campistas
                    </v-chip>
                  </div>

                  <!-- KPIs Rápidos -->
                  <v-row dense class="mb-3">
                    <v-col cols="4">
                      <v-card variant="outlined" class="pa-2 pa-sm-3 bg-white text-center">
                        <div class="text-caption text-medium-emphasis">Arrecadado</div>
                        <div
                          class="text-subtitle-2 text-sm-subtitle-1 font-weight-bold text-success"
                        >
                          R$ 24.850
                        </div>
                      </v-card>
                    </v-col>
                    <v-col cols="4">
                      <v-card variant="outlined" class="pa-2 pa-sm-3 bg-white text-center">
                        <div class="text-caption text-medium-emphasis">Alertas SOS</div>
                        <div class="text-subtitle-2 text-sm-subtitle-1 font-weight-bold text-error">
                          9 fichas
                        </div>
                      </v-card>
                    </v-col>
                    <v-col cols="4">
                      <v-card variant="outlined" class="pa-2 pa-sm-3 bg-white text-center">
                        <div class="text-caption text-medium-emphasis">Camisetas</div>
                        <div
                          class="text-subtitle-2 text-sm-subtitle-1 font-weight-bold text-primary"
                        >
                          218 unid.
                        </div>
                      </v-card>
                    </v-col>
                  </v-row>

                  <!-- Cards de Equipes com Alertas Reais -->
                  <v-row dense>
                    <v-col cols="12" sm="6">
                      <v-card variant="outlined" class="bg-white overflow-hidden h-100">
                        <div
                          class="bg-secondary text-white px-3 py-2 d-flex justify-space-between align-center text-caption font-weight-bold"
                        >
                          <span>EQUIPE ANJOS</span>
                          <span>12 servos • 4 1º servir</span>
                        </div>
                        <div class="pa-2 d-flex flex-column ga-2">
                          <div
                            class="pa-2 rounded border"
                            style="border-left: 3px solid #1e3a8a !important"
                          >
                            <div class="d-flex justify-space-between text-caption font-weight-bold">
                              <span>Lucas Mendes</span>
                              <v-chip size="x-small" color="primary" variant="flat">COORD</v-chip>
                            </div>
                            <div class="d-flex flex-wrap ga-1 mt-1">
                              <v-chip size="x-small" color="secondary" variant="outlined">
                                Fez JOAM
                              </v-chip>
                              <v-chip size="x-small" color="success" variant="tonal">Pago</v-chip>
                            </div>
                          </div>

                          <div class="pa-2 rounded border">
                            <div class="text-caption font-weight-bold">Mariana Costa</div>
                            <div class="d-flex flex-wrap ga-1 mt-1">
                              <v-chip size="x-small" color="info" variant="outlined">
                                1º Servir
                              </v-chip>
                              <v-chip size="x-small" color="warning" variant="tonal">
                                Parcial (Falta R$ 35)
                              </v-chip>
                            </div>
                          </div>
                        </div>
                      </v-card>
                    </v-col>

                    <v-col cols="12" sm="6">
                      <v-card variant="outlined" class="bg-white overflow-hidden h-100">
                        <div
                          class="bg-secondary text-white px-3 py-2 d-flex justify-space-between align-center text-caption font-weight-bold"
                        >
                          <span>EQUIPE COZINHA</span>
                          <span>18 servos • 2 alertas</span>
                        </div>
                        <div class="pa-2 d-flex flex-column ga-2">
                          <div class="pa-2 rounded border">
                            <div class="text-caption font-weight-bold">Roberto Almeida</div>
                            <div class="d-flex flex-wrap ga-1 mt-1">
                              <v-chip size="x-small" color="error" variant="tonal">
                                Filho(a) Campista
                              </v-chip>
                              <v-chip size="x-small" color="success" variant="tonal">Pago</v-chip>
                            </div>
                          </div>

                          <div class="pa-2 rounded border">
                            <div class="text-caption font-weight-bold">Fernanda Lima</div>
                            <div class="d-flex flex-wrap ga-1 mt-1">
                              <v-chip size="x-small" color="secondary" variant="outlined">
                                Música — JOAM
                              </v-chip>
                              <v-chip size="x-small" color="error" variant="outlined">
                                SOS Asma
                              </v-chip>
                            </div>
                          </div>
                        </div>
                      </v-card>
                    </v-col>
                  </v-row>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== BARRA DE IMPACTO ==================== -->
      <section class="bg-white border-b py-7">
        <v-container>
          <v-row class="text-center">
            <v-col cols="6" md="3">
              <div class="text-h5 font-weight-bold text-primary">Passaporte Único</div>
              <div class="text-caption text-medium-emphasis">
                CPF preenche ficha e histórico automaticamente
              </div>
            </v-col>
            <v-col cols="6" md="3">
              <div class="text-h5 font-weight-bold text-primary">14 Equipes</div>
              <div class="text-caption text-medium-emphasis">
                Catálogo padrão pronto + equipes personalizadas
              </div>
            </v-col>
            <v-col cols="6" md="3">
              <div class="text-h5 font-weight-bold text-primary">0% Taxa SaaS</div>
              <div class="text-caption text-medium-emphasis">
                Sobre as taxas pagas por campistas e servos
              </div>
            </v-col>
            <v-col cols="6" md="3">
              <div class="text-h5 font-weight-bold text-primary">100% Isolado</div>
              <div class="text-caption text-medium-emphasis">
                Cada frente com seu próprio login e dados
              </div>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== ANTES VS DEPOIS ==================== -->
      <section id="comparativo" class="py-14">
        <v-container>
          <div class="text-center mx-auto mb-10" style="max-width: 740px">
            <div class="text-overline text-primary font-weight-bold">CHEGA DE IMPROVISO</div>
            <h2 class="text-h4 font-weight-bold text-secondary mb-3">
              O que muda quando a Direção troca planilhas pelo AcampaGestão
            </h2>
            <p class="text-body-1 text-medium-emphasis">
              Cada edição envolve centenas de fichas, remédios, camisetas e acertos financeiros.
              Veja a diferença na rotina da coordenação:
            </p>
          </div>

          <v-row align="stretch">
            <v-col cols="12" md="6">
              <v-card variant="outlined" class="pa-6 h-100 rounded-xl bg-white">
                <div class="d-flex align-center ga-2 mb-4">
                  <v-avatar color="error" variant="tonal" size="36">
                    <v-icon icon="mdi-close-thick" color="error" size="20" />
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold text-secondary">
                    Organização Tradicional (Planilhas & Forms)
                  </h3>
                </div>

                <div class="d-flex flex-column ga-3 text-body-2 text-medium-emphasis">
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-minus-circle-outline" color="error" size="18" class="mt-1" />
                    <span>
                      A cada acampamento, todos precisam preencher os mesmos dados do zero em um
                      formulário novo.
                    </span>
                  </div>
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-minus-circle-outline" color="error" size="18" class="mt-1" />
                    <span>
                      Risco de escalar alguém que ainda não fez o acampamento exigido ou colocar pai
                      na mesma equipe do filho campista.
                    </span>
                  </div>
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-minus-circle-outline" color="error" size="18" class="mt-1" />
                    <span>
                      Fichas médicas em papel solto, sem destaque claro para bombinha SOS ou horário
                      de medicação controlada.
                    </span>
                  </div>
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-minus-circle-outline" color="error" size="18" class="mt-1" />
                    <span>
                      Conferência manual de dezenas de comprovantes Pix no WhatsApp para saber quem
                      pagou taxa + camiseta.
                    </span>
                  </div>
                </div>
              </v-card>
            </v-col>

            <v-col cols="12" md="6">
              <v-card
                class="pa-6 h-100 rounded-xl bg-white"
                elevation="4"
                style="border: 2px solid #1e3a8a"
              >
                <div class="d-flex align-center ga-2 mb-4">
                  <v-avatar color="success" variant="flat" size="36">
                    <v-icon icon="mdi-check-bold" color="white" size="20" />
                  </v-avatar>
                  <h3 class="text-h6 font-weight-bold text-secondary">
                    Com o AcampaGestão na sua Paróquia
                  </h3>
                </div>

                <div class="d-flex flex-column ga-3 text-body-2">
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-check-circle" color="success" size="18" class="mt-1" />
                    <span>
                      <strong>Passaporte Único por CPF:</strong> campistas concluídos viram servos
                      com 1 clique e já chegam com ficha e histórico prontos.
                    </span>
                  </div>
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-check-circle" color="success" size="18" class="mt-1" />
                    <span>
                      <strong>Alertas inteligentes na divisão:</strong> sinaliza filho(a) campista,
                      serviço em outro acampamento, 1º servir e caminhada exigida.
                    </span>
                  </div>
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-check-circle" color="success" size="18" class="mt-1" />
                    <span>
                      <strong>Enfermaria digital com SOS:</strong> separa remédios de horário fixo
                      de protocolos de emergência (asma, alergias) com filtro rápido.
                    </span>
                  </div>
                  <div class="d-flex align-start ga-2">
                    <v-icon icon="mdi-check-circle" color="success" size="18" class="mt-1" />
                    <span>
                      <strong>Financeiro automático:</strong> soma taxa + Camiseta Tema + Camiseta
                      Servir, gera link individual por CPF e fecha o Livro Caixa.
                    </span>
                  </div>
                </div>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== COMO FUNCIONA (4 PASSOS) ==================== -->
      <section id="como-funciona" class="py-14 bg-white border-t border-b">
        <v-container>
          <div class="text-center mx-auto mb-10" style="max-width: 720px">
            <div class="text-overline text-primary font-weight-bold">FLUXO SIMPLES E GUIADO</div>
            <h2 class="text-h4 font-weight-bold text-secondary mb-3">
              Como funciona na prática em 4 passos
            </h2>
            <p class="text-body-1 text-medium-emphasis">
              Do cadastro inicial da frente até a promoção dos campistas no encerramento.
            </p>
          </div>

          <v-row>
            <v-col
              v-for="(passo, index) in passosFluxo"
              :key="passo.titulo"
              cols="12"
              sm="6"
              md="3"
            >
              <v-card variant="outlined" class="pa-5 h-100 rounded-xl bg-background">
                <div class="d-flex justify-space-between align-center mb-3">
                  <v-chip color="primary" variant="flat" size="small" class="font-weight-bold">
                    PASSO {{ index + 1 }}
                  </v-chip>
                  <v-icon :icon="passo.icone" color="secondary" size="26" />
                </div>
                <h3 class="text-subtitle-1 font-weight-bold text-secondary mb-2">
                  {{ passo.titulo }}
                </h3>
                <p class="text-body-2 text-medium-emphasis mb-0">
                  {{ passo.descricao }}
                </p>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== GRADE COMPLETA DE FUNCIONALIDADES ==================== -->
      <section id="funcionalidades" class="py-14">
        <v-container>
          <div class="text-center mx-auto mb-10" style="max-width: 760px">
            <div class="text-overline text-primary font-weight-bold">
              TUDO O QUE A DIREÇÃO PRECISA
            </div>
            <h2 class="text-h4 font-weight-bold text-secondary mb-3">
              Funcionalidades pensadas para os bastidores do acampamento
            </h2>
            <p class="text-body-1 text-medium-emphasis">
              Cada detalhe foi construído a partir da rotina real de equipes de trabalho,
              secretaria, tesouraria e enfermaria.
            </p>
          </div>

          <v-row>
            <v-col v-for="func in todasFuncionalidades" :key="func.titulo" cols="12" sm="6" md="4">
              <article class="h-100">
                <v-card class="pa-6 h-100 rounded-xl feature-card" elevation="2">
                  <div class="d-flex justify-space-between align-start mb-4">
                    <v-avatar color="primary" variant="tonal" size="48">
                      <v-icon :icon="func.icone" color="primary" size="26" />
                    </v-avatar>
                    <v-chip
                      size="x-small"
                      color="secondary"
                      variant="tonal"
                      class="font-weight-bold"
                    >
                      {{ func.categoria }}
                    </v-chip>
                  </div>

                  <h3 class="text-h6 font-weight-bold text-secondary mb-2">
                    {{ func.titulo }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-0">
                    {{ func.descricao }}
                  </p>
                </v-card>
              </article>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== VITRINE DE TELAS / PRINTS INTERATIVOS ==================== -->
      <section id="telas" class="py-14 bg-white border-t border-b">
        <v-container>
          <div class="text-center mx-auto mb-8" style="max-width: 760px">
            <div class="text-overline text-primary font-weight-bold">CONHEÇA POR DENTRO</div>
            <h2 class="text-h4 font-weight-bold text-secondary mb-3">
              Explore os 6 módulos principais do AcampaGestão
            </h2>
            <p class="text-body-1 text-medium-emphasis">
              Alterne entre as abas abaixo para ver como a coordenação visualiza e opera cada área.
            </p>
          </div>

          <div class="d-flex justify-center mb-8">
            <v-btn-toggle
              v-model="telaAtiva"
              color="primary"
              mandatory
              variant="outlined"
              class="flex-wrap justify-center"
            >
              <v-btn value="equipes" prepend-icon="mdi-account-group">14 Equipes & Alertas</v-btn>
              <v-btn value="passaporte" prepend-icon="mdi-card-account-details">
                Passaporte & Histórico
              </v-btn>
              <v-btn value="saude" prepend-icon="mdi-medical-bag">Enfermaria & SOS</v-btn>
              <v-btn value="camisetas" prepend-icon="mdi-tshirt-crew">Camisetas & Cobrança</v-btn>
              <v-btn value="formacoes" prepend-icon="mdi-clipboard-check">Chamada & Faltas</v-btn>
              <v-btn value="financeiro" prepend-icon="mdi-finance">Livro Caixa</v-btn>
            </v-btn-toggle>
          </div>

          <!-- Tela 1: Divisão das 14 Equipes -->
          <v-card v-if="telaAtiva === 'equipes'" class="rounded-xl overflow-hidden" elevation="6">
            <v-row no-gutters>
              <v-col
                cols="12"
                md="5"
                class="bg-secondary text-white pa-6 pa-md-8 d-flex flex-column justify-center"
              >
                <v-chip size="small" color="primary" variant="flat" class="align-self-start mb-3">
                  DIVISÃO INTELIGENTE
                </v-chip>
                <h3 class="text-h5 font-weight-bold mb-3">
                  Monte as 14 equipes com equilíbrio e zero conflitos
                </h3>
                <p class="text-body-2 text-blue-lighten-4 mb-4">
                  Remaneje servos com 1 clique, defina coordenadores e acompanhe indicadores em
                  tempo real de cada equipe antes da divulgação oficial.
                </p>
                <ul class="text-body-2 pl-4 d-flex flex-column ga-2">
                  <li>Contagem automática de 1º servir, adultos, homens e mulheres</li>
                  <li>Sinalização vermelha se o servo tem filho(a) campista na edição</li>
                  <li>Filtro instantâneo por talentos (violão, canto, cozinha, enfermagem)</li>
                </ul>
              </v-col>

              <v-col cols="12" md="7" class="pa-6 bg-background d-flex align-center">
                <v-card variant="outlined" class="pa-4 bg-white w-100">
                  <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-3">
                    <span class="font-weight-bold text-secondary">
                      Equipe Evangelização • 14 membros
                    </span>
                    <div class="d-flex flex-wrap ga-1">
                      <v-chip size="x-small" color="info" variant="tonal">4 de 1º servir</v-chip>
                      <v-chip size="x-small" color="primary" variant="tonal">7H / 7M</v-chip>
                    </div>
                  </div>
                  <v-divider class="mb-3" />
                  <div class="d-flex flex-column ga-2">
                    <div
                      class="pa-3 rounded border d-flex flex-wrap justify-space-between align-center ga-2"
                      style="border-left: 4px solid #1e3a8a !important"
                    >
                      <div>
                        <div class="font-weight-bold text-body-2">
                          Gabriel Ferreira
                          <v-chip size="x-small" color="primary" variant="flat" class="ml-1">
                            COORD
                          </v-chip>
                        </div>
                        <div class="text-caption text-medium-emphasis">
                          Violão e Voz • Caminhada: JOAM, Sênior • 26 anos
                        </div>
                      </div>
                      <div class="d-flex ga-1">
                        <v-chip size="x-small" color="secondary" variant="outlined">
                          Música — JOAM (Coord.)
                        </v-chip>
                        <v-chip size="x-small" color="success" variant="flat">Pago</v-chip>
                      </div>
                    </div>

                    <div
                      class="pa-3 rounded border d-flex flex-wrap justify-space-between align-center ga-2"
                    >
                      <div>
                        <div class="font-weight-bold text-body-2">Juliana Martins</div>
                        <div class="text-caption text-medium-emphasis">
                          Enfermagem • Caminhada: FAC • 21 anos
                        </div>
                      </div>
                      <div class="d-flex ga-1">
                        <v-chip size="x-small" color="info" variant="outlined">1º Servir</v-chip>
                        <v-chip size="x-small" color="warning" variant="flat">Parcial</v-chip>
                      </div>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </v-card>

          <!-- Tela 2: Passaporte Único & Histórico -->
          <v-card
            v-else-if="telaAtiva === 'passaporte'"
            class="rounded-xl overflow-hidden"
            elevation="6"
          >
            <v-row no-gutters>
              <v-col
                cols="12"
                md="5"
                class="bg-secondary text-white pa-6 pa-md-8 d-flex flex-column justify-center"
              >
                <v-chip size="small" color="primary" variant="flat" class="align-self-start mb-3">
                  MEMÓRIA DA PARÓQUIA
                </v-chip>
                <h3 class="text-h5 font-weight-bold mb-3">
                  Passaporte Único por CPF e histórico completo de serviço
                </h3>
                <p class="text-body-2 text-blue-lighten-4 mb-4">
                  Quando o servo digita o CPF na inscrição, o sistema recupera contato, sacramentos,
                  cursos de Santo André, caminhada e equipes anteriores.
                </p>
                <ul class="text-body-2 pl-4 d-flex flex-column ga-2">
                  <li>Validação automática de pré-requisitos (ex.: JOAM libera servir no FAC)</li>
                  <li>Registro estruturado de equipes passadas (inclusive de outras paróquias)</li>
                  <li>Promoção automática de campistas concluintes ao encerrar a edição</li>
                </ul>
              </v-col>

              <v-col cols="12" md="7" class="pa-6 bg-background d-flex align-center">
                <v-card variant="outlined" class="pa-4 bg-white w-100">
                  <div class="d-flex justify-space-between align-center mb-3">
                    <div>
                      <div class="text-caption text-medium-emphasis">CPF: 389.***.***-12</div>
                      <div class="text-subtitle-1 font-weight-bold text-secondary">
                        Mariana Aparecida Santos
                      </div>
                    </div>
                    <v-chip size="small" color="success" variant="flat">
                      Apta para servir no FAC
                    </v-chip>
                  </div>

                  <div class="text-caption mb-2">
                    <strong>Acampamentos Concluídos:</strong>
                    <v-chip size="x-small" color="primary" variant="flat" class="ml-1">FAC</v-chip>
                    <v-chip size="x-small" color="primary" variant="flat" class="ml-1">JOAM</v-chip>
                  </div>

                  <div class="text-caption mb-2">
                    <strong>Histórico de Equipes Servidas:</strong>
                  </div>
                  <div class="d-flex flex-wrap ga-1">
                    <v-chip size="x-small" color="primary" variant="tonal">
                      Anjos • 17º FAC (Coord.)
                    </v-chip>
                    <v-chip size="x-small" color="secondary" variant="outlined">
                      Cozinha — 15º FAC
                    </v-chip>
                    <v-chip size="x-small" color="secondary" variant="outlined">
                      Liturgia — 9º JOAM
                    </v-chip>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </v-card>

          <!-- Tela 3: Enfermaria & Ficha SOS -->
          <v-card
            v-else-if="telaAtiva === 'saude'"
            class="rounded-xl overflow-hidden"
            elevation="6"
          >
            <v-row no-gutters>
              <v-col
                cols="12"
                md="5"
                class="bg-secondary text-white pa-6 pa-md-8 d-flex flex-column justify-center"
              >
                <v-chip size="small" color="error" variant="flat" class="align-self-start mb-3">
                  SEGURANÇA CLÍNICA
                </v-chip>
                <h3 class="text-h5 font-weight-bold mb-3">
                  Ficha médica com remédios de horário fixo e protocolos SOS
                </h3>
                <p class="text-body-2 text-blue-lighten-4 mb-4">
                  Campistas e servos informam alergias, tipo sanguíneo e medicações separadas entre
                  uso contínuo (com horários) e emergência/SOS (como bombinha de asma).
                </p>
                <ul class="text-body-2 pl-4 d-flex flex-column ga-2">
                  <li>Filtro rápido na secretaria para listar todos com alerta médico</li>
                  <li>Sinalização explícita de quem NÃO autorizou divulgação de imagem</li>
                  <li>Dados protegidos com aceite LGPD do responsável legal</li>
                </ul>
              </v-col>

              <v-col cols="12" md="7" class="pa-6 bg-background d-flex align-center">
                <v-card variant="outlined" class="pa-4 bg-white w-100">
                  <v-alert type="error" variant="tonal" density="compact" class="mb-3">
                    <strong>Alerta Clínico — Campista #042 (João Pedro):</strong> Alergia severa a
                    dipirona e asma induzida por esforço.
                  </v-alert>

                  <div class="d-flex flex-column ga-2">
                    <div
                      class="pa-2 rounded border bg-background"
                      style="border-left: 4px solid #dc2626 !important"
                    >
                      <div class="d-flex align-center ga-2 text-caption">
                        <v-chip
                          size="x-small"
                          color="error"
                          variant="flat"
                          class="font-weight-bold"
                        >
                          SOS / EMERGÊNCIA
                        </v-chip>
                        <strong>Bombinha Aerolin (Salbutamol)</strong>
                      </div>
                      <div class="text-caption text-medium-emphasis mt-1">
                        <strong>Quando usar:</strong> Em caso de falta de ar ou chiado (2 jatos —
                        fica na enfermaria)
                      </div>
                    </div>

                    <div
                      class="pa-2 rounded border bg-background"
                      style="border-left: 4px solid #1e3a8a !important"
                    >
                      <div class="d-flex align-center ga-2 text-caption">
                        <v-chip
                          size="x-small"
                          color="primary"
                          variant="flat"
                          class="font-weight-bold"
                        >
                          HORÁRIO FIXO
                        </v-chip>
                        <strong>Montelucaste 10mg</strong>
                      </div>
                      <div class="text-caption text-medium-emphasis mt-1">
                        <strong>Horário:</strong> 20:00 (1 comprimido após o jantar)
                      </div>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </v-card>

          <!-- Tela 4: Camisetas & Cobrança -->
          <v-card
            v-else-if="telaAtiva === 'camisetas'"
            class="rounded-xl overflow-hidden"
            elevation="6"
          >
            <v-row no-gutters>
              <v-col
                cols="12"
                md="5"
                class="bg-secondary text-white pa-6 pa-md-8 d-flex flex-column justify-center"
              >
                <v-chip size="small" color="primary" variant="flat" class="align-self-start mb-3">
                  TAXAS & CAMISETAS
                </v-chip>
                <h3 class="text-h5 font-weight-bold mb-3">
                  Camiseta Tema e Camiseta do Servir integradas ao valor devido
                </h3>
                <p class="text-body-2 text-blue-lighten-4 mb-4">
                  O servo escolhe tamanhos separados para cada camiseta (ou opta por não comprar) e
                  já visualiza o total exato antes de confirmar a inscrição.
                </p>
                <ul class="text-body-2 pl-4 d-flex flex-column ga-2">
                  <li>Alterou o preço das camisetas depois? O sistema recalcula todos os saldos</li>
                  <li>Link de pagamento individual por CPF para cobrar pendências no WhatsApp</li>
                  <li>Suporte a pagamento parcial, integral e baixa manual na secretaria</li>
                </ul>
              </v-col>

              <v-col cols="12" md="7" class="pa-6 bg-background d-flex align-center">
                <v-card variant="outlined" class="pa-4 bg-white w-100">
                  <div class="text-subtitle-2 font-weight-bold text-secondary mb-3">
                    Composição Financeira — Pedro Henrique
                  </div>
                  <div class="pa-3 rounded bg-background mb-3 text-body-2">
                    <div class="d-flex justify-space-between">
                      <span>Taxa Base da Equipe:</span>
                      <strong>R$ 81,00</strong>
                    </div>
                    <div class="d-flex justify-space-between mt-1">
                      <span>Camiseta Tema (Tam. G):</span>
                      <strong>+ R$ 35,00</strong>
                    </div>
                    <div class="d-flex justify-space-between mt-1">
                      <span>Camiseta do Servir (Tam. G):</span>
                      <strong>+ R$ 35,00</strong>
                    </div>
                    <v-divider class="my-2" />
                    <div class="d-flex justify-space-between font-weight-bold text-primary">
                      <span>Total Devido:</span>
                      <span>R$ 151,00</span>
                    </div>
                  </div>
                  <div class="d-flex flex-wrap justify-space-between align-center ga-2">
                    <span class="text-caption">Pago: <strong>R$ 81,00</strong></span>
                    <v-chip size="small" color="warning" variant="flat">
                      Parcial (Falta R$ 70,00)
                    </v-chip>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </v-card>

          <!-- Tela 5: Chamada & Faltas -->
          <v-card
            v-else-if="telaAtiva === 'formacoes'"
            class="rounded-xl overflow-hidden"
            elevation="6"
          >
            <v-row no-gutters>
              <v-col
                cols="12"
                md="5"
                class="bg-secondary text-white pa-6 pa-md-8 d-flex flex-column justify-center"
              >
                <v-chip size="small" color="primary" variant="flat" class="align-self-start mb-3">
                  ASSIDUIDADE NA PREPARAÇÃO
                </v-chip>
                <h3 class="text-h5 font-weight-bold mb-3">
                  Chamada digital das formações com alerta de limite de faltas
                </h3>
                <p class="text-body-2 text-blue-lighten-4 mb-4">
                  Defina as datas dos encontros de formação da edição e o limite máximo de faltas. O
                  sistema destaca automaticamente quem atingiu o teto.
                </p>
                <ul class="text-body-2 pl-4 d-flex flex-column ga-2">
                  <li>Marcação rápida: Presente (P), Falta (F) ou Justificada (J)</li>
                  <li>Mostra datas em que o servo avisou indisponibilidade na inscrição</li>
                  <li>Filtro por equipe para cada coordenador acompanhar seu time</li>
                </ul>
              </v-col>

              <v-col cols="12" md="7" class="pa-6 bg-background d-flex align-center">
                <v-card variant="outlined" class="pa-4 bg-white w-100">
                  <div class="d-flex justify-space-between align-center mb-3">
                    <span class="font-weight-bold text-body-2">Formações Preparatórias</span>
                    <v-chip size="x-small" color="info" variant="tonal">Limite: 2 faltas</v-chip>
                  </div>
                  <div class="d-flex flex-column ga-2">
                    <div class="pa-2 rounded border d-flex justify-space-between align-center">
                      <span class="text-body-2">Ana Beatriz Souza (Anjos)</span>
                      <div class="d-flex ga-1">
                        <v-chip size="x-small" color="success" variant="flat">P</v-chip>
                        <v-chip size="x-small" color="success" variant="flat">P</v-chip>
                        <v-chip size="x-small" color="success" variant="flat">P</v-chip>
                      </div>
                    </div>
                    <div
                      class="pa-2 rounded border d-flex justify-space-between align-center bg-red-lighten-5"
                    >
                      <div>
                        <div class="text-body-2 font-weight-bold">Carlos Eduardo (Externa)</div>
                        <div class="text-caption text-error">2 faltas não justificadas</div>
                      </div>
                      <div class="d-flex ga-1">
                        <v-chip size="x-small" color="error" variant="flat">F</v-chip>
                        <v-chip size="x-small" color="success" variant="flat">P</v-chip>
                        <v-chip size="x-small" color="error" variant="flat">F</v-chip>
                      </div>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </v-card>

          <!-- Tela 6: Livro Caixa -->
          <v-card v-else class="rounded-xl overflow-hidden" elevation="6">
            <v-row no-gutters>
              <v-col
                cols="12"
                md="5"
                class="bg-secondary text-white pa-6 pa-md-8 d-flex flex-column justify-center"
              >
                <v-chip size="small" color="success" variant="flat" class="align-self-start mb-3">
                  PRESTAÇÃO DE CONTAS
                </v-chip>
                <h3 class="text-h5 font-weight-bold mb-3">
                  Livro Caixa consolidado para apresentar ao pároco e conselho
                </h3>
                <p class="text-body-2 text-blue-lighten-4 mb-4">
                  As baixas de campistas e equipe somam automaticamente às entradas extras (rifas,
                  promoções, doações) e são abatidas pelas despesas lançadas por categoria.
                </p>
                <ul class="text-body-2 pl-4 d-flex flex-column ga-2">
                  <li>Separação clara entre saldo realizado e valores ainda pendentes a receber</li>
                  <li>Lançamento de notas por categoria (Alimentação, Estrutura, Som, Saúde)</li>
                  <li>Encerramento formal da edição bloqueia edições acidentais no caixa</li>
                </ul>
              </v-col>

              <v-col cols="12" md="7" class="pa-6 bg-background d-flex align-center">
                <v-row dense class="w-100">
                  <v-col cols="6">
                    <v-card variant="outlined" class="pa-3 bg-white">
                      <div class="text-caption text-medium-emphasis">TOTAL ARRECADADO</div>
                      <div class="text-h6 font-weight-bold text-success">R$ 24.850,00</div>
                    </v-card>
                  </v-col>
                  <v-col cols="6">
                    <v-card variant="outlined" class="pa-3 bg-white">
                      <div class="text-caption text-medium-emphasis">TOTAL DE SAÍDAS</div>
                      <div class="text-h6 font-weight-bold text-error">R$ 16.420,00</div>
                    </v-card>
                  </v-col>
                  <v-col cols="12">
                    <v-card variant="outlined" class="pa-3 bg-white mt-1">
                      <div class="d-flex justify-space-between text-caption mb-1">
                        <span>Saldo Líquido da Edição</span>
                        <strong class="text-primary">R$ 8.430,00</strong>
                      </div>
                      <v-progress-linear model-value="66" color="success" height="8" rounded />
                    </v-card>
                  </v-col>
                </v-row>
              </v-col>
            </v-row>
          </v-card>
        </v-container>
      </section>

      <!-- ==================== PLANOS E PREÇOS (MENSAL & ANUAL) ==================== -->
      <section id="planos" class="py-14">
        <v-container>
          <div class="text-center mx-auto mb-8" style="max-width: 720px">
            <div class="text-overline text-primary font-weight-bold">PLANOS TRANSPARENTES</div>
            <h2 class="text-h4 font-weight-bold text-secondary mb-3">
              Escolha o plano ideal para o tamanho da sua Paróquia
            </h2>
            <p class="text-body-1 text-medium-emphasis mb-5">
              Comece com <strong>5 dias grátis</strong> em qualquer plano. Zero comissão sobre as
              inscrições dos campistas e servos.
            </p>

            <!-- Seletor Mensal / Anual -->
            <v-btn-toggle
              v-model="cicloPlano"
              mandatory
              color="primary"
              variant="outlined"
              divided
              class="bg-white"
            >
              <v-btn value="ANUAL" class="font-weight-bold px-6">
                Anual
                <v-chip size="x-small" color="success" variant="flat" class="ml-2">
                  20% OFF
                </v-chip>
              </v-btn>
              <v-btn value="MENSAL" class="font-weight-bold px-6"> Mensal </v-btn>
            </v-btn-toggle>
          </div>

          <v-row align="stretch">
            <v-col v-for="plano in planosExibicao" :key="plano.codigo" cols="12" md="4">
              <v-card
                class="pa-6 h-100 d-flex flex-column justify-space-between rounded-xl"
                :elevation="plano.destaque ? 8 : 2"
                :style="
                  plano.destaque
                    ? 'border: 2px solid #1E3A8A; position: relative;'
                    : 'border: 1px solid #E2E8F0;'
                "
              >
                <div>
                  <div class="d-flex justify-space-between align-center mb-2">
                    <span class="text-overline text-primary font-weight-bold">
                      {{ plano.badgeFrentes }}
                    </span>
                    <v-chip
                      v-if="plano.destaque"
                      size="x-small"
                      color="primary"
                      variant="flat"
                      class="font-weight-bold"
                    >
                      MAIS ESCOLHIDO
                    </v-chip>
                  </div>

                  <h3 class="text-h5 font-weight-bold text-secondary mb-1">
                    {{ plano.nome }}
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-5">
                    {{ plano.descricao }}
                  </p>

                  <div class="mb-5">
                    <div class="d-flex align-baseline ga-1">
                      <span class="text-caption text-medium-emphasis">R$</span>
                      <span class="text-h3 font-weight-bold text-secondary">
                        {{ cicloPlano === "ANUAL" ? plano.valorAnualMensal : plano.valorMensal }}
                      </span>
                      <span class="text-body-2 text-medium-emphasis">/mês</span>
                    </div>
                    <div class="text-caption text-medium-emphasis mt-1">
                      <span v-if="cicloPlano === 'ANUAL'">
                        Cobrado anualmente (R$ {{ plano.valorAnualTotal }}/ano)
                      </span>
                      <span v-else> Cobrança mensal sem fidelidade </span>
                    </div>
                  </div>

                  <v-divider class="mb-4" />

                  <div class="d-flex flex-column ga-2 text-body-2 mb-6">
                    <div v-for="item in plano.recursos" :key="item" class="d-flex align-start ga-2">
                      <v-icon icon="mdi-check-circle" color="success" size="18" class="mt-1" />
                      <span>{{ item }}</span>
                    </div>
                  </div>
                </div>

                <v-btn
                  :color="plano.destaque ? 'primary' : 'secondary'"
                  :variant="plano.destaque ? 'flat' : 'outlined'"
                  size="large"
                  block
                  class="font-weight-bold"
                  :to="`/login?modo=cadastro&plano=${plano.codigo}`"
                >
                  Começar 5 Dias Grátis
                </v-btn>
              </v-card>
            </v-col>
          </v-row>
        </v-container>
      </section>

      <!-- ==================== FAQ (PERGUNTAS FREQUENTES) ==================== -->
      <section id="faq" class="py-14 bg-white border-t">
        <v-container style="max-width: 860px">
          <div class="text-center mb-8">
            <div class="text-overline text-primary font-weight-bold">TIRE SUAS DÚVIDAS</div>
            <h2 class="text-h4 font-weight-bold text-secondary">Perguntas Frequentes</h2>
          </div>

          <v-expansion-panels variant="accordion">
            <v-expansion-panel
              v-for="faq in faqs"
              :key="faq.pergunta"
              :title="faq.pergunta"
              :text="faq.resposta"
            />
          </v-expansion-panels>
        </v-container>
      </section>

      <!-- ==================== CTA FINAL ==================== -->
      <section class="hero-section text-white py-14">
        <v-container class="text-center" style="max-width: 740px">
          <h2 class="text-h4 font-weight-bold mb-3">
            Pronto para organizar a próxima edição da sua paróquia?
          </h2>
          <p class="text-body-1 text-blue-lighten-4 mb-6">
            Crie o ambiente da sua frente em menos de 2 minutos e teste todas as funcionalidades
            gratuitamente por 5 dias.
          </p>
          <v-btn
            color="primary"
            size="x-large"
            prepend-icon="mdi-account-plus"
            class="font-weight-bold px-8"
            to="/login?modo=cadastro"
          >
            Criar Conta Gratuita Agora
          </v-btn>
        </v-container>
      </section>
    </main>

    <!-- ==================== RODAPÉ ==================== -->
    <footer class="bg-grey-darken-4 text-grey-lighten-1 py-8 text-caption">
      <v-container class="d-flex flex-wrap justify-space-between align-center ga-4">
        <div>
          <strong class="text-white">AcampaGestão</strong> — Plataforma de Gestão para Acampamentos
          Católicos e Paróquias.
        </div>
        <div class="d-flex flex-wrap ga-5">
          <a href="#funcionalidades" class="text-grey-lighten-1 text-decoration-none">
            Funcionalidades
          </a>
          <a href="#planos" class="text-grey-lighten-1 text-decoration-none">Planos</a>
          <router-link to="/termos-lgpd" class="text-grey-lighten-1 text-decoration-none">
            Política de Privacidade (LGPD)
          </router-link>
          <router-link to="/login" class="text-grey-lighten-1 text-decoration-none">
            Acesso da Coordenação
          </router-link>
        </div>
      </v-container>
    </footer>
  </div>
</template>

<script setup>
import { ref } from "vue";

const cicloPlano = ref("ANUAL");
const telaAtiva = ref("equipes");

const passosFluxo = [
  {
    icone: "mdi-domain-plus",
    titulo: "Crie a Frente da Paróquia",
    descricao:
      "Cadastre sua paróquia e ative a frente (FAC, JOAM, Mirim, Casais...) com login e senha próprios em 2 minutos.",
  },
  {
    icone: "mdi-share-variant",
    titulo: "Compartilhe os Links",
    descricao:
      "Envie os links públicos de Campistas e Equipe nos grupos. Quem já tem CPF cadastrado preenche tudo na hora.",
  },
  {
    icone: "mdi-account-switch",
    titulo: "Divida as 14 Equipes",
    descricao:
      "Escale servos e coordenadores com alertas de filho campista, 1º servir, caminhada exigida e chamada de formações.",
  },
  {
    icone: "mdi-flag-checkered",
    titulo: "Feche o Caixa e Promova",
    descricao:
      "Apresente o Livro Caixa ao pároco e encerre a edição promovendo os campistas concluintes para futuros servos.",
  },
];

const todasFuncionalidades = [
  {
    categoria: "PASSAPORTE ÚNICO",
    icone: "mdi-card-account-details-star",
    titulo: "Cadastro Unificado por CPF",
    descricao:
      "Uma única ficha por pessoa na paróquia. Ao digitar o CPF em novas edições, dados pessoais, sacramentos e caminhada são preenchidos automaticamente.",
  },
  {
    categoria: "CICLO DA CAMINHADA",
    icone: "mdi-account-arrow-up",
    titulo: "Promoção Campista → Servo",
    descricao:
      "Ao encerrar uma edição, todos os campistas concluintes são promovidos com 1 clique para o Banco Geral, prontos para servir nas próximas.",
  },
  {
    categoria: "ELEGIBILIDADE",
    icone: "mdi-check-decagram",
    titulo: "Validação de Pré-Requisitos",
    descricao:
      "O sistema verifica se o inscrito concluiu o acampamento exigido (ex.: quem fez JOAM está apto para o FAC) e sinaliza exceções para a Direção.",
  },
  {
    categoria: "14 EQUIPES",
    icone: "mdi-account-group",
    titulo: "Divisão com Alertas Críticos",
    descricao:
      "Catálogo personalizável com alertas de filho(a) campista na mesma edição, serviço simultâneo em outro acampamento e equilíbrio de gênero.",
  },
  {
    categoria: "ENFERMARIA & SOS",
    icone: "mdi-medical-bag",
    titulo: "Medicação Fixa e Protocolos SOS",
    descricao:
      "Diferencia remédios controlados com horário fixo de medicações de resgate/SOS (bombinha de asma, antialérgicos), tipo sanguíneo e alergias.",
  },
  {
    categoria: "CAMISETAS",
    icone: "mdi-tshirt-crew",
    titulo: "Camiseta Tema & Servir",
    descricao:
      "Escolha independente de tamanhos na inscrição com soma automática na taxa e recálculo imediato caso os valores sejam ajustados depois.",
  },
  {
    categoria: "FORMAÇÕES",
    icone: "mdi-clipboard-check-outline",
    titulo: "Chamada e Estouro de Faltas",
    descricao:
      "Controle presença (P), falta (F) e justificada (J) por encontro, com sinalização automática quando o servo atinge o limite de faltas.",
  },
  {
    categoria: "FINANCEIRO",
    icone: "mdi-cash-register",
    titulo: "Livro Caixa & Link por CPF",
    descricao:
      "Receba direto no Pix da paróquia, envie link individual de pagamento no WhatsApp e controle entradas extras e saídas por categoria.",
  },
  {
    categoria: "GOVERNANÇA & LGPD",
    icone: "mdi-shield-lock",
    titulo: "Frentes Isoladas & Proteção de Dados",
    descricao:
      "Cada frente opera em ambiente isolado, com termo de direito de imagem separado do aceite LGPD e bloqueio de alterações após encerramento.",
  },
];

const planosExibicao = [
  {
    codigo: "FRENTE_UNICA",
    badgeFrentes: "1 FRENTE ATIVA",
    nome: "Frente Única",
    descricao: "Ideal para a coordenação de uma única frente de acampamento na paróquia.",
    valorMensal: 99,
    valorAnualMensal: 79,
    valorAnualTotal: "948,00",
    destaque: false,
    recursos: [
      "1 frente ativa (ex.: FAC ou JOAM)",
      "Edições, campistas e servos ilimitados",
      "Link público de inscrição + Passaporte Único",
      "Divisão das 14 equipes com alertas",
      "Controle de camisetas Tema e Servir",
      "Livro Caixa e chamada de formações",
    ],
  },
  {
    codigo: "PAROQUIA_COMPLETA",
    badgeFrentes: "ATÉ 7 FRENTES",
    nome: "Paróquia",
    descricao:
      "Cobre todo o ciclo paroquial: Mirim, FAC, JOAM, Juvenil, Sênior, Casais e Acampa 2.",
    valorMensal: 239,
    valorAnualMensal: 189,
    valorAnualTotal: "2.268,00",
    destaque: true,
    recursos: [
      "Até 7 frentes isoladas na mesma paróquia",
      "Logins independentes por coordenação",
      "Passaporte Único compartilhado entre as frentes",
      "Promoção automática de campistas para servos",
      "Controle completo de camisetas e taxas",
      "Livro Caixa individual por edição",
    ],
  },
  {
    codigo: "REDE_FORANIA",
    badgeFrentes: "ACIMA DE 7 FRENTES",
    nome: "Paróquia +7 Frentes",
    descricao:
      "Para paróquias de grande porte com mais de 7 frentes, retiros extras ou múltiplas comunidades.",
    valorMensal: 469,
    valorAnualMensal: 379,
    valorAnualTotal: "4.548,00",
    destaque: false,
    recursos: [
      "Mais de 7 frentes (frentes ilimitadas)",
      "Histórico completo de serviço entre edições",
      "Gestão independente para cada frente e retiro",
      "Regras de caminhada personalizadas por frente",
      "Suporte prioritário para implantação",
      "Todos os recursos do plano Paróquia",
    ],
  },
];

const faqs = [
  {
    pergunta: "O dinheiro das inscrições dos campistas e servos passa pela plataforma?",
    resposta:
      "Não. Os valores pagos pelos campistas e servos vão diretamente para a Chave Pix ou gateway configurado pela própria paróquia. A assinatura do AcampaGestão refere-se apenas ao licenciamento do software.",
  },
  {
    pergunta: "Qual a diferença entre os planos Paróquia (até 7 frentes) e Paróquia +7 Frentes?",
    resposta:
      "O plano Paróquia permite cadastrar até 7 frentes independentes dentro da mesma paróquia (por exemplo: Mirim, FAC, JOAM, Juvenil, Sênior, Casais e Acampa 2). Caso a sua paróquia possua mais de 7 frentes ou retiros extras com equipes separadas, o plano Paróquia +7 Frentes libera frentes ilimitadas.",
  },
  {
    pergunta: "Como funciona o acesso de cada frente?",
    resposta:
      "Cada frente tem seu próprio e-mail e senha de acesso. Quando a coordenação do FAC entra no sistema, visualiza apenas as edições, equipes e financeiro do FAC, enquanto o Passaporte Único mantém o histórico de caminhada da pessoa na paróquia.",
  },
  {
    pergunta: "Como funciona a ficha médica e os remédios SOS?",
    resposta:
      "Na inscrição, tanto o responsável pelo campista quanto o membro da equipe podem registrar alergias, tipo sanguíneo e adicionar medicamentos em dois modos: Horário Fixo (uso contínuo) ou SOS / Emergência (como bombinha de asma ou antialérgico), facilitando o trabalho da equipe de saúde.",
  },
  {
    pergunta: "Posso testar antes de assinar?",
    resposta:
      "Sim. Ao criar o cadastro da sua paróquia, você ganha 5 dias de teste gratuito com acesso completo para cadastrar uma edição, testar os links públicos de inscrição e montar as equipes.",
  },
];
</script>

<style scoped>
.landing-header {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(15, 23, 42, 0.94);
  backdrop-filter: blur(10px);
}

.nav-link {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  transition: color 0.15s ease;
}

.nav-link:hover {
  color: #ffffff;
}

.hero-section {
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
}

.hero-mockup {
  border: 1px solid rgba(255, 255, 255, 0.16);
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.feature-card {
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.feature-card:hover {
  transform: translateY(-3px);
}
</style>
