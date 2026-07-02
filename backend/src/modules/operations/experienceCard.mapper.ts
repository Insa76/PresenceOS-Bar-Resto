export function mapExperienceCard(
  experience: any
) {

  return {

    id: experience.id,

    table: experience.table,

    stage: experience.stage,

    duration:
      experience.duration,

    guests:
      experience.guests.length,

    orders:
      experience.orders.length,

    total:
      experience.total,

    priority:
      experience.priority,

    alerts:
      experience.alerts,

  };

}