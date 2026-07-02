import { Router }
  from "express";

import {
  getManagerBrief,
} from "./managerAgent.controller.js";

const router =
  Router();

router.get(
  "/manager/brief",
  getManagerBrief
);

export default router;