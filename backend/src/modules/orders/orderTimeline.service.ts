import { prisma } from "../../config/prisma.js";

export async function getRecentTimeline() {
  return prisma.orderStatusLog.findMany({
    take: 20,

    orderBy: {
      createdAt: "desc",
    },

    include: {
      order: {
        include: {
          zone: true,
        },
      },
    },
  });
}