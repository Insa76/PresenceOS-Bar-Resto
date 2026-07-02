import { prisma } from "../../config/prisma.js";
import { io } from "../../server.js";

export async function getOrders() {
  return prisma.order.findMany({
    include: {
      items: true,
      zone: true,
    },

    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function createOrder(data: {
  venueId: string;
  zoneId?: string;
  sessionId?: string;
  promotionName?: string;
  promotionDiscount?: number;

  items: {
    name: string;
    quantity: number;
    unitPrice: number;
  }[];
}) {

  const total =
    data.items.reduce(
      (sum, item) =>
        sum +
        item.quantity *
        item.unitPrice,
      0
    );

  const order =
    await prisma.order.create({

      data: {

        venueId: data.venueId,

        zoneId: data.zoneId,

        sessionId: data.sessionId,

        promotionName:
          data.promotionName,

        promotionDiscount:
          data.promotionDiscount,

        total,

        items: {

          create:
            data.items.map(
              (item) => ({

                name: item.name,

                quantity:
                  item.quantity,

                unitPrice:
                  item.unitPrice,

                subtotal:
                  item.quantity *
                  item.unitPrice,

              })
            ),

        },

      },

      include: {

        items: true,

        zone: true,

      },

    });

  if (data.zoneId) {

    await prisma.zone.update({

      where: {
        id: data.zoneId,
      },

      data: {

        status: "OCCUPIED",

        statusAt:
          new Date(),

      },

    });

  }

  io.emit(
    "order:new",
    order
  );

  return order;

}

export async function updateOrderStatus(
  orderId: string,
  status: any
) {

  const current =
    await prisma.order.findUnique({

      where: {
        id: orderId,
      },

    });

  if (!current) {
    throw new Error(
      "Order not found"
    );
  }

  return prisma.$transaction(

    async (tx) => {

      const updated =
        await tx.order.update({

          where: {
            id: orderId,
          },

          data: {
            status,
          },

        });

      await tx.orderStatusLog.create({

        data: {

          orderId,

          fromStatus:
            current.status,

          toStatus:
            status,

        },

      });

      if (
        status === "DELIVERED" &&
        current.zoneId
      ) {

        await tx.zone.update({

          where: {
            id: current.zoneId,
          },

          data: {

            status: "FREE",

            statusAt:
              new Date(),

          },

        });

      }

      io.emit(
        "order:status",
        {
          orderId,
          status,
        }
      );

      if (status === "READY") {

        io.emit(
          "order:ready",
          updated
        );

      }

      if (status === "DELIVERED") {

        io.emit(
          "order:delivered",
          updated
        );

      }

      return updated;

    }

  );

}

export async function getOrderTimeline(
  orderId: string
) {

  return prisma.orderStatusLog.findMany({

    where: {
      orderId,
    },

    orderBy: {
      createdAt: "asc",
    },

  });

}

export async function getOrderById(
  orderId: string
) {

  return prisma.order.findUnique({

    where: {
      id: orderId,
    },

    include: {

      items: true,

      zone: true,

    },

  });

}

export async function getActiveOrderByZone(
  zoneId: string
) {

  return prisma.order.findFirst({

    where: {

      zoneId,

      status: {

        in: [
          "NEW",
          "PREPARING",
          "READY",
        ],

      },

    },

    include: {

      items: true,

    },

    orderBy: {

      createdAt: "desc",

    },

  });

}