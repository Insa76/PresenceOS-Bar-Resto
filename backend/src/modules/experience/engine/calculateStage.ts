export function calculateStage(
  session: any
) {

  // Experience cerrada
  if (session.status === "CLOSED") {
    return "CLOSED";
  }

  // El cliente solicitó la cuenta
  if (
    session.events?.some(
      (e: any) =>
        e.type === "REQUEST_BILL"
    )
  ) {
    return "REQUEST_BILL";
  }

  // Hay algún pedido listo
  if (
    session.orders.some(
      (o: any) =>
        o.status === "READY"
    )
  ) {
    return "DINING";
  }

  // Hay algún pedido en preparación
  if (
    session.orders.some(
      (o: any) =>
        o.status === "PREPARING"
    )
  ) {
    return "PREPARING";
  }

  // Ya hizo algún pedido
  if (
    session.orders.length > 0
  ) {
    return "ORDERING";
  }

  // Todavía está explorando la carta
  return "EXPLORING";

}