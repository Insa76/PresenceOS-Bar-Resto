import { Router }
from "express";

import {
  getActiveSessions,
  getSession,
  openSessionController
} from "./session.controller.js";

const router =
  Router();

router.get(
  "/sessions/active",
  getActiveSessions
);

router.post(
  "/sessions/open",
  openSessionController
);

router.get(
  "/:id",
  getSession
);

export default router;