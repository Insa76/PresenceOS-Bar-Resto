import { Router }
from "express";

import {
  getBoard,
  getServiceBoard,
  getKitchenBoard,
  getTablesLiveController,
} from "./operations.controller.js";

const router =
  Router();

router.get(
  "/board",
  getBoard
);

router.get(
  "/kitchen",
  getKitchenBoard
);

router.get(
  "/service",
  getServiceBoard
);

router.get(
  "/tables-live",
  getTablesLiveController
);

export default router;