import { Request, Response } from "express";
import { getOrders, createOrder, updateOrderStatus, getOrderById, getActiveOrderByZone } from "./order.service.js";
import { getOrderMetrics} from "./orderMetrics.service.js";
import {getRecentTimeline} from "./orderTimeline.service.js";

export async function listOrders(
  req: Request,
  res: Response
) {
  const orders =
    await getOrders();

  res.json({
    orders,
  });
}

export async function createOrderController(
  req: Request,
  res: Response
) {
  const order =
    await createOrder(
      req.body
    );

  return res.status(201).json(
    order
  );
}

export async function updateOrderStatusController(
  req: Request,
  res: Response
) {
  try {

    console.log(
      "PATCH STATUS",
      req.params.id,
      req.body
    );

    const order =
      await updateOrderStatus(
        req.params.id,
        req.body.status
      );

    return res.json(order);

  } catch (error) {

    console.error(
      "UPDATE STATUS ERROR",
      error
    );

    return res.status(500).json({
      error: String(error),
    });
  }
}

export async function getMetricsController(
  req: Request,
  res: Response
) {
  console.log(
    "GET METRICS"
  );

  const metrics =
    await getOrderMetrics();

  console.log(metrics);

  res.json(metrics);
}

export async function getOrderController(
  req: Request,
  res: Response
) {
  try {

    const order =
      await getOrderById(
        req.params.id
      );

    return res.json(order);

  } catch (error) {

    console.error(error);

    return res.status(500).json({
      error:
        "INTERNAL_ERROR",
    });

  }
}

export async function getActiveOrderController(
  req: Request,
  res: Response
) {
  const order =
    await getActiveOrderByZone(
      req.params.zoneId
    );

  res.json(order);
}

export async function getTimelineController(
  req: Request,
  res: Response
) {
  const timeline =
    await getRecentTimeline();

  res.json({
    timeline,
  });
}