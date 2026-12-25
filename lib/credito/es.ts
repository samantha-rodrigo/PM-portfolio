import type { Content } from "./content";

export const es: Content = {
  locale: "es-PE",
  switchLabel: "Idioma",
  title: "Conoce tu crédito",
  intro:
    "Responde unas preguntas cortas y recibe un plan pensado para cómo se vive el crédito en Perú: con juntas, tarjetas de tienda, recibos por honorarios y la grati de julio y diciembre.",
  privacy: "No pedimos tu DNI ni tu nombre. Tus respuestas no salen de tu navegador.",
  quiz: {
    label: "Evaluación",
    progress: (step, total) => `Pregunta ${step} de ${total}`,
    back: "Volver",
    next: "Continuar",
    nothing: "Ninguna de estas",
    noCard: "No tengo tarjeta",
    line: "Límite total de tus tarjetas (S/)",
    debt: "Lo que debes hoy en ellas (S/)",
    usage: (percent) => `Usas el ${percent}% de tu línea.`,
    invalid: "Escribe tu límite y tu deuda en números. Si no debes nada, pon 0.",
    questions: {
      time: {
        text: "¿Hace cuánto tienes tu primer crédito o tarjeta?",
        help: "Cuentan las tarjetas de tienda y los préstamos de bancos, cajas o financieras.",
        options: {
          none: "Todavía no tengo ninguno",
          new: "Menos de un año",
          mid: "Entre 1 y 3 años",
          old: "Más de 3 años",
        },
      },
      income: {
        text: "¿Cómo recibes tus ingresos?",
        options: {
          payroll: "En planilla, con boleta de pago",
          receipts: "Con recibos por honorarios o un negocio con RUC",
          cash: "Por mi cuenta, en efectivo o por Yape y Plin",
          student: "Estudio o no tengo ingresos propios",
        },
      },
      situations: {
        text: "¿Cuáles de estas situaciones vives hoy?",
        help: "Marca todas las que apliquen. Son más comunes de lo que parecen.",
        options: {
          junta: "Participo en una junta o pandero",
          gota: "Debo a un prestamista gota a gota o a una app que no conozco bien",
          lentName: "Saqué un préstamo o presté mi tarjeta para ayudar a alguien",
          guarantor: "Soy aval o garante de otra persona",
          minimum: "Varios meses pago solo el mínimo de mi tarjeta",
          cashOut: "Retiro efectivo con mi tarjeta de crédito",
          dollars: "Tengo deudas en dólares y gano en soles",
        },
      },
      late: {
        text: "¿Cómo vas con tus pagos?",
        options: {
          now: "Hoy tengo un pago vencido",
          past: "Estoy al día, pero me atrasé en el último año",
          never: "No me he atrasado en el último año",
        },
      },
      use: { text: "¿Cuánto usas de tus tarjetas?", help: "Suma todas, incluidas las de tienda. Un monto aproximado sirve.", options: {} },
      load: {
        text: "¿Qué parte de tu ingreso mensual se va en cuotas?",
        options: { low: "Menos de la tercera parte", mid: "Entre la tercera parte y la mitad", high: "Más de la mitad" },
      },
      lenders: {
        text: "¿Con cuántas entidades tienes deudas hoy?",
        help: "Cuenta bancos, cajas, financieras y tarjetas de tienda.",
        options: { "0": "Ninguna", "1": "Una", "2": "Dos o tres", "4": "Cuatro o más" },
      },
      bill: {
        text: "¿Tienes algún recibo de celular, internet o servicios sin pagar?",
        help: "Piensa también en líneas que dejaste de usar.",
        options: { yes: "Sí", unsure: "No tengo la certeza", no: "No" },
      },
      report: {
        text: "¿Revisaste tu reporte de crédito en el último año?",
        options: { yes: "Sí, y todo estaba bien", error: "Sí, y encontré un error", no: "No" },
      },
      goal: {
        text: "¿Para qué quieres un mejor crédito?",
        options: {
          first: "Conseguir mi primera o una mejor tarjeta",
          home: "Comprar un departamento o una casa",
          business: "Empezar o hacer crecer mi negocio",
          debtFree: "Salir de deudas y dormir en paz",
        },
      },
    },
  },
  result: {
    label: "Tu resultado",
    titles: {
      urgent: "Hay algo que atender primero",
      starting: "Estás a tiempo de empezar bien",
      improving: "Vas bien, con puntos por mejorar",
      solid: "Tu crédito está bien encaminado",
    },
    factors: "Tus factores",
    plan: "Tu plan",
    planHelp: "De mayor a menor impacto, con el momento para hacerlo.",
    impact: { high: "Impacto alto", medium: "Impacto medio", gradual: "Impacto gradual" },
    when: { week: "Esta semana", month: "Este mes", quarter: "Próximos 3 meses" },
    levels: {
      good: "Bien",
      overdue: "Atención hoy",
      recovering: "En recuperación",
      noHistory: "Sin historial todavía",
      noCard: "Sin tarjeta",
      percent: (percent) => `${percent}% de tu línea`,
      starting: "Por empezar",
      short: "Historial corto",
      building: "En construcción",
      noDebt: "Sin deudas",
      heavy: "Carga alta",
      watch: "Para vigilar",
      unpaidBill: "Recibo pendiente",
      illegalLender: "Riesgo para ti",
      toConfirm: "Por confirmar",
    },
    advice: {
      gota: {
        title: "Sal del gota a gota con ayuda",
        detail: () =>
          "Tu seguridad va primero. Si hay amenazas, denuncia gratis y en confidencia al 1818 y guarda mensajes y comprobantes. En peligro inmediato, llama al 105. No tomes otro préstamo informal para pagar este.",
      },
      overdue: {
        title: "Ponte al día con el pago vencido",
        detail: () =>
          "Si no puedes pagar todo, llama a la entidad antes de que el atraso crezca y pregunta si puedes reprogramar. Si cumples las condiciones de la SBS, una reprogramación no daña tu calificación. Pide todo por escrito.",
      },
      bill: {
        title: "Paga el recibo pendiente",
        detail: () =>
          "Las empresas de telefonía y servicios también pueden reportarte. Guarda el comprobante y pide una constancia de no adeudo.",
      },
      reportError: {
        title: "Reclama el error de tu reporte",
        detail: () =>
          "Presenta el reclamo a la entidad que reportó la deuda y a la central de riesgo. Adjunta tus comprobantes de pago.",
      },
      noNewDebt: {
        title: "No tomes más deuda por ahora",
        detail: () =>
          "Más de la mitad de tu ingreso ya está comprometido. Ordena tus deudas por TCEA y dirige cualquier extra a la más cara.",
      },
      usageHigh: {
        title: "Baja el uso de tu línea",
        detail: ({ percent, excess }) =>
          `Usas el ${percent}%. Para llegar al 30% tendrías que reducir tu deuda en unos S/\u00a0${excess}. Prueba la calculadora de abajo para ver cuánto demorarías.`,
      },
      usage: {
        title: "Acerca el uso de tu línea al 30%",
        detail: ({ percent, excess }) => `Usas el ${percent}%. Te faltan unos S/\u00a0${excess} por pagar para llegar al 30%.`,
      },
      streak: {
        title: "Protege tu racha de pagos",
        detail: () =>
          "Activa el débito automático o una alarma unos días antes de vencer. Cada mes al día suma a tu historial.",
      },
      lentName: {
        title: "Toma el control de la deuda que está a tu nombre",
        detail: () =>
          "Para el banco, quien debe eres tú. Pide a esa persona que te pague unos días antes del vencimiento y paga tú directo a la entidad. Si es una tarjeta, baja el límite o bloquéala.",
      },
      startSmall: {
        title: "Empieza con un solo producto",
        detail: () =>
          "Compara tarjetas de línea baja. Cada banco debe tener al menos una sin membresía, así que pregunta por ella. Úsala para un gasto fijo, como tu recarga, y paga el total cada mes.",
      },
      minimum: {
        title: "Paga más que el mínimo",
        detail: () =>
          "Te evita el atraso, pero el resto sigue generando intereses y mantiene alta tu línea usada. Fija un monto mayor y repítelo cada mes, aunque sean S/\u00a050 más.",
      },
      guarantor: {
        title: "Revisa el préstamo que garantizas",
        detail: () =>
          "Si la otra persona no paga, te toca a ti, y el préstamo aparece en tu historial. Pídele el cronograma y una captura de cada pago.",
      },
      cashOut: {
        title: "Deja de retirar efectivo con la tarjeta",
        detail: () =>
          "Pagas intereses desde el día del retiro, aunque lo devuelvas pronto. Si necesitas efectivo seguido, compara la TCEA de un préstamo en tu banco o caja.",
      },
      fewerDebts: {
        title: "Reduce el número de deudas",
        detail: () =>
          "Termina primero la de menor saldo o consulta por una consolidación. Acéptala solo si la TCEA baja.",
      },
      budget: {
        title: "Haz espacio en tu presupuesto",
        detail: () =>
          "Tus cuotas ya ocupan más de la tercera parte de tu ingreso. Evita sumar otra, también en campaña escolar, Fiestas Patrias o Navidad, hasta terminar una de las actuales.",
      },
      dollars: {
        title: "Cuida tu deuda en dólares",
        detail: () =>
          "Si sube el tipo de cambio, tu cuota en soles también. Paga primero lo que debes en dólares y pasa a soles las suscripciones que puedas.",
      },
      checkReport: {
        title: "Pide tu reporte gratis",
        detail: () => "Así confirmas que tus deudas estén bien registradas y que nadie usó tu nombre. Tienes los enlaces más abajo.",
      },
      oldBills: {
        title: "Confirma que no debas recibos antiguos",
        detail: () =>
          "Revisa líneas de celular o servicios que cancelaste. Una deuda pequeña olvidada puede aparecer en tu reporte.",
      },
      grati: {
        title: "Dale un destino a tu próxima grati",
        detail: () =>
          "Llega a mediados de julio y de diciembre. Decide desde hoy qué parte irá a tu deuda más cara, antes de que se vaya en compras.",
      },
      proveIncome: {
        title: "Arma la prueba de tus ingresos",
        detail: () =>
          "Sin boleta de pago también puedes demostrar lo que ganas. Junta tus recibos por honorarios o boletas de venta y tus estados de cuenta de los últimos meses. Deposita tus ventas en una misma cuenta para que se vea el patrón.",
      },
      patience: {
        title: "Dale tiempo a tu historial",
        detail: () => "Mantén tu primer producto al día y evita pedir varios créditos a la vez.",
      },
      junta: {
        title: "Que tu junta no sea tu único plan",
        detail: () =>
          "Te ayuda a ahorrar con disciplina, pero no la supervisa ninguna entidad y normalmente tus aportes no se reportan, así que no construyen historial. Cuando te toque el pozo, úsalo para bajar una deuda cara o abrir un ahorro.",
      },
      keepGoing: {
        title: "Mantén lo que haces",
        detail: () => "Paga a tiempo, cuida el uso de tu línea y revisa tu reporte una vez al año.",
      },
    },
    goalTitle: "Pensando en tu meta",
    goals: {
      first:
        "Antes de pedir una tarjeta, revisa tu reporte y elige una sola solicitud. Compara la TCEA y la membresía, no solo los descuentos.",
      home: "Para un crédito hipotecario suelen mirar tu orden de varios años. Baja tus deudas de consumo, junta la cuota inicial en una cuenta a tu nombre y conserva la prueba de tus ingresos.",
      business:
        "Separa la plata del negocio de la tuya, aunque sea con dos cuentas. Registra tus ventas y compara bancos, cajas municipales y financieras antes de firmar.",
      debtFree:
        "Haz una lista con cada deuda, su TCEA y su cuota. Paga a tiempo todas y pon cualquier extra en la más cara hasta terminarla. Luego pasa a la siguiente.",
    },
    disclaimer:
      "Esta evaluación es una guía educativa. No es tu score oficial ni predice si un banco te aprobará. El orden de los consejos es un criterio nuestro, porque las centrales no publican cuánto pesa cada factor.",
    copy: "Copiar mi plan",
    copied: "Copiado. Pégalo en tus notas o en WhatsApp.",
    copyFailed: "Tu navegador no permitió copiar. Selecciona el texto del plan.",
    edit: "Cambiar respuestas",
    restart: "Empezar de nuevo",
  },
  factors: {
    title: "Los 5 factores que mueven tu crédito",
    lead: "El score de Infocorp va de 0 a 999 y estima qué tan probable es que cumplas tus pagos durante el próximo año. Un número más alto indica menos riesgo.",
    items: {
      payments: {
        name: "Pagos a tiempo",
        why: "Los atrasos son una señal de riesgo y quedan en tu historial.",
        tip: "Programa el pago unos días antes del vencimiento.",
      },
      usage: {
        name: "Uso de tu línea",
        why: "Importa cuánto debes frente al límite de tus tarjetas.",
        tip: "Trata de no pasar del 30% de tu línea.",
      },
      history: {
        name: "Tiempo e historial",
        why: "Con poca información hay menos para evaluarte, aunque nunca te hayas atrasado.",
        tip: "Empieza con un producto pequeño y págalo completo.",
      },
      load: {
        name: "Carga de deuda",
        why: "Cuentan el monto que debes y con cuántas entidades.",
        tip: "Antes de pedir otro crédito, suma todas tus cuotas del mes.",
      },
      outside: {
        name: "Deudas fuera del banco",
        why: "Un recibo de celular o de servicios sin pagar también puede aparecer en tu reporte.",
        tip: "Al cancelar un servicio, pide la constancia de que no debes nada.",
      },
    },
  },
  life: {
    title: "El crédito en la vida real",
    lead: "Nadie aprende esto en el colegio. Así funcionan las situaciones que aparecen en la familia, el barrio y el trabajo.",
    cards: [
      {
        name: "La junta o pandero",
        tag: "Ahorra, no crea historial",
        text: "Diez personas ponen S/\u00a0300 al mes y cada mes una se lleva S/\u00a03,000. Da disciplina, pero depende de la confianza y nadie responde si alguien deja de pagar.",
        tip: "Entra solo con gente que conoces y deja por escrito montos, fechas y turnos.",
      },
      {
        name: "“Préstame tu nombre”",
        tag: "Riesgo para ti",
        text: "Un familiar te pide sacar un préstamo o usar tu tarjeta. Lo haces por cariño, pero la deuda y los atrasos quedan en tu historial, no en el suyo.",
        tip: "Si quieres ayudar, presta solo un monto que podrías perder.",
      },
      {
        name: "El gota a gota",
        tag: "Peligro",
        text: "Plata rápida solo con DNI, por un volante o una app. Cobran a diario, los intereses son abusivos y suele terminar en amenazas.",
        tip: "Verifica la entidad en la web de la SBS. Si te amenazan, denuncia al 1818.",
      },
      {
        name: "La grati",
        tag: "Tu mejor oportunidad",
        text: "Si trabajas en planilla, llega a mediados de julio y de diciembre. Un solo abono a una deuda cara puede ahorrarte meses de intereses.",
        tip: "Divídela antes de recibirla: deuda, ahorro y gusto.",
      },
      {
        name: "La tarjeta de tienda",
        tag: "También cuenta",
        text: "La que sacaste en caja por un descuento es una tarjeta de crédito. Un atraso ahí también queda en tu historial.",
        tip: "Si no la usas, pregunta por la membresía y cancélala por escrito.",
      },
      {
        name: "Trabajar por tu cuenta",
        tag: "Sí puedes demostrarlo",
        text: "Sin boleta de pago, lo que convence es un patrón: recibos por honorarios, ventas registradas y depósitos constantes durante varios meses.",
        tip: "Cobra en una sola cuenta y guarda tus estados de cuenta.",
      },
    ],
  },
  calculator: {
    title: "¿Cuánto te cuesta esa deuda?",
    lead: "Prueba con tu tarjeta y mira qué cambia si le pones parte de tu grati. Los montos de abajo son un ejemplo.",
    debt: "Deuda de hoy (S/)",
    rate: "Tasa anual, TEA (%)",
    rateHelp: "Está en tu estado de cuenta.",
    payment: "Pago fijo al mes (S/)",
    extra: "Abono único hoy, como tu grati (S/)",
    invalid: "Completa los montos en números para ver el resultado.",
    never: (minimum) => `Con ese pago la deuda no baja. Necesitas más de S/\u00a0${minimum} al mes solo para cubrir los intereses.`,
    outcome: (months) => (months === 0 ? "La cancelas hoy" : months === 1 ? "Terminas en 1 mes" : `Terminas en ${months} meses`),
    interest: (amount) => `Pagas S/\u00a0${amount} en intereses.`,
    saved: (months, amount) =>
      `Con ese abono terminas ${months === 1 ? "1 mes" : `${months} meses`} antes y ahorras S/\u00a0${amount} en intereses.`,
    note: "Cálculo aproximado. No incluye comisiones, seguros ni compras nuevas.",
  },
  sbs: {
    title: "Tu categoría en la SBS no es lo mismo que tu score",
    lead: "La Superintendencia de Banca, Seguros y AFP (SBS) reúne lo que reportan las entidades financieras. Te clasifican en cinco categorías según tus días de atraso. Estos son los de créditos de consumo, como tarjetas y préstamos personales.",
    categories: [
      { name: "Normal", days: "hasta 8 días" },
      { name: "Con problemas potenciales (CPP)", days: "9 a 30 días" },
      { name: "Deficiente", days: "31 a 60 días" },
      { name: "Dudoso", days: "61 a 120 días" },
      { name: "Pérdida", days: "más de 120 días" },
    ],
  },
  reports: {
    title: "Mira tu información gratis",
    items: [
      {
        name: "Infocorp (Equifax)",
        text: "Puedes pedir un reporte gratuito una vez al año. Te registras con tu DNI y verificas tu identidad. Incluye deudas reportadas fuera de los bancos, como las de telefonía.",
        cta: "Ir a Equifax Perú",
      },
      {
        name: "Reporte de Deudas de la SBS",
        text: "Muestra tus deudas y tu categoría en las entidades que supervisa la SBS. No cubre deudas con empresas que no pertenecen al sistema financiero.",
        cta: "Ir a la SBS",
      },
    ],
    error: {
      question: "¿Ves una deuda que no es tuya?",
      answer: "Guarda el reporte y presenta un reclamo a la entidad que la reportó y a la central de riesgo.",
    },
  },
  glossary: {
    title: "Palabras que vas a encontrar",
    items: [
      { term: "Línea de crédito", meaning: "El monto máximo que tu tarjeta te permite usar. Es dinero prestado, no parte de tu sueldo." },
      { term: "Pago mínimo", meaning: "Lo menos que puedes pagar para no caer en atraso. El resto sigue generando intereses." },
      { term: "TEA y TCEA", meaning: "La TEA es solo el interés anual. La TCEA suma también comisiones y seguros. Compara siempre con la TCEA." },
      { term: "Fecha de cierre", meaning: "El día en que se cierra tu estado de cuenta. Lo que compres después pasa al siguiente." },
      { term: "Reprogramar", meaning: "Cambiar las fechas o cuotas de tu crédito con la entidad cuando pasas por un problema temporal." },
      { term: "Central de riesgo", meaning: "Una entidad que reúne tu historial de deudas y pagos. “Estar en Infocorp” no es malo: ahí también figura lo que pagas bien." },
    ],
  },
  disclaimer:
    "Conoce tu crédito es un proyecto educativo independiente. No está afiliado a la SBS, a Equifax ni a ningún banco, y no reemplaza una asesoría financiera.",
  sources: "Fuentes, revisadas en diciembre de 2026",
};
