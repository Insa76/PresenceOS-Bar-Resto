import crypto from "crypto";

const promotions: any[] = [];

export function getPromotions() {
  return promotions;
}

export function createPromotion(
  data: any
) {

  const promotion = {
    id: crypto.randomUUID(),

    title:
      data.title,

    description:
      data.description,

    discountPercent:
      data.discountPercent ?? 0,

    campaignType:
      data.campaignType ??
      "PROMOTION",

    startsAt:
      data.startsAt ??
      new Date(),

    endsAt:
      data.endsAt ?? null,

    active: true,

    createdAt:
      new Date(),
  };

  promotions.push(
    promotion
  );

  return promotion;
}

export function getActivePromotions() {
  return promotions.filter(
    (p) => p.active
  );
}

export function deactivatePromotion(
  id: string
) {
  const promotion =
    promotions.find(
      (p) => p.id === id
    );

  if (!promotion) {
    return null;
  }

  promotion.active = false;

  return promotion;
}