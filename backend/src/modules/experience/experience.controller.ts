import { Request, Response } from "express";

import * as experienceService
  from "./experience.service.js";

export async function getActiveExperiences(
  req: Request,
  res: Response
) {

  try {

    const experiences =
      await experienceService.getActiveExperiences();

    res.json({
      experiences,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Error loading experiences",
    });

  }

}

export async function getExperience(
  req: Request,
  res: Response
) {

  try {

    const experience =
      await experienceService.getExperience(
        req.params.id
      );

    if (!experience) {

      return res.status(404).json({
        message:
          "Experience not found",
      });

    }

    res.json(experience);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message:
        "Error loading experience",
    });

  }

}

export async function requestBill(
  req: Request,
  res: Response
) {

  try {

    const experience =
      await experienceService.requestBill(
        req.params.id
      );

    res.json(experience);

  } catch (error) {

    console.error(error);

    res.status(500).json({

      message:
        "Error requesting bill",

    });

  }

}

export async function closeExperience(
  req: Request,
  res: Response
) {

  try {

    const experience =
      await experienceService.closeExperience(
        req.params.id
      );

    res.json(experience);

  } catch (error) {

    console.error(error);

    res.status(500).json({

      message:
        "Error closing experience",

    });

  }

}