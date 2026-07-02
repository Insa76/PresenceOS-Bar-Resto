import { prisma }
from "../../config/prisma.js";

import {
  mapTableLive,
} from "./tableLive.mapper.js";

import {
  getActiveExperiences,
} from "../experience/experience.service.js";

import {
  mapExperienceCard,
} from "./experienceCard.mapper.js";

import {
  getOrders,
} from "../orders/order.service.js";

export async function getOperationsBoard() {

  const experiences =
    await getActiveExperiences();

  return {

  summary: {

    active:
      experiences.length,

    exploring:
      experiences.filter(
        (e) =>
          e.stage ===
          "EXPLORING"
      ).length,

    ordering:
      experiences.filter(
        (e) =>
          e.stage ===
          "ORDERING"
      ).length,

    preparing:
      experiences.filter(
        (e) =>
          e.stage ===
          "PREPARING"
      ).length,

    dining:
      experiences.filter(
        (e) =>
          e.stage ===
          "DINING"
      ).length,

    requestBill:
      experiences.filter(
        (e) =>
          e.stage ===
          "REQUEST_BILL"
      ).length,

    paymentPending:
      experiences.filter(
        (e) =>
          e.stage ===
          "PAYMENT_PENDING"
      ).length,

  },
  

  experiences:
    experiences.map(
      mapExperienceCard
    ),

};

}

export async function getKitchenBoard() {

  const orders =
    await getOrders();

  return {

    summary: {

      new:
        orders.filter(
          (o:any)=>
            o.status==="NEW"
        ).length,

      preparing:
        orders.filter(
          (o:any)=>
            o.status==="PREPARING"
        ).length,

      ready:
        orders.filter(
          (o:any)=>
            o.status==="READY"
        ).length,

    },

    orders,

  };

}

export async function getServiceBoard() {

  const experiences =
    await getActiveExperiences();

     console.log("=== EXPERIENCES ===");

  const orders =
    await getOrders();

  return {

    readyOrders:

      orders.filter(
        (o: any) =>
          o.status === "READY"
      ),

    pendingBills:

      experiences.filter(
        (e: any) =>
          e.stage === "REQUEST_BILL"
      ),

  };

}

export async function getTablesLive() {

  const zones =
    await prisma.zone.findMany({

      orderBy: {

        name: "asc",

      },

    });

  const experiences =
    await getActiveExperiences();

  return zones.map((zone) => {

    const experience =
      experiences.find(

        (e) =>
          e.table.id === zone.id

      );

    return mapTableLive(
      zone,
      experience
    );

  });

}

