export function createContext(
  session: any
) {

  const orders =
    session.orders ?? [];

  const guests =
    session.guests ?? [];

  const events =
    session.events ?? [];

  const total =
    orders.reduce(

      (sum: number, order: any) =>

        sum +
        Number(order.total),

      0

    );

  const lastOrder =
    orders.length > 0
      ? orders[orders.length - 1]
      : null;

  const lastEvent =
    events.length > 0
      ? events[events.length - 1]
      : null;

  const now =
    new Date();

  const minutesSinceLastOrder =
    lastOrder
      ? Math.floor(
          (
            now.getTime() -
            new Date(
              lastOrder.createdAt
            ).getTime()
          ) /
            1000 /
            60
        )
      : null;

  const minutesSinceLastEvent =
    lastEvent
      ? Math.floor(
          (
            now.getTime() -
            new Date(
              lastEvent.createdAt
            ).getTime()
          ) /
            1000 /
            60
        )
      : null;

  return {

    session,

    orders,

    guests,

    events,

    total,

    now,

    lastOrder,

    lastEvent,

    minutesSinceLastOrder,

    minutesSinceLastEvent,

  };

}