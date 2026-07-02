import { Request, Response } from "express";
import { prisma } from "../config/prisma.js";
import { trackClick } from "../context/click.tracker.js";

export const createInteraction = async (
  req: Request,
  res: Response
) => {
  try {

    const {
      sessionId,
      type,
      metadata,
    } = req.body;

    if (!sessionId || !type) {

      return res
        .status(400)
        .json({
          error: "MISSING_FIELDS",
        });

    }

    // Validar sesión
    const session =
      await prisma.session.findUnique({

        where: {
          id: sessionId,
        },

        include: {
          zone: true,
        },

      });

    if (!session) {

      return res
        .status(404)
        .json({
          error: "INVALID_SESSION",
        });

    }

    /**
     * Tracking automático
     */
    await trackClick(
      sessionId,
      type
    );

    /**
     * Guardar interacción
     */
    const interaction =
      await prisma.interaction.create({

        data: {

          sessionId,

          type,

          metadata,

        },

      });

    return res.status(201).json({

      ok: true,

      interactionId:
        interaction.id,

      createdAt:
        interaction.createdAt,

    });

  } catch (error) {

    console.error(
      "🔥 interaction error",
      error
    );

    return res
      .status(500)
      .json({
        error: "INTERNAL_ERROR",
      });

  }

};