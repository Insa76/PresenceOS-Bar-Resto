export function calculatePriority(
  experience: any
) {

  if (
    experience.score.level ===
    "ATTENTION"
  ) {

    return 1;

  }

  if (
    experience.ready > 0
  ) {

    return 2;

  }

  if (
    experience.preparing > 0
  ) {

    return 3;

  }

  return 4;

}