import {
  getDashboard,
} from "../dashboard/dashboard.service.js";

import {
  getCommercialAnalytics,
} from "../analytics/commercialAnalytics.service.js";

export async function generateRecommendations() {

  const dashboard =
    await getDashboard();

  const analytics =
    await getCommercialAnalytics();

  const recommendations = [];

  if (
    dashboard.occupancyRate < 30
  ) {
    recommendations.push({
      category: "REVENUE",

      priority: "HIGH",

      title:
        "Activar Happy Hour",

      reason:
        `La ocupación actual es ${dashboard.occupancyRate}%`,

      impact:
        "Incrementar flujo de clientes",

      confidence: 85,
    });
  }

  if (
    dashboard.alerts.staleOrders > 0
  ) {
    recommendations.push({
      category: "OPERATIONS",

      priority: "HIGH",

      title:
        "Priorizar pedidos demorados",

      reason:
        `${dashboard.alerts.staleOrders} pedidos superan el tiempo esperado.`,

      impact:
        "Reducir tiempos de espera",

      confidence: 95,
    });
  }

  if (
    dashboard.alerts.longOccupiedTables > 0
  ) {
    recommendations.push({
      category: "CUSTOMER",

      priority: "MEDIUM",

      title:
        "Impulsar rotación de mesas",

      reason:
        `${dashboard.alerts.longOccupiedTables} mesas llevan más de 90 minutos.`,

      impact:
        "Aumentar disponibilidad",

      confidence: 75,
    });
  }

  const leader =
    analytics.topCocktails?.[0];

  if (leader) {
    recommendations.push({
      category: "REVENUE",

      priority: "LOW",

      title:
        `Promocionar ${leader.name}`,

      reason:
        "Es el cocktail con mejor rendimiento actual.",

      impact:
        "Aumentar ticket promedio",

      confidence: 82,
    });
  }

  if (
    recommendations.length === 0
  ) {
    recommendations.push({
      category: "SYSTEM",

      priority: "LOW",

      title:
        "Operación estable",

      reason:
        "No se detectaron oportunidades críticas.",

      impact:
        "Mantener estrategia actual",

      confidence: 100,
    });
  }

  return recommendations;
}