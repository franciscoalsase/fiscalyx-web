// Garantía publicada: si un error nuestro, una vez demostrado, te cuesta un recargo o una sanción, lo asumimos.
export function Garantia({ clase = "" }: { clase?: string }) {
  return (
    <p className={`garantia ${clase}`.trim()}>
      <strong>Si un error nuestro te cuesta un recargo o una sanción de Hacienda, lo pagamos nosotros.</strong> Lo
      cubre nuestro seguro de responsabilidad civil profesional: los fallos de nuestro trabajo, una vez demostrados. No
      cubre lo que venga de datos o documentos que no nos llegaron a tiempo, ni el impuesto que ya te correspondía pagar.
    </p>
  );
}

// Seguimiento: además de presentar, seguimos el negocio y, si el cliente la pide, hay una reunión al mes.
export function Seguimiento({ clase = "" }: { clase?: string }) {
  return (
    <p className={`garantia garantia-mes ${clase}`.trim()}>
      <strong>No solo presentamos tus impuestos.</strong> Seguimos cómo va tu negocio durante todo el año y, si la pides,
      tenemos una reunión al mes por videollamada para ver tus números, lo que conviene apartar para impuestos y qué te
      interesa hacer.
    </p>
  );
}
