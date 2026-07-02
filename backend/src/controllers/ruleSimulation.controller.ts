import { Request, Response } from "express";
import { simulateAutoFeatureRule } from "../services/autoFeatureSimulation.service.js";

export async function simulateRule(
  req: Request,
  res: Response
) {
  try {

    const { venueId } =
      req.params;

    const result =
      await simulateAutoFeatureRule(
        venueId
      );

    return res.json(result);

  } catch (error) {

    console.error(
      "🔥 rule simulation error",
      error
    );

    return res
      .status(500)
      .json({
        error: "INTERNAL_ERROR",
      });

  }
}