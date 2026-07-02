import { getDashboard }
  from "../dashboard/dashboard.service.js";

import {
  getCommercialAnalytics
} from "../analytics/commercialAnalytics.service.js";

export async function generateExecutiveBrief() {

  const dashboard =
    await getDashboard();

  const analytics =
    await getCommercialAnalytics();

  const summary: string[] = [];

  const recommendations: string[] = [];

  let riskLevel =
    "LOW";

  const leader =
    analytics.topCocktails?.[0];

  if (leader) {

    summary.push(
      `${leader.name} lidera las ventas con ${leader.quantity} pedidos.`
    );

    recommendations.push(
      `Mantener stock reforzado de ${leader.name}.`
    );
  }

  summary.push(
    `La ocupación actual es del ${dashboard.occupancyRate}%.`
  );

  if (
    dashboard.occupancyRate < 30
  ) {

    recommendations.push(
      "Evaluar promoción Happy Hour."
    );

  }

  if (
    dashboard.alerts
      .staleOrders > 0
  ) {

    riskLevel = "MEDIUM";

    summary.push(
      `${dashboard.alerts.staleOrders} pedidos demorados detectados.`
    );

    recommendations.push(
      "Priorizar preparación de pedidos pendientes."
    );
  }

  if (
    dashboard.alerts
      .longOccupiedTables > 0
  ) {

    riskLevel = "HIGH";

    summary.push(
      `${dashboard.alerts.longOccupiedTables} mesas permanecen ocupadas más de 90 minutos.`
    );

    recommendations.push(
      "Aumentar rotación de mesas."
    );
  }

  summary.push(
    `Facturación actual: $${Number(
      dashboard.revenue
    ).toLocaleString("es-AR")}.`
  );

  return {
    summary,
    recommendations,
    riskLevel,
  };
}