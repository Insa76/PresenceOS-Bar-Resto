import {
  getDashboard,
} from "../dashboard/dashboard.service.js";

import {
  getCommercialAnalytics,
} from "../analytics/commercialAnalytics.service.js";

import {
  calculatePresenceScore,
} from "./presenceScore.service.js";

import {
  generateRecommendations,
} from "./recommendations.service.js";

export async function getPresenceBrain() {

  const [
    dashboard,
    analytics,
    score,
    recommendations,
  ] = await Promise.all([
    getDashboard(),
    getCommercialAnalytics(),
    calculatePresenceScore(),
    generateRecommendations(),
  ]);

  return {

    generatedAt:
      new Date(),

    dashboard,

    analytics,

    score,

    recommendations,

  };
}