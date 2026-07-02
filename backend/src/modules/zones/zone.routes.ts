import { Router } from "express";

import {
  listZones,
  updateZoneStatusController,
  getZoneController,
  getZoneMetricsController,
  releaseAllZonesController,
} from "./zone.controller.js";


const router = Router();

router.get(
  "/zones",
  listZones
);

router.patch(
  "/zones/:id/status",
  updateZoneStatusController
);

router.get(
  "/zones/metrics",
  getZoneMetricsController
);

router.get(
  "/zones/:id",
  getZoneController
);

router.post(
  "/zones/release-all",
  releaseAllZonesController
);


export default router;