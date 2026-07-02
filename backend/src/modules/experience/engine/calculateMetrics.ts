export function calculateMetrics(
  session: any
) {

  const total =
    session.orders.reduce(
      (sum: number, order: any) =>
        sum + Number(order.total),
      0
    );

  const preparing =
    session.orders.filter(
      (o: any) =>
        o.status === "PREPARING"
    ).length;

  const ready =
    session.orders.filter(
      (o: any) =>
        o.status === "READY"
    ).length;

  const delivered =
    session.orders.filter(
      (o: any) =>
        o.status === "DELIVERED"
    ).length;

  return {

    total,

    preparing,

    ready,

    delivered,

    ordersCount:
      session.orders.length,

    guestsCount:
      session.guests.length,

  };

}