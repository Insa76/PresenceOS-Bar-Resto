import { prisma } from "../../config/prisma.js";

export async function getDashboard() {

   console.log("1");

  const totalTables =
    await prisma.zone.count();

    console.log("2");

  const occupiedTables =
    await prisma.zone.count({
      where: {
        status: "OCCUPIED",
      },
    });

    console.log("3");

  const totalOrders =
    await prisma.order.count();

     console.log("4");

  const activeOrders =
    await prisma.order.count({
      where: {
        status: {
          in: [
            "NEW",
            "PREPARING",
            "READY",
          ],
        },
      },
    });
    
     console.log("5");
  const readyOrders =
    await prisma.order.count({
      where: {
        status: "READY",
      },
    });

     console.log("6");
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

     console.log("7");

  const topItems =
    await prisma.orderItem.groupBy({
      by: ["name"],

      _sum: {
        quantity: true,
      },

      orderBy: {
        _sum: {
          quantity: "desc",
        },
      },

      take: 1,
    });

     console.log("8");

  const occupancyRate =
    totalTables > 0
      ? Math.round(
          (occupiedTables * 100) /
            totalTables
        )
      : 0;

       console.log("9");

  const staleOrders =
  await prisma.order.count({
    where: {
      status: "PREPARING",

      createdAt: {
        lt: new Date(
          Date.now() -
          15 * 60 * 1000
        ),
      },
    },
  });

   console.log("10");
  
  const longOccupiedTables =
  await prisma.zone.count({
    where: {
      status: "OCCUPIED",

      statusAt: {
        lt: new Date(
          Date.now() -
          90 * 60 * 1000
        ),
      },
    },
  });

  return {
    tables: {
      total: totalTables,

      occupied:
        occupiedTables,

      free:
        totalTables -
        occupiedTables,
    },

    orders: {
      total:
        totalOrders,

      active:
        activeOrders,

      ready:
        readyOrders,
    },

    alerts: {
       staleOrders,
       longOccupiedTables
    },

    revenue: Number(
      revenue._sum.total ?? 0
    ),

    occupancyRate,

    topCocktail:
      topItems.length > 0
        ? {
            name:
              topItems[0].name,

            quantity:
              Number(
                topItems[0]
                  ._sum
                  .quantity ?? 0
              ),
          }
        : null,
  };
}