export const MODALIDADES_PADRAO = [
  {
    codigo: "MIRIM",
    label: "Acampamento Mirim",
    requisitoCodigo: null,
    descricao: "Pode servir somente no Mirim",
  },
  {
    codigo: "FAC",
    label: "FAC (Formação de Adolescentes Cristãos)",
    requisitoCodigo: "FAC",
    descricao: "Pode servir no FAC e no Mirim",
  },
  {
    codigo: "JOAM",
    label: "JOAM (Jovens Adolescentes em Missão)",
    requisitoCodigo: "JOAM",
    descricao: "Pode servir no JOAM, FAC e Mirim",
  },
  {
    codigo: "JUVENIL",
    label: "Acampamento Juvenil",
    requisitoCodigo: "JUVENIL",
    descricao: "Pode servir no Sênior, Juvenil, JOAM, FAC e Mirim",
  },
  {
    codigo: "SENIOR",
    label: "Acampamento Sênior",
    requisitoCodigo: "JUVENIL",
    descricao: "Pode servir no Sênior, Juvenil, JOAM, FAC e Mirim",
  },
  {
    codigo: "ACAMPA_CASAIS",
    label: "Acampamento de Casais",
    requisitoCodigo: null,
    descricao: "Sem regra padrão definida (configurável)",
  },
  {
    codigo: "ACAMPA_2",
    label: "Acampa 2",
    requisitoCodigo: null,
    descricao: "Sem regra padrão definida (configurável)",
  },
];

const RANK_PADRAO = {
  MIRIM: 1,
  FAC: 2,
  JOAM: 3,
  JUVENIL: 4,
  SENIOR: 4,
};

export function validarElegibilidade(
  modalidadeConcluidaServo,
  modalidadeAlvoEdicao,
  concluiuCasais = false,
  listaModalidadesParoquia = MODALIDADES_PADRAO,
) {
  if (!modalidadeAlvoEdicao) return { apto: true, motivo: "Apto" };

  const mapa = new Map();
  (listaModalidadesParoquia || []).forEach((m) => {
    mapa.set(String(m.codigo).toUpperCase(), m);
  });

  const alvoUpper = String(modalidadeAlvoEdicao).toUpperCase();
  const alvo = mapa.get(alvoUpper);

  if (!alvo || !alvo.requisitoCodigo) {
    return { apto: true, motivo: "Apto" };
  }

  const reqUpper = String(alvo.requisitoCodigo).toUpperCase();
  if (reqUpper === "ACAMPA_CASAIS") {
    const aptoCasais =
      Boolean(concluiuCasais) || String(modalidadeConcluidaServo).toUpperCase() === "ACAMPA_CASAIS";
    return aptoCasais
      ? { apto: true, motivo: "Apto (concluiu Acampamento de Casais)" }
      : { apto: false, motivo: "Exige ter concluído o Acampamento de Casais." };
  }

  if (!modalidadeConcluidaServo) {
    const nomeReq = mapa.get(reqUpper)?.label || reqUpper;
    return { apto: false, motivo: `Exige ter concluído ${nomeReq}.` };
  }

  const servoUpper = String(modalidadeConcluidaServo).toUpperCase();
  if (reqUpper === "SENIOR") {
    return servoUpper === "SENIOR"
      ? { apto: true, motivo: "Apto" }
      : { apto: false, motivo: `Exige ter concluído ${mapa.get(reqUpper)?.label || reqUpper}.` };
  }

  if (RANK_PADRAO[servoUpper] !== undefined && RANK_PADRAO[reqUpper] !== undefined) {
    if (RANK_PADRAO[servoUpper] >= RANK_PADRAO[reqUpper]) {
      return { apto: true, motivo: "Apto" };
    }
    const nomeReq = mapa.get(reqUpper)?.label || reqUpper;
    return {
      apto: false,
      motivo: `Exige ter concluído ${nomeReq} (atual: ${modalidadeConcluidaServo}).`,
    };
  }

  return { apto: true, motivo: "Apto" };
}
