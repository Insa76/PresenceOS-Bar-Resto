import "dotenv/config";
import express from "express";
import cors from "cors";
import { json } from "express";
import { createServer } from "http";
import { Server, Socket } from "socket.io";

import { authMiddleware } from "./middlewares/auth.middleware.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

import { runAlerts } from "./services/alertsRunner.js";
import { runRules } from "./services/rulesRunner.js";

import { touchRouter } from "./routes/touch.js";
import interactionRoutes from "./routes/interaction.js";
import contextRoutes from "./routes/context.routes.js";
import analyticsByZoneRoutes from "./routes/analyticsByZone.routes.js";
import analyticsByVenueRoutes from "./routes/analyticsByVenue.routes.js";
import analyticsRoutes from "./routes/analytics.routes.js";
import alertRoutes from "./routes/alerts.routes.js";
import insightsRoutes from "./routes/insights.routes.js";
import { runTableHeuristics } from "./jobs/tableHeuristics.job.js";
import staffRoutes from "./routes/staff.routes.js";
import trackingRoutes from "./routes/tracking.routes.js";
import menuAnalyticsRoutes from "./routes/menuAnalytics.routes.js";
import menuAdminRoutes from "./routes/menuAdmin.routes.js";
import rulesRoutes from "./routes/rules.routes.js";
import ruleLogsRoutes from "./routes/ruleLogs.routes.js";
import notificationsRoutes from "./routes/notifications.routes.js";
import promoAnalyticsRoutes from "./routes/promoAnalytics.routes.js";
import menuRoutes from "./routes/menu.routes.js";
import cocktailRoutes from "./routes/cocktail.routes.js";
import cocktailAnalyticsRoutes from "./routes/cocktailAnalytics.routes.js";
import orderRoutes from "./modules/orders/order.routes.js";
import zoneRoutes from "./modules/zones/zone.routes.js";
import demoRoutes from "./routes/demo.routes.js";
import commercialAnalyticsRoutes from "./modules/analytics/commercial.routes.js";
import intelligenceRoutes from "./modules/intelligence/intelligence.routes.js";
import presenceBrainRoutes from "./modules/intelligence/presenceBrain.routes.js";
import managerAgentRoutes from "./modules/intelligence/managerAgent.routes.js";
import commercialActionsRoutes from "./modules/commercialActions/commercialActions.routes.js";
import promotionsRoutes from "./modules/promotions/promotions.routes.js";
import campaignTemplatesRoutes from "./modules/campaignTemplates/campaignTemplates.routes.js";
import sessionRoutes from "./modules/sessions/session.routes.js";
import experienceRoutes from "./modules/experience/experience.routes.js";
import operationsRoutes from "./modules/operations/operations.routes.js";

import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";

console.log(
  "DB URL:",
  process.env.DATABASE_URL
);

const app = express();

const server =
  createServer(app);

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://presence-os-bar-resto.vercel.app",
];  

  export const io =
  new Server(server, {
    cors: {
      origin: allowedOrigins,
      methods: [
        "GET",
        "POST",
      ],
    },
  });

io.on(
  "connection",
  (socket: Socket) => {
    console.log(
      "🟢 Socket conectado:",
      socket.id
    );

    socket.on(
      "disconnect",
      () => {
        console.log(
          "🔴 Socket desconectado:",
          socket.id
        );
      }
    );
  }
);

app.get("/test", async (_req, res) => {

  const { PrismaClient } = await import("@prisma/client");

  const prisma = new PrismaClient();

  const zones = await prisma.zone.count();

  await prisma.$disconnect();

  res.json({
    zones,
  });

});

/**
 * CORS
 */
app.use(
  cors({
    origin: allowedOrigins,
    methods: [
      "GET",
      "POST",
      "PATCH",
      "PUT",
      "DELETE",
      "OPTIONS",
    ],
  })
);

app.use(authMiddleware);

app.use(json());

app.use((req, _res, next) => {
  console.log("➡", req.method, req.originalUrl);
  next();
});

app.use("/touch", touchRouter);

app.use(interactionRoutes);
app.use(contextRoutes);
app.use(analyticsByZoneRoutes);
app.use(analyticsByVenueRoutes);
app.use(analyticsRoutes);
app.use(alertRoutes);
app.use(insightsRoutes);
app.use(demoRoutes);
app.use("/staff", staffRoutes);
app.use(trackingRoutes);
app.use(menuAnalyticsRoutes);
app.use(menuAdminRoutes);
app.use(rulesRoutes);
app.use(ruleLogsRoutes);
app.use(notificationsRoutes);
app.use(promoAnalyticsRoutes);
app.use(menuRoutes);
app.use(cocktailRoutes);
app.use(cocktailAnalyticsRoutes);
app.use(orderRoutes);
app.use(zoneRoutes);
app.use(dashboardRoutes);
app.use(commercialAnalyticsRoutes);
app.use(intelligenceRoutes);
app.use(presenceBrainRoutes);
app.use(managerAgentRoutes);
app.use(commercialActionsRoutes);
app.use(promotionsRoutes);
app.use(campaignTemplatesRoutes);
app.use(sessionRoutes);
app.use("/experience", experienceRoutes);
app.use("/operations", operationsRoutes);

app.use(errorMiddleware);

setInterval(() => {
  const from =
    new Date(
      Date.now() -
        15 * 60 * 1000
    );

  runAlerts(from);
}, 60_000);

setInterval(() => {
  runTableHeuristics()
    .catch(console.error);
}, 60_000);

setInterval(() => {
  runRules();
}, 10 * 60 * 1000);

const PORT =
  process.env.PORT || 3005;

server.listen(
  PORT,
  () => {
    console.log(
      `🚀 PresenceOS backend running on http://localhost:${PORT}`
    );
  }
);