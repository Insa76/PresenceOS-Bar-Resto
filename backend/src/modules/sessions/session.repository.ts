import { prisma } from "../../config/prisma.js";

export async function findActiveSessions() {
  return prisma.session.findMany({
    where: {
      status: "ACTIVE",
    },

    include: {
      zone: true,

      guests: true,

      orders: {
        include: {
          items: true,
        },
      },
    },
  });
}

export async function findById(
  sessionId: string
) {
  return prisma.session.findUnique({
    where: {
      id: sessionId,
    },

    include: {
      zone: true,

      guests: true,

      orders: {
        include: {
          items: true,
        },
      },
    },
  });
}

export async function create(
  zoneId: string
) {
  return prisma.session.create({
    data: {
      zoneId,
      deviceId: crypto.randomUUID(),
      status: "ACTIVE",
    },
  });
}