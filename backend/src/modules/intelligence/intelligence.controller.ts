import {
  generateExecutiveBrief,
} from "./executiveBrief.service.js";

import {
  calculatePresenceScore,
} from "./presenceScore.service.js";

import {
  generateRecommendations,
} from "./recommendations.service.js";

export async function getBrief(
  req: any,
  res: any
) {

  const brief =
    await generateExecutiveBrief();

  res.json(brief);

}

export async function getScore(
  req: any,
  res: any
) {

  const score =
    await calculatePresenceScore();

  res.json(score);

}

export async function getRecommendations(
  req: any,
  res: any
) {

  const recommendations =
    await generateRecommendations();

  res.json({
    recommendations,
  });

}