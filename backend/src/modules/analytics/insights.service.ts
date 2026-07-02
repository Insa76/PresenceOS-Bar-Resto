export function generateInsights(
  dashboard: any,
  commercial: any
) {

  const insights: string[] = [];

  const leader =
    commercial.topCocktails?.[0];

  if (leader) {

    insights.push(
      `${leader.name} es el cocktail más vendido con ${leader.quantity} pedidos.`
    );

  }

  if (
    dashboard.alerts
      ?.longOccupiedTables > 0
  ) {

    insights.push(
      `Hay ${dashboard.alerts.longOccupiedTables} mesas ocupadas durante mucho tiempo.`
    );

  }

  if (
    dashboard.alerts
      ?.staleOrders > 0
  ) {

    insights.push(
      `Existen pedidos demorados que requieren atención.`
    );

  }

  return insights;
}