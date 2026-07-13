export function calculateStage(
  session: any
) {

  // Experiencia finalizada
  if (
    session.status === "ENDED"
  ) {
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

  // Pedido entregado
  if (
    session.orders.some(
      (o: any) =>
        o.status === "DELIVERED"
    )
  ) {
    return "DINING";
  }

  // Pedido listo para entregar
  if (
    session.orders.some(
      (o: any) =>
        o.status === "READY"
    )
  ) {
    return "READY";
  }

  // Pedido en preparación
  if (
    session.orders.some(
      (o: any) =>
        o.status === "PREPARING"
    )
  ) {
    return "PREPARING";
  }

  // Ya existe al menos un pedido
  if (
    session.orders.length > 0
  ) {
    return "ORDERING";
  }

  // El cliente aún explora la carta
  return "EXPLORING";

}