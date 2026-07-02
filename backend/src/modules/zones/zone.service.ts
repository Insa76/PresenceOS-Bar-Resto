import { prisma } from "../../config/prisma.js";

export async function getZones() {
  return prisma.zone.findMany({
    orderBy: {
      name: "asc",
    },

    include: {
      orders: {
        where: {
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

        take: 1,
      },
    },
  });
}

export async function updateZoneStatus(
  zoneId: string,
  status: any
) {
  return prisma.zone.update({
    where: {
      id: zoneId,
    },
    data: {
      status,
      statusAt: new Date(),
    },
  });
}

export async function getZoneById(
  id: string
) {
  return prisma.zone.findUnique({
    where: {
      id,
    },
  });
}

export async function getZoneMetrics() {
  const totalTables =
    await prisma.zone.count();

  const occupiedTables =
    await prisma.zone.count({
      where: {
        status: "OCCUPIED",
      },
    });

  return {
    totalTables,
    occupiedTables,
    freeTables:
      totalTables -
      occupiedTables,
  };
}

export async function getZone(
  id: string
) {
  return prisma.zone.findUnique({

    where: {
      id,
    },

    select: {

      id: true,

      name: true,

      venueId: true,

      status: true,

    },

  });
}

export async function createSession(
  zoneId: string
) {

  return prisma.session.create({

    data: {

      zoneId,

      deviceId:
        crypto.randomUUID(),

      status: "ACTIVE",

    },

  });

}

export async function releaseAllZones() {

  return prisma.$transaction(async (tx) => {

    // Finalizar sesiones activas
    await tx.session.updateMany({

      where: {

        status: "ACTIVE",

      },

      data: {

        status: "ENDED",

        endedAt: new Date(),

      },

    });

    // Liberar todas las mesas
    await tx.zone.updateMany({

      data: {

        status: "FREE",

        statusAt: new Date(),

      },

    });

    return {

      success: true,

    };

  });

}