
import {
  getPresenceBrain,
} from "./presenceBrain.service.js";

export async function generateManagerBrief() {

  const brain =
    await getPresenceBrain();

  const leader =
    brain.analytics
      ?.topCocktails?.[0];

  const summary: string[] = [];

  summary.push(
    `Presence Score ${brain.score.score}.`
  );

  summary.push(
    `Ocupación actual ${brain.dashboard.occupancyRate}%.`
  );

  summary.push(
    `Facturación actual $${Number(
      brain.dashboard.revenue
    ).toLocaleString("es-AR")}.`
  );

  if (leader) {

    summary.push(
      `${leader.name} lidera ventas con ${leader.quantity} pedidos.`
    );

  } else {

    summary.push(
      "No existe un cocktail líder."
    );

  }

  if (
    brain.dashboard.alerts
      ?.staleOrders > 0
  ) {

    summary.push(
      `Existen ${brain.dashboard.alerts.staleOrders} pedidos demorados.`
    );

  } else {

    summary.push(
      "No existen pedidos demorados."
    );

  }

  if (
    brain.dashboard.alerts
      ?.longOccupiedTables > 0
  ) {

    summary.push(
      `Hay ${brain.dashboard.alerts.longOccupiedTables} mesas ocupadas hace más de 90 minutos.`
    );

  }

  return {

    generatedAt:
      new Date(),

    status:
      brain.dashboard
        .occupancyRate > 60
        ? "BUSY"
        : brain.dashboard
            .occupancyRate > 30
          ? "NORMAL"
          : "STABLE",

    score:
      brain.score.score,

    summary,

    recommendations:
      brain.recommendations,

  };
}