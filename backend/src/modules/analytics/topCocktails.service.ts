import { prisma } from "../../config/prisma.js";

export async function getTopCocktails() {
  return prisma.orderItem.groupBy({
    by: ["name"],

    _sum: {
      quantity: true,
    },

    orderBy: {
      _sum: {
        quantity: "desc",
      },
    },

    take: 5,
  });
}