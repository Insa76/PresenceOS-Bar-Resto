export function calculateScore(
  context: any
) {

  let score = 100;

  const now = Date.now();

  if (context.orders.length === 0) {
    return {
      score: 100,
      level: "NEW",
      color: "blue",
    };
  }

  context.orders.forEach((order: any) => {

    if (order.status === "READY") {

      const minutes = Math.floor(
        (now -
          new Date(order.updatedAt).getTime()) /
        60000
      );

      if (minutes > 10) score -= 30;
      else if (minutes > 5) score -= 15;

    }

  });

  if (score >= 90)
    return { score, level: "EXCELLENT", color: "green" };

  if (score >= 70)
    return { score, level: "GOOD", color: "yellow" };

  return {
    score,
    level: "ATTENTION",
    color: "red",
  };

}