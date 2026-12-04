import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const acampamentoTheme = {
  dark: false,
  colors: {
    background: '#F8FAFC',   // Branco gelo para fundo das telas
    surface: '#FFFFFF',      // Branco puro para cards e tabelas
    primary: '#1E3A8A',      // Azul Marinho principal (botões e destaques)
    secondary: '#0F172A',    // Azul Marinho escuro (menu lateral e cabeçalhos)
    accent: '#2563EB',
    info: '#0284C7',
    success: '#16A34A',
    warning: '#D97706',
    error: '#DC2626',
  },
}

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'acampamentoTheme',
    themes: {
      acampamentoTheme,
    },
  },
  defaults: {
    VBtn: {
      rounded: 'lg',
      fontWeight: '600',
    },
    VCard: {
      rounded: 'lg',
      elevation: 1,
    },
    VTextField: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
    VSelect: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
    VTextarea: {
      variant: 'outlined',
      density: 'comfortable',
      color: 'primary',
    },
  },
})