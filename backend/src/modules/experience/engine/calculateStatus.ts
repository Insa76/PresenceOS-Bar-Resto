export function calculateStatus(
  context: any
) {

  if (
    context.orders.some(
      (o: any) =>
        o.status === "READY"
    )
  ) {
    return "READY";
  }

  if (
    context.orders.some(
      (o: any) =>
        o.status === "PREPARING"
    )
  ) {
    return "PREPARING";
  }

  if (
    context.orders.length > 0
  ) {
    return "DINING";
  }

  return "ORDERING";

}