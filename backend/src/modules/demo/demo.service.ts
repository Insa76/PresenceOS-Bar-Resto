import { prisma } from "../../config/prisma.js";

export async function resetDemo() {

  return prisma.$transaction(async (tx) => {

    await tx.session.updateMany({

      where: {
        status: "ACTIVE",
      },

      data: {

        status: "ENDED",

        endedAt: new Date(),

      },

    });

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