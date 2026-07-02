import { Router }
from "express";

import {
  listPromotions,
  listActivePromotions,
  create,
  deactivate,
  analytics,
} from "./promotions.controller.js";

const router =
  Router();

router.get(
  "/promotions",
  listPromotions
);

router.get(
  "/promotions/analytics",
  analytics
);

router.get(
  "/promotions/active",
  listActivePromotions
);

router.post(
  "/promotions",
  create
);

router.post(
  "/promotions/:id/deactivate",
  deactivate
);

export default router;