export function buildTimeline(
  context: any
) {

  const events: any[] = [];

  events.push({

    type: "SESSION_STARTED",

    title: "Experience iniciada",

    time:
      context.session.startedAt,

  });

  context.orders.forEach(
    (order: any) => {

      events.push({

        type: "ORDER_CREATED",

        title:
          `Pedido #${order.id.slice(0, 6)}`,

        subtitle:
          order.status,

        time:
          order.createdAt,

      });

    }
  );

  return events.sort(

    (a, b) =>

      new Date(a.time).getTime() -
      new Date(b.time).getTime()

  );

}