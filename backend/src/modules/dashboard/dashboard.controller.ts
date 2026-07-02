import {
  Request,
  Response,
} from "express";

import {
  getDashboard,
} from "./dashboard.service.js";

console.log("ENTRE AL DASHBOARD CONTROLLER");

export async function getDashboardController(
  req: Request,
  res: Response
) {
  const data =
    await getDashboard();

    console.log("LLEGUE AL CONTROLLER");

  res.json(data);
}