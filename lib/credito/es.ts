import type { Content } from "./content";

export const es: Content = {
  locale: "es-PE",
  switchLabel: "Idioma",
  title: "Conoce tu crédito",
  intro:
    "Calcula tu puntaje crediticio aproximado, de 0 a 999, la escala que usa Infocorp. Responde hasta 12 preguntas y mira qué lo sube, qué lo baja y qué hacer primero.",
  privacy: "No pedimos tu DNI ni tu nombre. Tus respuestas no salen de tu navegador.",
  tabs: { label: "Secciones", score: "Mi puntaje", calculator: "Calculadora", learn: "Aprende" },
  start: { begin: "Calcular mi puntaje", resume: "Seguir donde me quedé", result: "Ver mi resultado" },
  quiz: {
    label: "Evaluación",
    counts: (factor, percent) => `Cuenta para ${factor.toLowerCase()}: ${percent}% del puntaje`,
    slide: "Desliza para elegir",
    less: "Menos",
    more: "Más",
    shouts: {
      time: "¡Sube, sube, sube!",
      cards: "¡Al fondo hay sitio!",
      loans: "¡Avanza, avanza!",
      situations: "¡Ya falta poco!",
      goal: "¡Esquina baja!",
    },
    short: {
      cards: { "0": "0", "1": "1", "2": "2", "3": "3 o 4", "5": "5 o más" },
      lenders: { "0": "0", "1": "1", "2": "2", "3": "3", "4": "4", "5": "5 o más" },
      applications: { "0": "0", "1": "1", "2": "2 o 3", "4": "4 o más" },
    },
    progress: (step, total) => `Pregunta ${step} de ${total}`,
    back: "Volver",
    next: "Continuar",
    nothing: "Ninguna de estas",
    questions: {
      time: {
        text: "¿Hace cuánto tienes tu primer crédito o tarjeta?",
        help: "Cuentan las tarjetas de tienda y los préstamos de bancos, cajas o financieras.",
        options: {
          none: "Todavía no tengo ninguno",
          m6: "Menos de 6 meses",
          m12: "Entre 6 meses y 1 año",
          y3: "Entre 1 y 3 años",
          y7: "Entre 3 y 7 años",
          more: "Más de 7 años",
        },
      },
      cards: {
        text: "¿Cuántas tarjetas de crédito tienes?",
        help: "Incluye las de tienda y las que no usas. No cuentes las de débito.",
        options: { "0": "Ninguna", "1": "Una", "2": "Dos", "3": "Tres o cuatro", "5": "Cinco o más" },
      },
      line: {
        text: "¿Cuánto suman las líneas de todas tus tarjetas?",
        help: "La línea es el máximo que te dejan usar. Un rango aproximado basta.",
        options: {
          "1k": "Hasta S/\u00a01,000",
          "5k": "De S/\u00a01,000 a S/\u00a05,000",
          "15k": "De S/\u00a05,000 a S/\u00a015,000",
          "40k": "De S/\u00a015,000 a S/\u00a040,000",
          more: "Más de S/\u00a040,000",
        },
      },
      use: {
        text: "¿Qué parte de esa línea debes hoy?",
        help: "Por ejemplo, si tu línea es de S/\u00a010,000 y debes S/\u00a03,000, usas el 30%.",
        options: {
          zero: "Nada",
          p10: "Menos del 10%",
          p30: "Entre 10% y 30%",
          p50: "Entre 30% y 50%",
          p80: "Entre 50% y 80%",
          max: "Más del 80%, casi al tope",
        },
      },
      loans: {
        text: "¿Qué otros créditos estás pagando?",
        help: "Marca todos los que tengas.",
        options: {
          personal: "Préstamo personal",
          device: "Celular o electrodoméstico en cuotas",
          car: "Crédito vehicular",
          home: "Crédito hipotecario",
          business: "Préstamo para negocio",
        },
      },
      lenders: {
        text: "¿Con cuántas entidades tienes deuda hoy?",
        help: "Cuenta bancos, cajas, financieras y tarjetas de tienda.",
        options: { "0": "Ninguna", "1": "Una", "2": "Dos", "3": "Tres", "4": "Cuatro", "5": "Cinco o más" },
      },
      overdue: {
        text: "¿Tienes algún pago vencido hoy?",
        help: "Si tienes varios, elige el más atrasado.",
        options: {
          no: "No, estoy al día",
          d8: "Sí, hasta 8 días",
          d30: "Sí, de 9 a 30 días",
          d60: "Sí, de 31 a 60 días",
          d120: "Sí, de 61 a 120 días",
          more: "Sí, más de 120 días",
        },
      },
      lates: {
        text: "¿Cuál fue tu peor atraso en los últimos dos años?",
        options: {
          never: "No me atrasé",
          d8: "Hasta 8 días",
          d30: "De 9 a 30 días",
          d60: "De 31 a 60 días",
          more: "Más de 60 días, o una deuda castigada o refinanciada",
        },
      },
      applications: {
        text: "¿Cuántos créditos o tarjetas pediste en los últimos 6 meses?",
        help: "Cuenta también las solicitudes que te rechazaron.",
        options: { "0": "Ninguno", "1": "Uno", "2": "Dos o tres", "4": "Cuatro o más" },
      },
      bill: {
        text: "¿Tienes algún recibo de celular, internet o servicios sin pagar?",
        help: "Piensa también en líneas que dejaste de usar.",
        options: { no: "No", unsure: "No tengo la certeza", yes: "Sí" },
      },
      situations: {
        text: "¿Cuáles de estas situaciones vives hoy?",
        help: "Marca todas las que apliquen. Son más comunes de lo que parecen.",
        options: {
          payroll: "Trabajo en planilla y recibo grati",
          independent: "Trabajo por mi cuenta, sin boleta de pago",
          minimum: "Varios meses pago solo el mínimo de mi tarjeta",
          cashOut: "Retiro efectivo con mi tarjeta de crédito",
          lentName: "Saqué un préstamo o presté mi tarjeta para ayudar a alguien",
          guarantor: "Soy aval o garante de otra persona",
          junta: "Participo en una junta o pandero",
          gota: "Debo a un prestamista gota a gota o a una app que no conozco bien",
          dollars: "Tengo deudas en dólares y gano en soles",
        },
      },
      goal: {
        text: "¿Para qué quieres un mejor puntaje?",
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
    title: "Tu puntaje estimado",
    scale: "de 999",
    range: (low, high) => `Rango estimado: entre ${low} y ${high}.`,
    bands: {
      veryLow: { name: "Muy bajo", meaning: "Hoy sería difícil que te aprueben un crédito formal. Lo primero es resolver los atrasos." },
      low: { name: "Bajo", meaning: "Las entidades pueden verte como un riesgo o tener poca información sobre ti." },
      fair: { name: "Regular", meaning: "Podrías acceder a algunos productos, quizá con líneas menores o tasas más altas." },
      good: { name: "Bueno", meaning: "Es el nivel desde el que suelen abrirse las tarjetas y los préstamos de los bancos." },
      excellent: { name: "Excelente", meaning: "Tu perfil muestra poco riesgo. Tienes más poder para comparar y negociar tasas." },
    },
    thinFile: "Como aún no tienes créditos, hay poca información y tu puntaje real puede variar bastante o no existir todavía.",
    factors: "De dónde sale tu puntaje",
    factorsHelp: "Puntos que sumas en cada factor. Un atraso serio también limita el total.",
    points: (points, max) => `${points} de ${max}`,
    plan: "Cómo subirlo",
    simulatorHelp: "Activa un cambio y mira hasta dónde llega la combi.",
    gain: (points) => `Hasta +${points} puntos`,
    when: { week: "Esta semana", month: "Este mes", quarter: "Próximos 3 meses" },
    advice: {
      gota: {
        title: "Sal del gota a gota con ayuda",
        detail:
          "No cambia tu puntaje, pero tu seguridad va primero. Si hay amenazas, denuncia gratis y en confidencia al 1818 y guarda mensajes y comprobantes. En peligro inmediato, llama al 105.",
      },
      overdue: {
        title: "Ponte al día con el pago vencido",
        detail:
          "Si no puedes pagar todo, llama a la entidad antes de que el atraso crezca y pregunta si puedes reprogramar. Si cumples las condiciones de la SBS, una reprogramación no daña tu calificación. Pide todo por escrito.",
      },
      bill: {
        title: "Paga el recibo pendiente",
        detail:
          "Las empresas de telefonía y servicios también pueden reportarte. Guarda el comprobante y pide una constancia de no adeudo.",
      },
      usage: {
        title: "Baja tu deuda de tarjetas al 30% de tu línea",
        detail:
          "Paga más que el mínimo y evita compras nuevas hasta llegar. Con la calculadora puedes ver cuánto demorarías.",
      },
      streak: {
        title: "Protege tu racha de pagos",
        detail:
          "Tu atraso pesa menos con el tiempo si no se repite. Activa el débito automático o una alarma unos días antes de vencer.",
      },
      applications: {
        title: "Haz una pausa en las solicitudes",
        detail: "Varias solicitudes seguidas pueden parecer urgencia de dinero. Espera unos 6 meses antes de pedir otro crédito.",
      },
      lentName: {
        title: "Toma el control de la deuda que está a tu nombre",
        detail:
          "Para el banco, quien debe eres tú. Pide a esa persona que te pague unos días antes del vencimiento y paga tú directo a la entidad. Si es una tarjeta, baja el límite o bloquéala.",
      },
      startSmall: {
        title: "Empieza con un solo producto",
        detail:
          "Compara tarjetas de línea baja. Cada banco debe tener al menos una sin membresía, así que pregunta por ella. Úsala para un gasto fijo, como tu recarga, y paga el total cada mes.",
      },
      minimum: {
        title: "Paga más que el mínimo",
        detail:
          "El mínimo te evita el atraso, pero el resto sigue generando intereses y mantiene alta tu línea usada. Fija un monto mayor, aunque sean S/\u00a050 más.",
      },
      guarantor: {
        title: "Revisa el préstamo que garantizas",
        detail:
          "Si la otra persona no paga, te toca a ti, y el préstamo aparece en tu historial. Pídele el cronograma y una captura de cada pago.",
      },
      cashOut: {
        title: "Deja de retirar efectivo con la tarjeta",
        detail:
          "Pagas intereses desde el día del retiro, aunque lo devuelvas pronto. Si necesitas efectivo seguido, compara la TCEA de un préstamo en tu banco o caja.",
      },
      fewerLenders: {
        title: "Reduce el número de entidades",
        detail:
          "Termina primero la deuda de menor saldo o consulta por una consolidación. Acéptala solo si la TCEA baja.",
      },
      dollars: {
        title: "Cuida tu deuda en dólares",
        detail:
          "Si sube el tipo de cambio, tu cuota en soles también. Paga primero lo que debes en dólares y pasa a soles las suscripciones que puedas.",
      },
      oldBills: {
        title: "Confirma que no debas recibos antiguos",
        detail:
          "Revisa líneas de celular o servicios que cancelaste. Una deuda pequeña olvidada puede aparecer en tu reporte.",
      },
      grati: {
        title: "Dale un destino a tu próxima grati",
        detail:
          "Llega a mediados de julio y de diciembre. Decide desde hoy qué parte irá a tu deuda más cara, antes de que se vaya en compras.",
      },
      proveIncome: {
        title: "Arma la prueba de tus ingresos",
        detail:
          "No cambia tu puntaje, pero el banco también evalúa lo que ganas. Junta tus recibos por honorarios o boletas de venta y tus estados de cuenta, y cobra en una misma cuenta para que se vea el patrón.",
      },
      patience: {
        title: "Dale tiempo a tu historial",
        detail: "Mantén tu primer producto al día y abierto. La antigüedad suma sola, mes a mes.",
      },
      junta: {
        title: "Que tu junta no sea tu único plan",
        detail:
          "Te ayuda a ahorrar, pero normalmente tus aportes no se reportan y no suben tu puntaje. Cuando te toque el pozo, úsalo para bajar una deuda cara o abrir un ahorro.",
      },
      keepGoing: {
        title: "Cuida lo que ya tienes",
        detail: "Paga a tiempo, mantén bajo el uso de tu línea y revisa tu reporte una vez al año.",
      },
    },
    goalTitle: "Pensando en tu meta",
    goals: {
      first:
        "Muchas guías hablan de unos 700 puntos para una tarjeta básica, aunque cada banco decide. Elige una sola solicitud y compara la TCEA y la membresía, no solo los descuentos.",
      home: "Las guías hablan de unos 700 puntos y un perfil sin atrasos para un hipotecario. Baja tus deudas de consumo, junta la cuota inicial en una cuenta a tu nombre y guarda la prueba de tus ingresos.",
      business:
        "Separa la plata del negocio de la tuya, aunque sea con dos cuentas. Registra tus ventas y compara bancos, cajas municipales y financieras antes de firmar.",
      debtFree:
        "Haz una lista con cada deuda, su TCEA y su cuota. Paga a tiempo todas y pon cualquier extra en la más cara hasta terminarla. Luego pasa a la siguiente.",
    },
    disclaimer:
      "Es una estimación educativa, no tu puntaje oficial. Las centrales de riesgo no publican su fórmula y cada una puede darte un número distinto. Los cambios en puntos también son aproximados y no son inmediatos.",
    today: "Hoy",
    withChanges: "Con estos cambios",
    added: (points) => `+${points} puntos`,
    habits: "Otros pasos para ti",
    answers: "Tus respuestas",
    answersHelp: "Toca una para cambiarla.",
    none: "Ninguna",
    compare: {
      title: "Compáralo con tu puntaje real",
      text: "Pide tu reporte gratuito de Infocorp una vez al año y revisa que no haya deudas que no reconoces.",
      cta: "Ver cómo pedirlo",
    },
    whatsapp: "Enviar por WhatsApp",
    copy: "Copiar mi resultado",
    copyScore: (score, low, high) => `Mi puntaje crediticio estimado: ${score} de 999 (entre ${low} y ${high})`,
    copied: "Copiado. Pégalo en tus notas o en WhatsApp.",
    copyFailed: "Tu navegador no permitió copiar. Selecciona el texto del resultado.",
    restart: "Empezar de nuevo",
  },
  factors: {
    title: "Los 5 factores de tu puntaje",
    lead: "El score estima qué tan probable es que cumplas tus pagos durante el próximo año. Un número más alto indica menos riesgo. Así reparte los puntos nuestra estimación.",
    weight: (percent) => `${percent}% del puntaje`,
    items: {
      payments: {
        name: "Pagos a tiempo",
        why: "Es lo que más pesa. Importa cuántos días te atrasaste y qué tan reciente fue. También cuentan los recibos impagos que las empresas reportan.",
        tip: "Programa el pago unos días antes del vencimiento.",
      },
      debt: {
        name: "Deuda y uso de tu línea",
        why: "Importa cuánto debes frente al límite de tus tarjetas. Estar cerca del tope se asocia con más riesgo.",
        tip: "Trata de no pasar del 30% de tu línea.",
      },
      history: {
        name: "Antigüedad",
        why: "Con pocos meses de historial hay menos para evaluarte, aunque nunca te hayas atrasado.",
        tip: "Mantén abierta y al día tu tarjeta más antigua.",
      },
      mix: {
        name: "Entidades y tipos de crédito",
        why: "Pagar bien distintos créditos ayuda. Deber a muchas entidades o retirar efectivo con la tarjeta resta.",
        tip: "No tomes un crédito solo para sumar variedad.",
      },
      applications: {
        name: "Solicitudes recientes",
        why: "Pedir varios créditos en poco tiempo puede leerse como una necesidad urgente de dinero.",
        tip: "Compara primero y presenta una sola solicitud.",
      },
    },
    method: {
      title: "Cómo lo calculamos",
      text: "Infocorp y las demás centrales no publican cuánto pesa cada factor. Usamos los pesos públicos de FICO, el score más conocido de Estados Unidos, y los ajustamos con lo que muestran un análisis del Banco Central de Reserva del Perú y un estudio de la Universidad ESAN. Los límites por atraso y los puntos dentro de cada factor son criterio nuestro. Los rangos de bajo a excelente son referencias del mercado, no cortes oficiales.",
    },
  },
  record: {
    title: "Qué entra en tu historial crediticio",
    lead: "Es el registro de cómo manejas lo que te prestan. El puntaje resume ese registro en un número.",
    question: "¿Entra en tu historial?",
    yes: "Sí entra",
    no: "No entra",
    right: "¡Correcto!",
    wrong: "Casi. Es al revés.",
    tally: (hits, total) => `Acertaste ${hits} de ${total}`,
    next: "Siguiente",
    finish: "Ver cómo me fue",
    again: "Jugar otra vez",
    seeAll: "Ver la lista completa",
    inside: {
      title: "Sí entra",
      items: [
        "Tarjetas de crédito, su línea y lo que debes en ellas",
        "Préstamos personales, vehiculares, hipotecarios y de negocio",
        "Días de atraso y tu categoría en la SBS",
        "Préstamos en los que eres aval",
        "Deudas de telefonía, servicios y comercios, si la empresa las reporta",
        "Protestos y las entidades que consultaron tu historial",
      ],
    },
    outside: {
      title: "Normalmente no entra",
      items: [
        "Tu sueldo: el banco lo evalúa aparte",
        "Tus ahorros y tu tarjeta de débito",
        "Las juntas o panderos",
        "Lo que mueves por Yape o Plin",
        "Deudas con familiares, amigos o prestamistas informales",
      ],
    },
  },
  life: {
    title: "El crédito en la vida real",
    lead: "Pocas veces se enseña en el colegio. Así funcionan las situaciones que aparecen en la familia, el barrio y el trabajo.",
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
    lead: "Prueba con tu tarjeta y mira qué cambia si le pones parte de tu grati. Los montos son un ejemplo: cámbialos por los tuyos.",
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
    chart: "Lo que debes, mes a mes",
    plain: "Solo con tu pago fijo",
    boosted: "Con el abono de hoy",
    months: (months) => (months === 1 ? "1 mes" : `${months} meses`),
  },
  sbs: {
    title: "Tu categoría en la SBS no es lo mismo que tu score",
    lead: "La Superintendencia de Banca, Seguros y AFP (SBS) reúne lo que reportan las entidades financieras. Te clasifican en cinco categorías según tus días de atraso. Estos son los de créditos de consumo, como tarjetas y préstamos personales.",
    slider: "Días de atraso",
    days: (days) => (days === 1 ? "1 día" : days > 120 ? "Más de 120 días" : `${days} días`),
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
