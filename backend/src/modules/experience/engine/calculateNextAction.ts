export function calculateNextAction(
  context: any
) {

  const stage =
    context.stage;

  /*
   * Cuenta solicitada
   */

  if (
    stage === "REQUEST_BILL"
  ) {

    return {

      type:
        "COLLECT_PAYMENT",

      priority:
        "HIGH",

      title:
        "Cobrar mesa",

      message:
        "El cliente solicitó la cuenta.",

    };

  }

  /*
   * Pedido listo hace mucho
   */

  if (

    context.lastOrder &&

    context.lastOrder.status ===
      "READY"

  ) {

    return {

      type:
        "DELIVER_ORDER",

      priority:
        "HIGH",

      title:
        "Entregar pedido",

      message:
        "Hay un pedido listo para entregar.",

    };

  }

  /*
   * Segunda ronda
   */

  if (

    stage === "DINING" &&

    context.minutesSinceLastOrder !==
      null &&

    context.minutesSinceLastOrder >=
      20

  ) {

    return {

      type:
        "SECOND_ROUND",

      priority:
        "MEDIUM",

      title:
        "Ofrecer segunda ronda",

      message:
        "Hace varios minutos que no realiza un nuevo pedido.",

    };

  }

  /*
   * Preparando
   */

  if (
    stage === "PREPARING"
  ) {

    return {

      type:
        "PREPARE_ORDER",

      priority:
        "MEDIUM",

      title:
        "Preparando pedido",

      message:
        "La cocina está trabajando en el pedido.",

    };

  }

  /*
   * Pedido en curso
   */

  if (
    stage === "ORDERING"
  ) {

    return {

      type:
        "WAIT_ORDER",

      priority:
        "LOW",

      title:
        "Esperando confirmación",

      message:
        "Esperando que el cliente finalice el pedido.",

    };

  }

  /*
   * Explorando
   */

  if (
    stage === "EXPLORING"
  ) {

    return {

      type:
        "WELCOME",

      priority:
        "LOW",

      title:
        "Cliente explorando",

      message:
        "Todavía está descubriendo la carta.",

    };

  }

  return {

    type:
      "NONE",

    priority:
      "LOW",

    title:
      "Sin acciones",

    message:
      "La experiencia continúa normalmente.",

  };

}