export function limparDigitos(valor) {
  return String(valor || '').replace(/\D/g, '')
}

export function mascaraCpf(valor) {
  const digitos = limparDigitos(valor).slice(0, 11)
  if (digitos.length <= 3) return digitos
  if (digitos.length <= 6) return `${digitos.slice(0, 3)}.${digitos.slice(3)}`
  if (digitos.length <= 9) {
    return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`
  }
  return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`
}

export function mascaraTelefone(valor) {
  const digitos = limparDigitos(valor).slice(0, 11)
  if (digitos.length === 0) return ''
  if (digitos.length <= 2) return `(${digitos}`
  if (digitos.length <= 6) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`
  if (digitos.length <= 10) {
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 6)}-${digitos.slice(6)}`
  }
  return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`
}

export function validarCpf(cpf) {
  const limpo = limparDigitos(cpf)
  if (limpo.length !== 11) return false
  if (/^(\d)\1{10}$/.test(limpo)) return false

  let soma = 0
  for (let i = 0; i < 9; i++) {
    soma += parseInt(limpo.charAt(i), 10) * (10 - i)
  }
  let resto = (soma * 10) % 11
  if (resto === 10 || resto === 11) resto = 0
  if (resto !== parseInt(limpo.charAt(9), 10)) return false

  soma = 0
  for (let i = 0; i < 10; i++) {
    soma += parseInt(limpo.charAt(i), 10) * (11 - i)
  }
  resto = (soma * 10) % 11
  if (resto === 10 || resto === 11) resto = 0
  return resto === parseInt(limpo.charAt(10), 10)
}

export const regraCpfObrigatorio = (v) =>
  (!!v && validarCpf(v)) || 'Informe um CPF válido (11 dígitos)'

export const regraCpfOpcional = (v) =>
  !v || validarCpf(v) || 'CPF inválido (verifique os dígitos)'

/**
 * Gera e baixa uma planilha compatível com Microsoft Excel (UTF-8 BOM + separador ';')
 */
export function exportarCsvExcel(nomeArquivo, cabecalhos, linhas) {
  const escaparCelula = (valor) => {
    const texto = valor === null || valor === undefined ? '' : String(valor)
    const limpo = texto.replace(/\r?\n|\r/g, ' ').replace(/"/g, '""')
    return `"${limpo}"`
  }

  const conteudo = [
    cabecalhos.map(escaparCelula).join(';'),
    ...linhas.map((linha) => linha.map(escaparCelula).join(';')),
  ].join('\r\n')

  const blob = new Blob(['\uFEFF' + conteudo], {
    type: 'text/csv;charset=utf-8;',
  })

  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute(
    'download',
    nomeArquivo.endsWith('.csv') ? nomeArquivo : `${nomeArquivo}.csv`
  )
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}