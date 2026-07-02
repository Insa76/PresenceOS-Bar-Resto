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

    take: 10,
  });
}

export async function getRevenueByCocktail() {
  return prisma.orderItem.groupBy({
    by: ["name"],

    _sum: {
      subtotal: true,
      quantity: true,
    },

    orderBy: {
      _sum: {
        subtotal: "desc",
      },
    },

    take: 10,
  });
}

export async function getPeakHours() {
  const orders =
    await prisma.order.findMany({
      select: {
        createdAt: true,
      },
    });

  const hours: Record<
    string,
    number
  > = {};

  orders.forEach((order) => {
    const hour =
      order.createdAt.getHours();

    hours[hour] =
      (hours[hour] || 0) + 1;
  });

  return Object.entries(hours)
    .map(([hour, count]) => ({
      hour: Number(hour),
      count,
    }))
    .sort(
      (a, b) =>
        a.hour - b.hour
    );
}

export async function getCommercialAnalytics() {
  const [
    topCocktails,
    revenueByCocktail,
    peakHours,
  ] = await Promise.all([
    getTopCocktails(),
    getRevenueByCocktail(),
    getPeakHours(),
  ]);

  return {
    topCocktails: topCocktails.map(
      (item) => ({
        name: item.name,
        quantity:
          item._sum.quantity ?? 0,
      })
    ),

    revenueByCocktail:
      revenueByCocktail.map(
        (item) => ({
          name: item.name,
          quantity:
            item._sum.quantity ?? 0,

          revenue: Number(
            item._sum.subtotal ?? 0
          ),
        })
      ),

    peakHours,
  };
}