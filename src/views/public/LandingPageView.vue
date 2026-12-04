<template>
  <div class="bg-background">
    <!-- ==================== BARRA DE NAVEGAÇÃO PÚBLICA ==================== -->
    <v-app-bar color="white" elevation="1" border="b" height="72">
      <v-container class="d-flex align-center justify-space-between py-0">
        <div class="d-flex align-center">
          <v-avatar color="primary" size="42" class="mr-3">
            <v-icon icon="mdi-cross" color="white" size="24" />
          </v-avatar>
          <div>
            <div class="text-subtitle-1 font-weight-bold text-secondary" style="line-height: 1.1;">
              Gestão de Acampamentos
            </div>
            <div class="text-caption text-medium-emphasis">
              Plataforma SaaS Paroquial
            </div>
          </div>
        </div>

        <!-- Links de Navegação Desktop -->
        <div class="d-none d-md-flex align-center ga-4">
          <v-btn variant="text" color="secondary" href="#beneficios">No que ajuda</v-btn>
          <v-btn variant="text" color="secondary" href="#como-funciona">Como funciona</v-btn>
          <v-btn variant="text" color="secondary" href="#telas">Telas do Sistema</v-btn>
          <v-btn variant="text" color="secondary" href="#planos">Planos</v-btn>
          <v-btn variant="text" color="secondary" href="#faq">Dúvidas</v-btn>
        </div>

        <!-- Botões de Ação -->
        <div class="d-flex align-center ga-2">
          <v-btn
            variant="outlined"
            color="secondary"
            :to="{ name: 'Login' }"
            prepend-icon="mdi-login"
          >
            Entrar
          </v-btn>
          <v-btn
            color="primary"
            variant="flat"
            :to="{ name: 'Login', query: { modo: 'onboarding' } }"
            class="d-none d-sm-flex"
          >
            Ativar Minha Frente
          </v-btn>
        </div>
      </v-container>
    </v-app-bar>

    <!-- ==================== HERO SECTION ==================== -->
    <section class="bg-secondary text-white py-12 py-md-16">
      <v-container>
        <v-row align="center">
          <v-col cols="12" lg="7">
            <v-chip
              color="primary"
              variant="flat"
              size="small"
              class="mb-4 font-weight-bold"
              prepend-icon="mdi-shield-check"
            >
              FEITO PARA DIREÇÕES DE ACAMPAMENTOS E PARÓQUIAS
            </v-chip>

            <h1 class="text-h4 text-sm-h3 font-weight-bold mb-4" style="line-height: 1.2;">
              Organize seu acampamento sem planilhas perdidas, fichas de papel ou confusão nas equipes.
            </h1>

            <p class="text-body-1 text-blue-lighten-4 mb-6" style="max-width: 640px;">
              Do link de inscrição no WhatsApp à divisão das equipes de trabalho, controle de faltas nas formações, fichas médicas protegidas pela LGPD e cobrança automática via Pix ou cartão parcelado.
            </p>

            <div class="d-flex flex-wrap ga-3 mb-6">
              <v-btn
                color="primary"
                size="x-large"
                variant="flat"
                prepend-icon="mdi-rocket-launch"
                :to="{ name: 'Login', query: { modo: 'onboarding' } }"
              >
                Cadastrar Minha Frente Agora
              </v-btn>

              <v-btn
                color="white"
                size="x-large"
                variant="outlined"
                prepend-icon="mdi-monitor-dashboard"
                href="#telas"
              >
                Conhecer as Telas
              </v-btn>
            </div>

            <div class="d-flex flex-wrap ga-4 text-caption text-blue-lighten-3">
              <span class="d-flex align-center">
                <v-icon icon="mdi-check-circle" size="16" color="light-blue-accent-2" class="mr-1" />
                Mirim, FAC, JOAM, Juvenil, Sênior, Casais ou frentes próprias
              </span>
              <span class="d-flex align-center">
                <v-icon icon="mdi-check-circle" size="16" color="light-blue-accent-2" class="mr-1" />
                Passaporte Único por CPF
              </span>
              <span class="d-flex align-center">
                <v-icon icon="mdi-check-circle" size="16" color="light-blue-accent-2" class="mr-1" />
                Adequado à LGPD
              </span>
            </div>
          </v-col>

          <!-- Card Ilustrativo de Resumo Executivo no Hero -->
          <v-col cols="12" lg="5">
            <v-card class="pa-5 text-secondary" elevation="10" rounded="lg">
              <div class="d-flex justify-space-between align-center mb-3 pb-2 border-b">
                <div>
                  <div class="text-caption font-weight-bold text-primary">PAINEL DA DIREÇÃO</div>
                  <div class="text-subtitle-1 font-weight-bold">12º Acampamento FAC</div>
                </div>
                <v-chip size="small" color="success" variant="flat" class="font-weight-bold">
                  Inscrições Abertas
                </v-chip>
              </div>

              <v-row dense class="mb-3">
                <v-col cols="6">
                  <v-card variant="outlined" class="pa-3 bg-background">
                    <div class="text-caption text-medium-emphasis">Campistas</div>
                    <div class="text-h6 font-weight-bold text-secondary">84 inscritos</div>
                    <div class="text-caption text-success">79 taxas quitadas</div>
                  </v-card>
                </v-col>
                <v-col cols="6">
                  <v-card variant="outlined" class="pa-3 bg-background">
                    <div class="text-caption text-medium-emphasis">Equipe Trabalho</div>
                    <div class="text-h6 font-weight-bold text-primary">112 servos</div>
                    <div class="text-caption text-info">14 equipes divididas</div>
                  </v-card>
                </v-col>
              </v-row>

              <div class="text-caption font-weight-bold text-medium-emphasis mb-2">
                ALERTAS AUTOMÁTICOS DA DIREÇÃO
              </div>
              <div class="d-flex flex-column ga-2">
                <v-alert type="success" variant="tonal" density="compact" class="text-caption">
                  <strong>Baixa Automática Pix:</strong> João Victor quitou R$ 150,00 (Anjos).
                </v-alert>
                <v-alert type="warning" variant="tonal" density="compact" class="text-caption">
                  <strong>Alerta Clínico (LGPD):</strong> 3 campistas com medicação contínua sinalizados.
                </v-alert>
                <v-alert type="info" variant="tonal" density="compact" class="text-caption">
                  <strong>Vínculo Familiar:</strong> 4 servos possuem filhos inscritos nesta edição.
                </v-alert>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- ==================== SEÇÃO 1: NO QUE O SISTEMA AJUDA ==================== -->
    <section id="beneficios" class="py-14">
      <v-container>
        <div class="text-center mb-10">
          <div class="text-overline font-weight-bold text-primary">POR QUE SUBSTITUIR AS PLANILHAS?</div>
          <h2 class="text-h4 font-weight-bold text-secondary">
            No que o sistema ajuda sua direção na prática
          </h2>
          <p class="text-body-1 text-medium-emphasis mt-2 mx-auto" style="max-width: 680px;">
            Quem já esteve na direção sabe que o trabalho pesado acontece antes e depois do retiro. Automatizamos as tarefas repetitivas para a equipe focar na espiritualidade.
          </p>
        </div>

        <v-row>
          <v-col v-for="item in beneficios" :key="item.titulo" cols="12" sm="6" lg="4">
            <v-card class="pa-5 h-100" elevation="2">
              <v-avatar color="primary" variant="tonal" size="48" class="mb-4">
                <v-icon :icon="item.icone" size="26" color="primary" />
              </v-avatar>
              <h3 class="text-h6 font-weight-bold text-secondary mb-2">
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

    <!-- ==================== SEÇÃO 2: COMO FUNCIONA (PASSO A PASSO) ==================== -->
    <section id="como-funciona" class="py-14 bg-white border-t border-b">
      <v-container>
        <div class="text-center mb-10">
          <div class="text-overline font-weight-bold text-primary">FLUXO COMPLETO DA EDIÇÃO</div>
          <h2 class="text-h4 font-weight-bold text-secondary">
            Como funciona do início ao encerramento
          </h2>
        </div>

        <v-row>
          <v-col v-for="(passo, idx) in passos" :key="passo.titulo" cols="12" sm="6" lg="3">
            <v-card variant="outlined" class="pa-5 h-100 bg-background">
              <div class="d-flex align-center justify-space-between mb-3">
                <v-chip color="primary" variant="flat" size="small" class="font-weight-bold">
                  PASSO {{ idx + 1 }}
                </v-chip>
                <v-icon :icon="passo.icone" color="secondary" size="24" />
              </div>
              <h3 class="text-subtitle-1 font-weight-bold text-secondary mb-2">
                {{ passo.titulo }}
              </h3>
              <p class="text-body-2 text-medium-emphasis">
                {{ passo.texto }}
              </p>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- ==================== SEÇÃO 3: PRINTS / PRÉVIA INTERATIVA DAS TELAS ==================== -->
    <section id="telas" class="py-14">
      <v-container>
        <div class="text-center mb-8">
          <div class="text-overline font-weight-bold text-primary">POR DENTRO DA PLATAFORMA</div>
          <h2 class="text-h4 font-weight-bold text-secondary">
            Conheça as principais telas do sistema
          </h2>
          <p class="text-body-1 text-medium-emphasis mt-2">
            Navegue pelas abas abaixo para visualizar cada módulo em funcionamento.
          </p>
        </div>

        <v-card elevation="4" rounded="lg" class="overflow-hidden">
          <v-tabs
            v-model="abaTela"
            bg-color="secondary"
            color="white"
            slider-color="blue-lighten-2"
            show-arrows
          >
            <v-tab value="equipes" prepend-icon="mdi-account-group">
              1. Divisão das Equipes
            </v-tab>
            <v-tab value="checkout" prepend-icon="mdi-qrcode">
              2. Pagamento Pix & Cartão
            </v-tab>
            <v-tab value="saude" prepend-icon="mdi-medical-bag">
              3. Ficha Médica (LGPD)
            </v-tab>
            <v-tab value="passaporte" prepend-icon="mdi-card-account-details">
              4. Passaporte Único (CPF)
            </v-tab>
            <v-tab value="config" prepend-icon="mdi-tune">
              5. Configurações da Paróquia
            </v-tab>
          </v-tabs>

          <v-window v-model="abaTela" class="pa-5 pa-md-8 bg-white">
            <!-- TELA 1: DIVISÃO DAS EQUIPES -->
            <v-window-item value="equipes">
              <v-row align="center">
                <v-col cols="12" md="5">
                  <v-chip color="primary" variant="tonal" size="small" class="mb-2 font-weight-bold">
                    ORGANIZAÇÃO DE EQUIPES
                  </v-chip>
                  <h3 class="text-h5 font-weight-bold text-secondary mb-3">
                    Divisão equilibrada com indicadores automáticos
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-4">
                    Veja em tempo real quantos homens, mulheres, adultos e servos de 1º servir estão em cada equipe. Clique em qualquer servo para ver talentos, histórico e remanejar de equipe com um clique.
                  </p>
                  <ul class="text-body-2 text-medium-emphasis pl-4">
                    <li class="mb-1">Destaque automático para o <strong>Coordenador</strong> no topo do card;</li>
                    <li class="mb-1">Alerta visual se o servo não cumpriu o pré-requisito da frente;</li>
                    <li>Aviso imediato se o servo possui <strong>filho(a) campista</strong> na mesma edição.</li>
                  </ul>
                </v-col>

                <v-col cols="12" md="7">
                  <!-- Mockup visual da tela de Divisão -->
                  <v-card variant="outlined" class="pa-4 bg-background">
                    <v-row>
                      <v-col cols="12" sm="6">
                        <v-card>
                          <div class="bg-secondary pa-3 d-flex justify-space-between align-center text-white">
                            <span class="font-weight-bold"><v-icon icon="mdi-account-heart" class="mr-1" /> Anjos</span>
                            <v-chip size="x-small" color="primary" variant="flat">8 servos</v-chip>
                          </div>
                          <div class="pa-2 bg-background border-b d-flex flex-wrap ga-1">
                            <v-chip size="x-small" color="info" variant="tonal">3 1º servir</v-chip>
                            <v-chip size="x-small" color="primary" variant="tonal">4 homens</v-chip>
                            <v-chip size="x-small" color="primary" variant="tonal">4 mulheres</v-chip>
                          </div>
                          <div class="pa-3 d-flex flex-column ga-2">
                            <v-card variant="outlined" class="pa-2" style="border-left: 4px solid #1E3A8A;">
                              <div class="d-flex justify-space-between">
                                <strong class="text-caption text-secondary">Mariana Costa</strong>
                                <v-chip size="x-small" color="primary" variant="flat">COORD</v-chip>
                              </div>
                              <div class="text-caption text-medium-emphasis">Fez JOAM • Canto, Saúde</div>
                            </v-card>
                            <v-card variant="outlined" class="pa-2">
                              <strong class="text-caption text-secondary">Gabriel Oliveira</strong>
                              <div class="text-caption text-medium-emphasis">1º Servir • Violão</div>
                            </v-card>
                          </div>
                        </v-card>
                      </v-col>

                      <v-col cols="12" sm="6">
                        <v-card>
                          <div class="bg-secondary pa-3 d-flex justify-space-between align-center text-white">
                            <span class="font-weight-bold"><v-icon icon="mdi-silverware-fork-knife" class="mr-1" /> Cozinha</span>
                            <v-chip size="x-small" color="primary" variant="flat">10 servos</v-chip>
                          </div>
                          <div class="pa-2 bg-background border-b d-flex flex-wrap ga-1">
                            <v-chip size="x-small" color="info" variant="tonal">2 1º servir</v-chip>
                            <v-chip size="x-small" color="secondary" variant="tonal">9 adultos</v-chip>
                          </div>
                          <div class="pa-3 d-flex flex-column ga-2">
                            <v-card variant="outlined" class="pa-2" style="border-left: 4px solid #1E3A8A;">
                              <div class="d-flex justify-space-between">
                                <strong class="text-caption text-secondary">Carlos Eduardo</strong>
                                <v-chip size="x-small" color="primary" variant="flat">COORD</v-chip>
                              </div>
                              <div class="d-flex ga-1 mt-1">
                                <v-chip size="x-small" color="error" variant="tonal">Filho Campista</v-chip>
                                <v-chip size="x-small" color="success" variant="tonal">Pago</v-chip>
                              </div>
                            </v-card>
                            <v-card variant="outlined" class="pa-2">
                              <strong class="text-caption text-secondary">Juliana Prado</strong>
                              <div class="text-caption text-medium-emphasis">4x Cozinha • Liderança</div>
                            </v-card>
                          </div>
                        </v-card>
                      </v-col>
                    </v-row>
                  </v-card>
                </v-col>
              </v-row>
            </v-window-item>

            <!-- TELA 2: CHECKOUT PIX E CARTÃO -->
            <v-window-item value="checkout">
              <v-row align="center">
                <v-col cols="12" md="5">
                  <v-chip color="success" variant="tonal" size="small" class="mb-2 font-weight-bold">
                    FINANCEIRO SEM BUROCRACIA
                  </v-chip>
                  <h3 class="text-h5 font-weight-bold text-secondary mb-3">
                    Link de pagamento com baixa automática
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-4">
                    Envie o link no grupo ou individualmente pelo WhatsApp. O servo ou responsável digita o CPF, escolhe se quer quitar o valor total ou pagar uma parte agora, e paga via Pix ou Cartão parcelado.
                  </p>
                  <ul class="text-body-2 text-medium-emphasis pl-4">
                    <li class="mb-1">Atualiza o status (<strong>Parcial</strong> ou <strong>Pagamento Completo</strong>) na tabela sozinho;</li>
                    <li class="mb-1">Repasse de juros do parcelamento configurado para o pagador;</li>
                    <li>O dinheiro cai direto na conta bancária da própria paróquia.</li>
                  </ul>
                </v-col>

                <v-col cols="12" md="7">
                  <v-card variant="outlined" class="pa-4 bg-background">
                    <div class="bg-secondary pa-3 rounded text-white mb-3 d-flex justify-space-between align-center">
                      <span class="font-weight-bold text-body-2">Portal de Pagamento • 12º FAC</span>
                      <v-chip size="x-small" color="primary" variant="flat">Baixa Automática</v-chip>
                    </div>
                    <v-card class="pa-4">
                      <div class="d-flex justify-space-between align-center mb-2">
                        <div>
                          <div class="text-caption text-medium-emphasis">Inscrito identificado por CPF:</div>
                          <div class="font-weight-bold text-secondary">Gabriel S***** O*******</div>
                        </div>
                        <v-chip size="small" color="warning" variant="flat">Pagamento Parcial</v-chip>
                      </div>
                      <v-row dense class="text-center my-2 py-2 bg-background rounded">
                        <v-col cols="4">
                          <div class="text-caption">Taxa</div>
                          <strong>R$ 150,00</strong>
                        </v-col>
                        <v-col cols="4">
                          <div class="text-caption">Já Pago</div>
                          <strong class="text-success">R$ 75,00</strong>
                        </v-col>
                        <v-col cols="4">
                          <div class="text-caption">Restante</div>
                          <strong class="text-error">R$ 75,00</strong>
                        </v-col>
                      </v-row>
                      <div class="d-flex ga-2 mt-3">
                        <v-btn size="small" color="success" variant="flat" prepend-icon="mdi-qrcode" class="flex-grow-1">
                          Pagar via Pix
                        </v-btn>
                        <v-btn size="small" color="primary" variant="outlined" prepend-icon="mdi-credit-card" class="flex-grow-1">
                          Cartão até 6x
                        </v-btn>
                      </div>
                    </v-card>
                  </v-card>
                </v-col>
              </v-row>
            </v-window-item>

            <!-- TELA 3: FICHA MÉDICA LGPD -->
            <v-window-item value="saude">
              <v-row align="center">
                <v-col cols="12" md="5">
                  <v-chip color="error" variant="tonal" size="small" class="mb-2 font-weight-bold">
                    SAÚDE & CONFORMIDADE LGPD
                  </v-chip>
                  <h3 class="text-h5 font-weight-bold text-secondary mb-3">
                    Alertas médicos, remédios e direito de imagem
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-4">
                    Dados sensíveis de menores e servos tratados conforme os Arts. 11 e 14 da LGPD, com consentimento do responsável legal e controle explícito de quem autorizou divulgação de fotos.
                  </p>
                  <ul class="text-body-2 text-medium-emphasis pl-4">
                    <li class="mb-1">Grade de horários de medicamentos contínuos (Manhã, Tarde, Noite);</li>
                    <li class="mb-1">Filtro instantâneo de campistas com alergias ou restrições;</li>
                    <li>Sinalização visual de <strong>Não divulgar imagem</strong> para a equipe de Comunicação.</li>
                  </ul>
                </v-col>

                <v-col cols="12" md="7">
                  <v-card variant="outlined" class="pa-4 bg-background">
                    <v-card class="pa-4">
                      <div class="d-flex flex-wrap justify-space-between align-center ga-2 mb-3">
                        <div>
                          <strong class="text-secondary">#02 — Sofia Oliveira Andrade</strong>
                          <div class="text-caption text-medium-emphasis">Responsável: Patrícia Oliveira • (14) 99734-1100</div>
                        </div>
                        <div class="d-flex ga-1">
                          <v-chip size="x-small" color="error" variant="flat">Atenção Médica</v-chip>
                          <v-chip size="x-small" color="error" variant="tonal" prepend-icon="mdi-camera-off">
                            Não divulgar imagem
                          </v-chip>
                        </div>
                      </div>
                      <v-alert type="error" variant="tonal" density="compact" class="text-caption mb-3">
                        Alergia severa a amendoim. Portando bombinha Aerolin Spray (uso SOS).
                      </v-alert>
                      <div class="text-caption font-weight-bold text-secondary">
                        Autorização LGPD (Art. 14): <span class="text-success">Assinada digitalmente pelo responsável legal</span>
                      </div>
                    </v-card>
                  </v-card>
                </v-col>
              </v-row>
            </v-window-item>

            <!-- TELA 4: PASSAPORTE ÚNICO POR CPF -->
            <v-window-item value="passaporte">
              <v-row align="center">
                <v-col cols="12" md="5">
                  <v-chip color="info" variant="tonal" size="small" class="mb-2 font-weight-bold">
                    MEMÓRIA VIVA DA PARÓQUIA
                  </v-chip>
                  <h3 class="text-h5 font-weight-bold text-secondary mb-3">
                    Passaporte Único por CPF e histórico cruzado
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-4">
                    Ao finalizar um acampamento, os campistas concluídos já ficam aptos no Banco de Servos para as próximas edições. Se um servo já atuou em outra paróquia da rede, o CPF importa seus dados e mostra todo o histórico de serviço.
                  </p>
                </v-col>

                <v-col cols="12" md="7">
                  <v-card variant="outlined" class="pa-4 bg-background">
                    <v-card class="pa-4">
                      <div class="font-weight-bold text-secondary mb-1">Lucas Henrique Almeida</div>
                      <div class="text-caption text-medium-emphasis mb-3">CPF: 389.412.788-10 • Concluiu: Juvenil</div>
                      <div class="text-caption font-weight-bold text-primary mb-2">
                        HISTÓRICO UNIFICADO DE SERVIÇO:
                      </div>
                      <div class="d-flex flex-wrap ga-2">
                        <v-chip size="small" color="primary" variant="flat">
                          Manutenção • 12º FAC (Paróquia N. Sra. do Rosário) [Coord]
                        </v-chip>
                        <v-chip size="small" color="secondary" variant="tonal">
                          Evangelização • 8º JOAM (Paróquia N. Sra. do Rosário)
                        </v-chip>
                        <v-chip size="small" color="teal-darken-1" variant="tonal">
                          Música • 4º FAC (Paróquia São Bento - Marília)
                        </v-chip>
                      </div>
                    </v-card>
                  </v-card>
                </v-col>
              </v-row>
            </v-window-item>

            <!-- TELA 5: CONFIGURAÇÕES PERSONALIZÁVEIS -->
            <v-window-item value="config">
              <v-row align="center">
                <v-col cols="12" md="5">
                  <v-chip color="secondary" variant="tonal" size="small" class="mb-2 font-weight-bold">
                    ADAPTÁVEL A QUALQUER DIOCESE
                  </v-chip>
                  <h3 class="text-h5 font-weight-bold text-secondary mb-3">
                    Configure suas equipes, formações e modalidades
                  </h3>
                  <p class="text-body-2 text-medium-emphasis mb-4">
                    Cada paróquia tem seu jeito de trabalhar. Cadastre exatamente as equipes que seu acampamento utiliza, defina as datas de formação, o limite máximo de faltas e crie modalidades próprias como <em>Acampamento Mariano</em> ou <em>Acampamento de Mulheres</em>.
                  </p>
                </v-col>

                <v-col cols="12" md="7">
                  <v-card variant="outlined" class="pa-4 bg-background">
                    <v-card class="pa-4">
                      <div class="text-subtitle-2 font-weight-bold text-secondary mb-2">
                        Parâmetros Personalizáveis por Edição e Frente
                      </div>
                      <v-row dense class="text-caption">
                        <v-col cols="6">
                          <v-card variant="outlined" class="pa-2 bg-background">
                            <strong>Equipes:</strong> Adicione, renomeie ou remova equipes livremente
                          </v-card>
                        </v-col>
                        <v-col cols="6">
                          <v-card variant="outlined" class="pa-2 bg-background">
                            <strong>Formações:</strong> Cadastre datas e receba alertas de faltas
                          </v-card>
                        </v-col>
                        <v-col cols="6">
                          <v-card variant="outlined" class="pa-2 bg-background">
                            <strong>Pré-requisitos:</strong> Defina quem pode servir em cada frente
                          </v-card>
                        </v-col>
                        <v-col cols="6">
                          <v-card variant="outlined" class="pa-2 bg-background">
                            <strong>Encerramento:</strong> Arquive edições antigas para consulta histórica
                          </v-card>
                        </v-col>
                      </v-row>
                    </v-card>
                  </v-card>
                </v-col>
              </v-row>
            </v-window-item>
          </v-window>
        </v-card>
      </v-container>
    </section>

    <!-- ==================== SEÇÃO 4: PLANOS E PREÇOS ==================== -->
    <section id="planos" class="py-14 bg-white border-t border-b">
      <v-container>
        <div class="text-center mb-6">
          <div class="text-overline font-weight-bold text-primary">INVESTIMENTO TRANSPARENTE</div>
          <h2 class="text-h4 font-weight-bold text-secondary">
            Planos para uma frente ou para a paróquia inteira
          </h2>
          <p class="text-body-1 text-medium-emphasis mt-2">
            Escolha o formato ideal para o tamanho da sua comunidade. Sem fidelidade oculta.
          </p>

          <!-- Seletor Mensal / Anual -->
          <div class="d-inline-flex align-center mt-4 pa-1 rounded-pill bg-background border">
            <v-btn
              :color="cicloCobranca === 'MENSAL' ? 'primary' : 'transparent'"
              :variant="cicloCobranca === 'MENSAL' ? 'flat' : 'text'"
              rounded="pill"
              size="small"
              @click="cicloCobranca = 'MENSAL'"
            >
              Mensal
            </v-btn>
            <v-btn
              :color="cicloCobranca === 'ANUAL' ? 'primary' : 'transparent'"
              :variant="cicloCobranca === 'ANUAL' ? 'flat' : 'text'"
              rounded="pill"
              size="small"
              @click="cicloCobranca = 'ANUAL'"
            >
              Anual (Economize ~17%)
            </v-btn>
          </div>
        </div>

        <v-row align="stretch" class="mt-4">
          <v-col v-for="plano in planos" :key="plano.nome" cols="12" md="4">
            <v-card
              class="pa-6 h-100 d-flex flex-column"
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

              <p class="text-body-2 text-medium-emphasis mb-4">
                {{ plano.subtitulo }}
              </p>

              <div class="mb-4">
                <span class="text-h4 font-weight-bold text-primary">
                  {{ cicloCobranca === 'ANUAL' ? plano.precoAnual : plano.precoMensal }}
                </span>
                <span class="text-caption text-medium-emphasis">
                  {{ cicloCobranca === 'ANUAL' ? '/mês (cobrado anualmente)' : '/mês' }}
                </span>
              </div>

              <v-divider class="mb-4" />

              <div class="d-flex flex-column ga-2 flex-grow-1 mb-6">
                <div
                  v-for="recurso in plano.recursos"
                  :key="recurso"
                  class="d-flex align-start text-body-2"
                >
                  <v-icon icon="mdi-check-circle" color="success" size="18" class="mr-2 mt-1" />
                  <span>{{ recurso }}</span>
                </div>
              </div>

              <v-btn
                :color="plano.destaque ? 'primary' : 'secondary'"
                :variant="plano.destaque ? 'flat' : 'outlined'"
                block
                size="large"
                :to="{ name: 'Login', query: { modo: 'onboarding', plano: plano.codigo } }"
              >
                {{ plano.cta }}
              </v-btn>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- ==================== SEÇÃO 5: FAQ ==================== -->
    <section id="faq" class="py-14">
      <v-container style="max-width: 860px;">
        <div class="text-center mb-8">
          <div class="text-overline font-weight-bold text-primary">PERGUNTAS FREQUENTES</div>
          <h2 class="text-h4 font-weight-bold text-secondary">
            Dúvidas comuns de párocos e direções
          </h2>
        </div>

        <v-expansion-panels variant="accordion">
          <v-expansion-panel
            v-for="item in faqs"
            :key="item.pergunta"
            :title="item.pergunta"
            :text="item.resposta"
          />
        </v-expansion-panels>
      </v-container>
    </section>

    <!-- ==================== CTA FINAL ==================== -->
    <section class="bg-primary text-white py-12">
      <v-container class="text-center">
        <h2 class="text-h4 font-weight-bold mb-3">
          Pronto para profissionalizar a gestão do próximo acampamento?
        </h2>
        <p class="text-body-1 text-blue-lighten-4 mb-6 mx-auto" style="max-width: 620px;">
          Cadastre sua paróquia ou frente em menos de 2 minutos e gere os links públicos de inscrição e pagamento hoje mesmo.
        </p>
        <div class="d-flex flex-wrap justify-center ga-3">
          <v-btn
            color="white"
            size="x-large"
            class="text-primary font-weight-bold"
            prepend-icon="mdi-check-decagram"
            :to="{ name: 'Login', query: { modo: 'onboarding' } }"
          >
            Cadastrar Minha Frente
          </v-btn>
          <v-btn
            color="white"
            size="x-large"
            variant="outlined"
            :to="{ name: 'Login' }"
          >
            Já tenho conta • Entrar
          </v-btn>
        </div>
      </v-container>
    </section>

    <!-- ==================== RODAPÉ ==================== -->
    <footer class="bg-secondary text-blue-lighten-3 py-8">
      <v-container>
        <v-row align="center">
          <v-col cols="12" md="6">
            <div class="font-weight-bold text-white">Gestão de Acampamentos • Plataforma SaaS Paroquial</div>
            <div class="text-caption mt-1">
              Desenvolvido para apoiar a evangelização e a organização das equipes de trabalho.
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-flex flex-wrap justify-md-end ga-4 text-caption">
            <router-link :to="{ name: 'TermosLgpd' }" class="text-blue-lighten-2 text-decoration-none">
              Termos de Uso, LGPD e Direito de Imagem
            </router-link>
            <router-link :to="{ name: 'Login' }" class="text-blue-lighten-2 text-decoration-none">
              Acesso Administrativo
            </router-link>
          </v-col>
        </v-row>
      </v-container>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const abaTela = ref('equipes')
