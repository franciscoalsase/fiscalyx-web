// Datos de contacto y precios en un solo sitio, para cambiarlos sin tocar el diseño.

export const site = {
  name: "Fiscalyx",
  url: "https://www.fiscalyx.com",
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
  // Descuento en la Renta con criptomonedas para clientes del plan de autónomos, en %.
  descuentoCripto: 20,
  // Si se da de baja en el primer mes, no paga la cuota; solo el alta en Hacienda y Seguridad Social si la hicimos.
  altaSiBajaPrimerMes: 60,
  cripto: [
    {
      name: "Renta con criptomonedas",
      detail:
        "Informe de trazabilidad, cálculo de ganancias y pérdidas, presentación de la Renta y archivo para justificarlo.",
      tiers: [
        { label: "Hasta 50 operaciones en 1 o 2 plataformas, sin staking ni DeFi", price: "180,29 €", total: 180.29 },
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
