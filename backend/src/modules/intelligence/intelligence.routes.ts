import {
  Router,
} from "express";

import {
  getBrief,
} from "./intelligence.controller.js";

import {
  getScore,
} from "./intelligence.controller.js";

import {
  getRecommendations,
} from "./intelligence.controller.js";


const router =
  Router();

router.get(
  "/intelligence/brief",
  getBrief
);

router.get(
  "/intelligence/score",
  getScore
);

router.get(
  "/intelligence/recommendations",
  getRecommendations
);

export default router;