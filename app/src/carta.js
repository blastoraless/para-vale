// Texto de la carta, tal cual fue escrito. El segundo párrafo está repartido
// en varios bloques visuales (sin cambiar ni una palabra) para que se lea
// cómodo en el celular. Las fotos se intercalan entre los bloques.

export const BLOQUES = [
  {
    tipo: "p",
    texto:
      "Hola amor, te ves muy bonita hoy, como todos los dias, me dijiste que no querías mucho show.. y respeté eso... porque por vos bajaría la Luna para demostrarte el cariño que te tengo, y las ganas siempre de demostrarte lo especial que sos para mi..",
  },
  { tipo: "foto", clave: "carta1", giro: -4 },
  {
    tipo: "p",
    texto:
      "Desde que apareciste en mi mundo, yo dije woow, que mujer mas perfecta y dije ella va a ser mi novia, a todos mis amigos le afirmaba \"ella va a ser mi novia\", y nadie me creía.. decían que jamás te ibas a fijar en mi.. si supieran la verdad 🤫..",
  },
  {
    tipo: "p",
    texto:
      "Sin nunca antes haberte escrito, sin nunca antes hacer ni la mas mínima interacción, desde el momento que apareciste en mi vida manifeste que ibas a ser mi novia y hoy te tengo de frente, me cuesta aún asimilar que sos vos, y que antes todos los dias entraba a tu perfil a ver tus fotos...",
  },
  { tipo: "foto", clave: "carta2", giro: 3.5 },
  {
    tipo: "p",
    texto:
      "Me cuesta creer que te tengo en frente a una respuesta simple, para tenerte el resto de mi vida, porque te prometo Vale.. te prometo que desde ese día, hasta hoy.. me tenes como un niño, con cada palabra, cada detalle, cada acción que haces me enamoro cada dia mas de vos, hasta de tus enojos.. te veo y cuando me retas, te quiero dar besitos jajaja..",
  },
  {
    tipo: "p",
    texto:
      "Le habia pedido a Dios volver a enamorarme, que queria volver a sentir esas mariposas, esa sensación de amor, ese necesito estar todo el día con ella.. y me mandó un Angel, con unos ojos hermosos.. y esta leyendo ahora todo esto",
    destacado: true,
  },
  { tipo: "foto", clave: "carta3", giro: -2.5 },
  {
    tipo: "p",
    texto: "Creo que ya estoy haciendo mucho show.. Perdón tengo muchas cosas que decir..",
    cierre: true,
  },
];
