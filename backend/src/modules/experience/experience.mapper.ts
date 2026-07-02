import { buildTimeline }
  from "./buildTimeline.js";

export function buildExperience(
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

    id: session.id,

    table: {
      id: session.zone.id,
      name: session.zone.name,
    },

    guests: session.guests,

    orders: session.orders,

    total,

    preparing,

    ready,

    delivered,

    startedAt: session.startedAt,

    timeline: buildTimeline(session),

  };

}