export async function fetchOverviewAnalytics() {
  const res = await fetch("http://localhost:3005/analytics/overview");
  return res.json();
}

export async function fetchAnalyticsByZone() {
  const res = await fetch("http://localhost:3005/analytics/by-zone");
  return res.json();
}
