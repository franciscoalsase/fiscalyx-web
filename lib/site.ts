// Datos de contacto y precios en un solo sitio, para cambiarlos sin tocar el diseño.

export const site = {
  name: "Fiscalyx",
  url: "https://www.fiscalyx.com",
  // Página de reservas de Google Calendar: llamadas de 15 minutos, L-V 9:00-14:00 y 16:00-17:30
  reservaLlamada:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3Pjhq7ot7MY7MaGB247iWBkEsjjJqimktMbx_aYWxwbqsvwocw3xooh-xDV-9umRDKVPZDW8MV",
  owner: "Francisco Seva Soriano",
  ownerShort: "Francisco Seva",
  nif: "48559762T",
  colegiado: "4174",
  colegio: "Colegio de Economistas de Alicante",
  address: "Centro ULab, Plaza San Cristóbal 14, 03002 Alicante",
  city: "Alicante",
  email: "info@fiscalyx.com",
  phoneDisplay: "637 46 08 35",
  phoneIntl: "34637460835",
  horario: "Lunes a viernes, de 8:30 a 17:30",
  // Franjas de llamada de los formularios: tienen que cuadrar con el horario de arriba.
  franjas: { manana: "Por la mañana, de 8:30 a 14:00", tarde: "Por la tarde, de 14:00 a 17:30" },
  calendly: "https://calendly.com/francisco-alsase/30min",
  formspreeId: "xkgljdvq",
};

// Los enlaces de WhatsApp pasan por /whatsapp/ para contar los clics en la analítica sin cookies;
// esa página redirige a wa.me con el mismo texto.
export const whatsappDirecto = (text = "Hola, vengo de la web de Fiscalyx.") =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(text)}`;
export const whatsappLink = (text = "Hola, vengo de la web de Fiscalyx.") => `/whatsapp/?t=${encodeURIComponent(text)}`;

// Los precios de criptomonedas se muestran con el IVA incluido, porque los contratan sobre todo particulares,
// a los que hay que anunciar el precio final (TRLGDCU). «total» es el importe con IVA, para los cálculos.
export const prices = {
  autonomoMes: 49,
  sociedadMes: 129,
  nominaMes: 15,
  // Renta sencilla de un particular, con el IVA incluido. El resto, con presupuesto cerrado.
  rentaSencilla: 59,
  // 303 y 130 de un trimestre sin ventas ni gastos, más IVA.
  trimestreSinActividad: 39,
  // Descuento en la Renta con criptomonedas para clientes del plan de autónomos, en %.
  descuentoCripto: 20,
  cripto: [
    {
      name: "Renta con criptomonedas",
      detail:
        "Informe de trazabilidad, cálculo de ganancias y pérdidas, presentación de la Renta y archivo para justificarlo.",
      tiers: [
        { label: "Hasta 50 operaciones en 1 o 2 plataformas, sin staking ni DeFi", price: "179 €", total: 179 },
        { label: "Hasta 200 operaciones", price: "301,29 €", total: 301.29 },
        { label: "Hasta 2.000 operaciones", price: "664,29 €", total: 664.29 },
        { label: "Más de 2.000 operaciones, DeFi o NFT", price: "desde 1.149,50 €", total: 1149.5, criterio: "Depende de los protocolos y monederos; te damos el precio cerrado por escrito antes de empezar." },
      ],
    },
    {
      name: "Modelo 721",
      detail: "Declaración de criptomonedas custodiadas en el extranjero por más de 50.000 €.",
      tiers: [{ label: "Por ejercicio", price: "desde 181,50 €", total: 181.5, criterio: "Depende del número de plataformas; te damos el precio cerrado por escrito antes de empezar." }],
    },
    {
      name: "Regularización o requerimiento",
      detail:
        "Revisión de años anteriores, declaraciones complementarias y respuesta a cartas de Hacienda.",
      tiers: [{ label: "Diagnóstico, descontable si sigues", price: "72,60 €", total: 72.6 }],
    },
  ],
};
