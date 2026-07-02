import { prisma } from "../../config/prisma.js";

export async function getOrderMetrics() {

  console.log("1");

  const totalOrders =
    await prisma.order.count();

  console.log("2");

  const activeOrders =
    await prisma.order.count({
      where: {
        status: {
          in: [
            "NEW",
            "ACCEPTED",
            "PREPARING",
            "READY",
          ],
        },
      },
    });

  console.log("3");

  const deliveredOrders =
    await prisma.order.count({
      where: {
        status: "DELIVERED",
      },
    });

  console.log("4");

  const revenue =
    await prisma.order.aggregate({
      _sum: {
        total: true,
      },
      where: {
        status: {
          in: [
            "READY",
            "DELIVERED",
          ],
        },
      },
    });

  console.log("5");

  return {

    totalOrders,

    activeOrders,

    deliveredOrders,

    revenue:
      revenue._sum.total ?? 0,

    averageTicket: 0,

    topCocktail: null,

  };

}