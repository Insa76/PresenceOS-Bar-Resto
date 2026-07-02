export function calculateDuration(
  startedAt: Date
) {

  const now = new Date();

  const diff =
    now.getTime() -
    new Date(startedAt).getTime();

  const totalMinutes =
    Math.floor(diff / 60000);

  const hours =
    Math.floor(totalMinutes / 60);

  const minutes =
    totalMinutes % 60;

  return {

    hours,

    minutes,

    formatted:
      `${hours}h ${minutes}m`,

  };

}