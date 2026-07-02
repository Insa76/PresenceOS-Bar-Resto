import { fetchDashboard } from "../api/dashboard";
import { fetchCommercialAnalytics } from "../api/commercialAnalytics";

export async function askCopilot(
  question: string
) {

  const dashboard =
    await fetchDashboard();

  const analytics =
    await fetchCommercialAnalytics();

  if (
    question.includes(
      "qué está pasando"
    )
  ) {

    return `
Ocupación actual:
${dashboard.occupancyRate}%.

Facturación:
$${dashboard.revenue}.

Cocktail líder:
${analytics.topCocktails?.[0]?.name}.
`;
  }

  if (
    question.includes(
      "debería hacer"
    )
  ) {

    return `
Activar Happy Hour.

Promocionar
${analytics.topCocktails?.[0]?.name}.
`;
  }

  return `
No tengo una respuesta
para esa consulta todavía.
`;
}