const cicloCobranca = ref('ANUAL')

const beneficios = [
  {
    icone: 'mdi-account-group',
    titulo: 'Divisão de Equipes sem Erros',
    descricao:
      'Visualize talentos musicais, histórico de serviços anteriores, proporção de homens/mulheres e bloqueios de pré-requisito antes de fechar as equipes.',
  },
  {
    icone: 'mdi-qrcode-scan',
    titulo: 'Pagamento Online com Baixa Automática',
    descricao:
      'Envie o link de pagamento no WhatsApp. O servo ou responsável paga o valor total ou parcial via Pix ou Cartão parcelado e a tabela atualiza sozinha.',
  },
  {
    icone: 'mdi-medical-bag',
    titulo: 'Fichas Médicas e LGPD',
    descricao:
      'Alergias, tipo sanguíneo, medicamentos contínuos e autorização do responsável legal (Art. 14 LGPD), além de alerta visual de Direito de Imagem.',
  },
  {
    icone: 'mdi-card-account-details-outline',
    titulo: 'Passaporte Único por CPF',
    descricao:
      'Quem já serviu ou fez acampamento não precisa redigitar tudo. O CPF carrega a caminhada na igreja e o histórico completo de equipes servidas.',
  },
  {
    icone: 'mdi-calendar-check',
    titulo: 'Chamada nas Formações e Vivência',
    descricao:
      'Controle presenças, faltas justificadas e faltas não justificadas com alertas automáticos quando um servo atinge o limite definido pela direção.',
  },
  {
    icone: 'mdi-flag-checkered',
    titulo: 'Encerramento e Arquivo Histórico',
    descricao:
      'Finalize o 12º FAC para iniciar o 13º FAC com a base limpa, mantendo o histórico encerrado acessível a qualquer momento e promovendo campistas para servos.',
  },
]

