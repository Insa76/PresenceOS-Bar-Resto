import { Request, Response } from "express";
import { prisma } from "../../config/prisma.js";

import * as sessionService
  from "./session.service.js";

export async function getActiveSessions(
  req: Request,
  res: Response
) {
  try {

    const sessions =
      await prisma.session.findMany({
        where: {
  status: "ACTIVE",
  startedAt: {
    gte: new Date(
      Date.now() -
      1000 * 60 * 60 * 24
    ),
  },
},
        include: {
          zone: true,
          touchpoint: true,
          guests: true,
        },
      });

    const result =
      await Promise.all(
        sessions.map(
          async (session) => {

            const orders =
              await prisma.order.findMany({
                where: {
                  sessionId:
                    session.id,
                },
              });

            const total =
              orders.reduce(
                (sum, order) =>
                  sum +
                  Number(order.total),
                0
              );

            const durationMs =
              Date.now() -
              new Date(
                session.startedAt
              ).getTime();

            const hours =
              Math.floor(
                durationMs /
                  1000 /
                  60 /
                  60
              );

            const minutes =
              Math.floor(
                (
                  durationMs /
                  1000 /
                  60
                ) %
                  60
              );

            return {
              id: session.id,

              touchpointName:
                session.touchpoint?.code ??
                session.zone.name,

              guests:
  Array.isArray(
    (session as any).guests
  )
    ? (session as any).guests.length
    : 0,

              orders:
                orders.length,

              total,

              duration:
                `${String(
                  hours
                ).padStart(
                  2,
                  "0"
                )}:${String(
                  minutes
                ).padStart(
                  2,
                  "0"
                )}`,
            };

          }
        )
      );

    return res.json(
      result
    );

  } catch (error) {

    console.error(error);

    return res
      .status(500)
      .json({
        error:
          "SESSIONS_ERROR",
      });

  }
}

export async function getSession(
  req: Request,
  res: Response
) {

  try {

    const session =
      await sessionService.getSession(
        req.params.id
      );

    if (!session) {

      return res.status(404).json({
        message:
          "Session not found",
      });

    }

    res.json(session);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Internal error",
      });

  }

}

export async function openSessionController(
  req: Request,
  res: Response
) {

  try {

    const session =
      await sessionService.openSession(
        req.body.zoneId
      );

    res.json(session);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "SESSION_ERROR",
    });

  }

}

