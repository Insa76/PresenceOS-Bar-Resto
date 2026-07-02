import { Router } from "express";

import {
  resetDemoController,
} from "./demo.controller.js";

const router = Router();

router.post(
  "/demo/reset",
  resetDemoController
);

export default router;