import {
  getPromotions,
  getActivePromotions,
  createPromotion,
  deactivatePromotion,
} from "./promotions.service.js";

import {
  getPromotionAnalytics,
} from "./promotions.analytics.js";

import {
  Request,
  Response,
} from "express";

export function listPromotions(
  req: Request,
  res: Response   
) {
  res.json(
    getPromotions()
  );
}

export function listActivePromotions(
  req: Request,
  res: Response
) {
  res.json(
    getActivePromotions()
  );
}

export function create(
  req: Request,
  res: Response
) {
  const promotion =
    createPromotion(
      req.body
    );

  res.json(
    promotion
  );
}

export function deactivate(
  req: Request,
  res: Response
) {
  const promotion =
    deactivatePromotion(
      req.params.id
    );

  if (!promotion) {
    return res
      .status(404)
      .json({
        error:
          "Promotion not found",
      });
  }

  res.json(
    promotion
  );
}

export async function analytics(
  req: Request,
  res: Response
) {
  const data =
    await getPromotionAnalytics();

  res.json(data);
}

export function listCampaigns(
  req: Request,
  res: Response
) {
  res
  const campaigns =
    getPromotions();

  res.json(
    campaigns
  );
}