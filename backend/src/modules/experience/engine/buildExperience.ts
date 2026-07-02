import { createContext } from "./createContext.js";

import { calculateStatus } from "./calculateStatus.js";
import { calculateDuration } from "./calculateDuration.js";
import { calculateMetrics } from "./calculateMetrics.js";
import { calculateScore } from "./calculateScore.js";
import { calculateAlerts } from "./calculateAlerts.js";
//import { calculatePriority } from "./calculatePriority.js";
import { calculateStage } from "./calculateStage.js";
import { calculateNextAction } from "./calculateNextAction.js";

import { buildTimeline } from "../buildTimeline.js";

export function buildExperience(
  session: any
) {

  const context =
    createContext(session);

  const stage =
    calculateStage(session);

    console.log(
  "Experience:",
  session.id,
  calculateStage(session)
);

  return {

    id: session.id,

    table: {
      id: session.zone.id,
      name: session.zone.name,
    },

    status:
      calculateStatus(context),

    stage,

    startedAt:
      session.startedAt,

    duration:
      calculateDuration(
        session.startedAt
      ),

    guests:
      context.guests,

    orders:
      context.orders,

    score:
      calculateScore(context),

    timeline:
      buildTimeline(context),

    alerts:
      calculateAlerts(context),

    nextAction:
      calculateNextAction({

        ...context,

        stage,

      }),

    //priority:
    //  calculatePriority(context),

    ...calculateMetrics(context),

  };

}