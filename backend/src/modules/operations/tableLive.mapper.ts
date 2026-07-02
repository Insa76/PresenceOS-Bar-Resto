export function mapTableLive(
  zone: any,
  experience?: any
) {

  if (!experience) {

    return {

      id: zone.id,

      name: zone.name,

      status: "FREE",

      stage: "FREE",

      guests: 0,

      orders: 0,

      total: 0,

      duration: "--",

      score: null,

    };

  }

  return {

    id: zone.id,

    name: zone.name,

    status: "OCCUPIED",

    stage: experience.stage,

    guests: experience.guests,

    orders:
      experience.orders.length,

    total:
      experience.total,

    duration:
      experience.duration.formatted,

    score:
      experience.score,

  };

}