const passos = [
  {
    icone: 'mdi-tune',
    titulo: 'Configure sua Frente',
    texto:
      'Cadastre sua paróquia e frente (FAC, JOAM, Mariano, Casais), defina as equipes de trabalho, taxas e datas das formações.',
  },
  {
    icone: 'mdi-whatsapp',
    titulo: 'Compartilhe os Links',
    texto:
      'Envie os links públicos de inscrição para campistas e servos no WhatsApp. Quem já tem cadastro puxa os dados pelo CPF.',
  },
  {
    icone: 'mdi-account-switch',
    titulo: 'Divida e Acompanhe',
    texto:
      'Distribua os servos nas equipes, faça a chamada nas formações e receba as taxas via Pix ou Cartão com baixa automática.',
  },
  {
    icone: 'mdi-archive-check',
    titulo: 'Finalize a Edição',
    texto:
      'Ao término do retiro, encerre a edição para consolidar o histórico de serviço de todos e promover os campistas concluídos.',
  },
]

const planos = [
  {
    codigo: 'FRENTE_UNICA',
    nome: 'Frente Única',
    subtitulo: 'Ideal para a direção de 1 acampamento específico (ex.: apenas FAC ou JOAM).',
    precoMensal: 'R$ 99',
    precoAnual: 'R$ 82',
    destaque: false,
    cta: 'Começar com Frente Única',
    recursos: [
      '1 frente / modalidade ativa na paróquia',
      'Edições ilimitadas daquela frente',
      'Links públicos de inscrição (Campista e Equipe)',
      'Divisão de equipes, chamadas e livro caixa',
      'Checkout público Pix e Cartão com baixa automática',
      'Conformidade LGPD e Termo de Direito de Imagem',
    ],
  },
  {
    codigo: 'PAROQUIA_COMPLETA',
    nome: 'Paróquia Completa',
    subtitulo: 'Para paróquias com várias frentes (Mirim, FAC, JOAM, Sênior, Casais).',
    precoMensal: 'R$ 229',
    precoAnual: 'R$ 189',
    destaque: true,
    cta: 'Ativar Paróquia Completa',
    recursos: [
      'Frentes / modalidades ilimitadas na paróquia',
      'Isolamento de acesso por direção de cada frente',
      'Banco Geral de Campistas compartilhado na paróquia',
      'Passaporte Único por CPF e histórico cruzado',
      'Promoção automática de campistas para servos',
      'Suporte prioritário para configuração inicial',
    ],
  },
  {
    codigo: 'REDE_FORANIA',
    nome: 'Rede / Forania',
    subtitulo: 'Para santuários, múltiplas paróquias ou coordenações diocesanas.',
    precoMensal: 'R$ 449',
    precoAnual: 'R$ 379',
    destaque: false,
    cta: 'Cadastrar Rede / Forania',
    recursos: [
      'Gestão de múltiplas paróquias e capelas',
      'Histórico unificado de servos entre paróquias vizinhas',
      'Importação assistida de planilhas antigas',
      'Treinamento online para as direções',
      'Acompanhamento dedicado via WhatsApp',
    ],
  },
]

