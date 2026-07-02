const campaignTemplates = [
  {
    id: "happy-hour",
    title: "Happy Hour",
    description:
      "20% OFF en cocktails seleccionados",
    discountPercent: 20,
  },

  {
    id: "after-office",
    title: "After Office",
    description:
      "15% OFF de 18 a 21 hs",
    discountPercent: 15,
  },

  {
    id: "gin-night",
    title: "2x1 Gin",
    description:
      "Promoción especial en Gin Tonic",
    discountPercent: 50,
  },

  {
    id: "cocktail-week",
    title: "Cocktail de la Semana",
    description:
      "25% OFF en cocktail destacado",
    discountPercent: 25,
  },

  {
    id: "ladies-night",
    title: "Ladies Night",
    description:
      "20% OFF para grupos seleccionados",
    discountPercent: 20,
  },
];

export function getCampaignTemplates() {
  return campaignTemplates;
}