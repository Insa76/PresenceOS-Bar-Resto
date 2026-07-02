import {
  Router,
} from "express";

import {
  listActions,
  listActiveActions,
  create,
  activate,
  deactivate,
} from "./commercialActions.controller.js";

const router =
  Router();

router.get(
  "/commercial-actions",
  listActions
);

router.get(
  "/commercial-actions/active",
  listActiveActions
);

router.post(
  "/commercial-actions",
  create
);

router.post(
  "/commercial-actions/:id/activate",
  activate
);

router.post(
  "/commercial-actions/:id/deactivate",
  deactivate
);

export default router;