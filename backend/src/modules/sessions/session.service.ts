import { prisma } from "../../config/prisma.js";

import * as sessionRepository
from "./session.repository.js";

const DEMO_MODE = true;

export async function createSession(
  zoneId: string
) {

  return prisma.session.create({

    data: {

      deviceId:
        crypto.randomUUID(),

      zoneId,

      status: "ACTIVE",

    },

  });

}

export async function getSession(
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

        orderBy: {
          createdAt: "desc",
        },

      },

    },

  });

}

export async function getActiveSessions() {

  return sessionRepository.findActiveSessions();

}

export async function openSession(
  zoneId: string
) {

  return prisma.$transaction(

    async (tx) => {

      if (DEMO_MODE) {

        // 1. Cerrar cualquier sesión activa
        await tx.session.updateMany({

          where: {

            zoneId,

            status: "ACTIVE",

          },

          data: {

            status: "ENDED",

            endedAt:
              new Date(),

          },

        });

        // 2. Liberar la mesa
        await tx.zone.update({

          where: {
            id: zoneId,
          },

          data: {

            status: "FREE",

            statusAt:
              new Date(),

          },

        });

      } else {

        // Producción:
        // reutilizar la experiencia activa

        const existing =
          await tx.session.findFirst({

            where: {

              zoneId,

              status: "ACTIVE",

            },

            orderBy: {

              startedAt:
                "desc",

            },

          });

        if (existing) {

          return existing;

        }

      }

      // 3. Crear nueva sesión

      const session =
        await tx.session.create({

          data: {

            zoneId,

            deviceId:
              crypto.randomUUID(),

            status: "ACTIVE",

          },

        });

      // 4. Marcar la mesa como ocupada

      await tx.zone.update({

        where: {

          id: zoneId,

        },

        data: {

          status: "OCCUPIED",

          statusAt:
            new Date(),

        },

      });

      return session;

    }

  );

}