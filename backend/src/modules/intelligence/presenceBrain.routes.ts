import { Router }
  from "express";

import {
  getBrain,
} from "./presenceBrain.controller.js";

const router =
  Router();

router.get(
  "/intelligence/brain",
  getBrain
);

export default router;