const faqs = [
  {
    pergunta: 'E se nossa paróquia tiver acampamentos com nomes próprios, como Acampamento Mariano?',
    resposta:
      'O sistema permite cadastrar quantas frentes personalizadas a paróquia precisar (Acampamento Mariano, Acampamento de Mulheres, etc.), definindo inclusive qual acampamento anterior é exigido como pré-requisito para servir.',
  },
  {
    pergunta: 'O dinheiro das inscrições passa pela conta da plataforma?',
    resposta:
      'Não. Cada paróquia conecta sua própria conta de recebimento (Pix e Cartão) nas configurações, garantindo que os valores pagos pelos campistas e servos caiam diretamente na conta da paróquia.',
  },
  {
    pergunta: 'Como funciona o isolamento entre as direções da mesma paróquia?',
    resposta:
      'Cada frente possui seu próprio login e e-mail (por exemplo, a direção do FAC vê apenas as equipes, finanças e edições do FAC; a direção do JOAM vê apenas as do JOAM). Apenas o Cadastro Geral de Campistas e o Passaporte Único de Servos são compartilhados na paróquia para facilitar a validação de histórico.',
  },
  {
    pergunta: 'O que acontece quando encerramos um acampamento para iniciar o próximo?',
    resposta:
      'Ao clicar em "Finalizar Acampamento", a edição encerrada fica salva em modo de consulta histórica (você pode revisitar equipes, campistas e caixa a qualquer momento), o histórico de serviço é gravado na ficha de cada servo e os campistas concluídos já ficam habilitados para servir nas próximas edições.',
  },
]
</script>