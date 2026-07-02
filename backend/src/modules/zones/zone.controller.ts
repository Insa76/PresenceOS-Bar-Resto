import { Request, Response } from "express";

import {
  getZones,
  updateZoneStatus,
  getZoneById,
  getZoneMetrics,
  releaseAllZones,
} from "./zone.service.js";

export async function listZones(
  req: Request,
  res: Response
) {
  try {

    const zones =
      await getZones();

    return res.json({
      zones,
    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });

  }
}

export async function updateZoneStatusController(
  req: Request,
  res: Response
) {
  try {

    const zone =
      await updateZoneStatus(
        req.params.id,
        req.body.status
      );

    return res.json(zone);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });

  }
}

export async function getZoneController(
  req: Request,
  res: Response
) {
  try {

    const zone =
      await getZoneById(
        req.params.id
      );

    if (!zone) {

      return res.status(404).json({
        error: "ZONE_NOT_FOUND",
      });

    }

    return res.json(zone);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });

  }
}

export async function getZoneMetricsController(
  req: Request,
  res: Response
) {
  try {

    const metrics =
      await getZoneMetrics();

    return res.json(metrics);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error: "INTERNAL_ERROR",
    });

  }
}

export async function releaseAllZonesController(
  req: Request,
  res: Response
) {

  try {

    const result =
      await releaseAllZones();

    res.json(result);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "INTERNAL_ERROR",
    });

  }

}