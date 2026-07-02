import { prisma } from "../../config/prisma.js";
import { buildExperience } from "./engine/buildExperience.js";
import { io } from "../../server.js";

export async function getActiveExperiences() {

  const sessions =
    await prisma.session.findMany({

      where: {
        status: "ACTIVE",
      },

      include: {

        zone: true,

        guests: true,

        events: {
          orderBy: {
            createdAt: "asc",
          },
        },

        orders: {
          include: {
            items: true,
          },
        },

      },

    });

    console.log("SESSIONS ACTIVAS");

sessions.forEach((s) => {

  console.log(
    s.id,
    s.status,
    s.zone?.name
  );

});

  return sessions.map(
    buildExperience
  );
  

}

export async function getExperience(
  sessionId: string
) {

  const session =
    await prisma.session.findUnique({

      where: {
        id: sessionId,
      },

      include: {

        zone: true,

        guests: true,

        events: {
          orderBy: {
            createdAt: "asc",
          },
        },

        orders: {
          include: {
            items: true,
          },
        },

      },

    });

  if (!session) {
    return null;
  }

  return buildExperience(
    session
  );

}

export async function requestBill(
  sessionId: string
) {

  await prisma.$transaction(

    async (tx) => {

      await tx.experienceEvent.create({

        data: {

          sessionId,

          type: "REQUEST_BILL",

          title: "Cuenta solicitada",

          description:
            "El cliente solicitó la cuenta.",

        },

      });

    }

  );

  io.emit(
  "experience:updated",
  {
    sessionId,
  }
);

  return getExperience(
    sessionId
  );

}

export async function closeExperience(
  sessionId: string
) {

  return prisma.$transaction(

    async (tx) => {

      const session =
        await tx.session.findUnique({

          where: {
            id: sessionId,
          },

        });

      if (!session) {

        throw new Error(
          "Session not found"
        );

      }

      // 1. Registrar evento
      await tx.experienceEvent.create({

        data: {

          sessionId,

          type: "PAYMENT_COMPLETED",

          title: "Pago realizado",

          description:
            "La experiencia fue finalizada.",

        },

      });

      // 2. Marcar pedidos pendientes como entregados
      await tx.order.updateMany({

        where: {

          sessionId,

          status: {

            not: "DELIVERED",

          },

        },

        data: {

          status: "DELIVERED",

        },

      });

      // 3. Cerrar sesión
      await tx.session.update({

        where: {
          id: sessionId,
        },

        data: {

          status: "ENDED",

          endedAt:
            new Date(),

        },

      });

      // 4. Liberar mesa
      await tx.zone.update({

        where: {
          id: session.zoneId,
        },

        data: {

          status: "FREE",

          statusAt:
            new Date(),

        },

      });

      io.emit(
  "experience:closed",
  {
    sessionId,
  }
);

      return {

        success: true,

      };

    }

  );

}