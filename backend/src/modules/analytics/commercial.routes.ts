import { Router } from "express";

import {
  getCommercialAnalyticsController,
} from "./commercial.controller.js";

const router = Router();

router.get(
  "/analytics/commercial",
  getCommercialAnalyticsController
);

export default router;