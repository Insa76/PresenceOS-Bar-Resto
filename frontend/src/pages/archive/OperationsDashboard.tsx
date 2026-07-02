import { useEffect, useState } from "react";

import {
  fetchOrderMetrics,
} from "../../api/orderMetrics";

export default function OperationsDashboard() {

  const [metrics, setMetrics] =
    useState<any>(null);

  useEffect(() => {

    fetchOrderMetrics()
      .then(setMetrics);

  }, []);

  if (!metrics) {
    return (
      <div className="p-8">
        Cargando...
      </div>
    );
  }

  return (
    <div className="p-8">

      <h1
        className="
          text-4xl
          font-bold
          mb-8
        "
      >
        Operaciones
      </h1>

      <div
        className="
          grid
          md:grid-cols-3
          gap-6
        "
      >
        <MetricCard
          title="Pedidos Totales"
          value={
            metrics.totalOrders
          }
        />

        <MetricCard
          title="Pedidos Activos"
          value={
            metrics.activeOrders
          }
        />

        <MetricCard
          title="Entregados"
          value={
            metrics.deliveredOrders
          }
        />
      </div>

    </div>
  );
}

function MetricCard({
  title,
  value,
}: any) {
  return (
    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >
      <div
        className="
          text-gray-400
          mb-2
        "
      >
        {title}
      </div>

      <div
        className="
          text-5xl
          font-bold
          text-white
        "
      >
        {value}
      </div>
    </div>
  );
}