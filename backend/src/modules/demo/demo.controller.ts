import { Request, Response } from "express";

import {
  resetDemo,
} from "./demo.service.js";

export async function resetDemoController(
  req: Request,
  res: Response
) {

  try {

    const result =
      await resetDemo();

    res.json(result);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: "RESET_ERROR",
    });

  }

}