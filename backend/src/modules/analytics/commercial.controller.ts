import {
  getCommercialAnalytics,
} from "./commercialAnalytics.service.js";

export async function getCommercialAnalyticsController(
  req: any,
  res: any
) {
  try {

    const analytics =
      await getCommercialAnalytics();

    res.json(analytics);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error:
        "Failed to load analytics",
    });

  }
}