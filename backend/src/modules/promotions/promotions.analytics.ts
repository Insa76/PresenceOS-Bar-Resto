import { prisma }
  from "../../config/prisma.js";

export async function getPromotionAnalytics() {

  const orders =
    await prisma.order.findMany({
      where: {
        promotionName: {
          not: null,
        },
      },
    });

  const activePromotions =
    await prisma.order.groupBy({
      by: ["promotionName"],
      where: {
        promotionName: {
          not: null,
        },
      },
    });

  const revenue =
    orders.reduce(
      (sum, order) =>
        sum +
        Number(order.total),
      0
    );

  const promotions: Record<string, number> = {};

  orders.forEach((order) => {

    if (!order.promotionName) {
      return;
    }

    promotions[
      order.promotionName
    ] =
      (promotions[
        order.promotionName
      ] ?? 0) + 1;

  });

  const topPromotion =
    Object.entries(
      promotions
    ).sort(
      (a, b) => b[1] - a[1]
    )[0]?.[0] ?? null;

  return {
    activePromotions:
      activePromotions.length,

    ordersWithPromotion:
      orders.length,

    revenueWithPromotion:
      revenue,

    topPromotion,
  };
}