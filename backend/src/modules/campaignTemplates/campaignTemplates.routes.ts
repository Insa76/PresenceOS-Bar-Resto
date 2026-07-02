import { Router }
from "express";

import {
  listTemplates,
} from "./campaignTemplates.controller.js";

const router =
  Router();

router.get(
  "/campaign-templates",
  listTemplates
);

export default router;