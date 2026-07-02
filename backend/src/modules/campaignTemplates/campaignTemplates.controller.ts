import {
  Request,
  Response,
} from "express";

import {
  getCampaignTemplates,
} from "./campaignTemplates.service.js";

export function listTemplates(
  req: Request,
  res: Response
) {
  res.json(
    getCampaignTemplates()
  );
}