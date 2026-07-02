import { prisma } from "../config/prisma.js";
import { MenuItemType } from "@prisma/client";
import { resolveAutoFeatureRule } from "./ruleResolver.service.js";

export async function simulateAutoFeatureRule(
  venueId: string
) {

  // Resolver regla activa según hora
  const resolved =
    await resolveAutoFeatureRule(
      venueId,
      MenuItemType.DRINK
    );

  if (!resolved) {

    return {

      simulatedAt: new Date(),

      skipped: true,

      reason: "RULE_DISABLED",

    };

  }

  const featureThreshold =
    resolved.featureThreshold;

  const unfeatureThreshold =
    resolved.unfeatureThreshold;

  const startOfDay = new Date();

  startOfDay.setHours(
    0,
    0,
    0,
    0
  );

  // Obtener vistas del día
  const interactions =
    await prisma.interaction.findMany({

      where: {

        createdAt: {

          gte: startOfDay,

        },

        AND: [

          {

            metadata: {

              path: ["event"],

              equals: "ITEM_VIEW",

            },

          },

          {

            metadata: {

              path: ["venueId"],

              equals: venueId,

            },

          },

        ],

      },

      select: {

        metadata: true,

      },

    });

  // Agrupar vistas por ítem
  const viewsMap =
    new Map<
      string,
      {
        views: number;
        name: string;
      }
    >();

  for (const i of interactions) {

    const meta =
      i.metadata as any;

    const itemId =
      meta.itemId;

    const itemName =
      meta.itemName;

    if (!itemId) {

      continue;

    }

    const current =
      viewsMap.get(itemId);

    if (current) {

      current.views += 1;

    } else {

      viewsMap.set(
        itemId,
        {

          views: 1,

          name: itemName,

        }
      );

    }

  }

  // Obtener únicamente bebidas del venue
  const items =
    await prisma.menuItem.findMany({

      where: {

        type:
          MenuItemType.DRINK,

        category: {

          menu: {

            venueId,

          },

        },

      },

      select: {

        id: true,

        name: true,

        isFeatured: true,

        featuredByRule: true,

      },

    });

  const toFeature: {

    itemId: string;

    name: string;

    views: number;

  }[] = [];

  const toUnfeature: {

    itemId: string;

    name: string;

    views: number;

  }[] = [];

  // Simulación
  for (const item of items) {

    const views =
      viewsMap.get(
        item.id
      )?.views ?? 0;

    if (

      views >= featureThreshold &&

      !item.isFeatured

    ) {

      toFeature.push({

        itemId: item.id,

        name: item.name,

        views,

      });

    }

    if (

      item.isFeatured &&

      item.featuredByRule &&

      views < unfeatureThreshold

    ) {

      toUnfeature.push({

        itemId: item.id,

        name: item.name,

        views,

      });

    }

  }

  return {

    simulatedAt: new Date(),

    source:
      resolved.source,

    thresholds: {

      featureThreshold,

      unfeatureThreshold,

    },

    toFeature,

    toUnfeature,

  };

}