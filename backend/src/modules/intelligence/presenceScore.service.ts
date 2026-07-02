import {
  getDashboard,
} from "../dashboard/dashboard.service.js";

export async function calculatePresenceScore() {

  const dashboard =
    await getDashboard();

  let score = 100;

  const breakdown = {
    operations: 100,
    occupancy: 100,
    service: 100,
    sales: 100,
  };

  /*
   * Pedidos demorados
   */

  if (
    dashboard.alerts
      .staleOrders > 0
  ) {

    const penalty =
      dashboard.alerts
        .staleOrders * 10;

    score -= penalty;

    breakdown.service -=
      penalty;
  }

  /*
   * Mesas ocupadas demasiado tiempo
   */

  if (
    dashboard.alerts
      .longOccupiedTables > 0
  ) {

    const penalty =
      dashboard.alerts
        .longOccupiedTables * 15;

    score -= penalty;

    breakdown.operations -=
      penalty;
  }

  /*
   * Ocupación baja
   */

  if (
    dashboard.occupancyRate <
    30
  ) {

    score -= 10;

    breakdown.occupancy -=
      10;
  }

  /*
   * Más pedidos nuevos
   * que listos
   */

  if (
    dashboard.orders.active >
    dashboard.orders.ready
  ) {

    score -= 5;

    breakdown.service -=
      5;
  }

  score =
    Math.max(
      0,
      Math.min(
        100,
        score
      )
    );

  const level =
    score >= 90
      ? "EXCELLENT"
      : score >= 75
        ? "GOOD"
        : score >= 50
          ? "WARNING"
          : "CRITICAL";

  return {
    score,
    level,
    breakdown,
  };
}