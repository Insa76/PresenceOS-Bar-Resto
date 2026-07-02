import { Router } from "express";
import { prisma } from "../../config/prisma.js";

import {
  listOrders,createOrderController, updateOrderStatusController, getMetricsController, getOrderController, getActiveOrderController,getTimelineController
} from "./order.controller.js";

const router = Router();

router.get(
  "/orders",
  listOrders
);

router.post(
  "/orders",
  createOrderController
);

router.patch(
  "/orders/:id/status",
  updateOrderStatusController
);

router.get(
  "/orders/metrics",
  getMetricsController
);

router.get(
  "/orders/timeline",
  getTimelineController
);

router.get(
  "/orders/:id",
  getOrderController
);

router.get(
  "/zones/:zoneId/orders/active",
  getActiveOrderController
);




export default router;