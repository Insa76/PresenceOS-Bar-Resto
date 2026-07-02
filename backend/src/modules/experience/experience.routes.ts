import {
  Router,
} from "express";

import {
  getActiveExperiences,
  getExperience,
  requestBill,
  closeExperience,
} from "./experience.controller.js";



const router =
  Router();

router.get(
  "/active",
  getActiveExperiences
);

router.get(
  "/:id",
  getExperience
);

router.post(
  "/:id/request-bill",
  requestBill
);

router.post(
  "/:id/close",
  closeExperience
);

export default router;