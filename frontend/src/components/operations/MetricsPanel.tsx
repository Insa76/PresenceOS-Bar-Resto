import {
  useEffect,
  useState,
} from "react";

import {
  ClipboardList,
  Clock3,
  CircleCheck,
  DollarSign,
  TrendingUp,
  GlassWater,
} from "lucide-react";

import {
  fetchOrderMetrics,
} from "../../api/orderMetrics";

type Metrics = {
  totalOrders: number;
  activeOrders: number;
  deliveredOrders: number;
  revenue: number;
  averageTicket: number;
  topCocktail: {
    name: string;
    quantity: number;
  } | null;
};

export default function MetricsPanel() {
  const [metrics, setMetrics] =
    useState<Metrics | null>(null);

  useEffect(() => {
    fetchOrderMetrics()
      .then((data) => {
        setMetrics({
          ...data,
          revenue: Number(
            data.revenue ?? 0
          ),
        });
      });
  }, []);

  if (!metrics) {
    return (
      <div className="text-gray-400">
        Cargando métricas...
      </div>
    );
  }

  return (
    <div>
      <h2
        className="
          text-xl
          font-bold
          text-white
          mb-6
        "
      >
        Dashboard Ejecutivo
      </h2>

      <div className="space-y-4">

        <MetricCard
          icon={
            <ClipboardList
              size={22}
            />
          }
          label="Pedidos Totales"
          value={
            metrics.totalOrders
          }
        />

        <MetricCard
          icon={
            <Clock3
              size={22}
            />
          }
          label="Pedidos Activos"
          value={
            metrics.activeOrders
          }
        />

        <MetricCard
          icon={
            <CircleCheck
              size={22}
            />
          }
          label="Entregados"
          value={
            metrics.deliveredOrders
          }
        />

        <MetricCard
          icon={
            <DollarSign
              size={22}
            />
          }
          label="Facturación"
          value={`$${metrics.revenue.toLocaleString(
            "es-AR"
          )}`}
        />

        <MetricCard
          icon={
            <TrendingUp
              size={22}
            />
          }
          label="Ticket Promedio"
          value={`$${Number(
            metrics.averageTicket
          ).toLocaleString(
            "es-AR"
          )}`}
        />

      </div>

      {metrics.topCocktail && (
        <div
          className="
            mt-6
            bg-[#222833]
            rounded-2xl
            p-5
          "
        >
          <div
            className="
              flex
              items-center
              gap-2
              mb-3
              text-[#C9A86A]
            "
          >
            <GlassWater
              size={20}
            />

            <span>
              Cocktail Líder
            </span>
          </div>

          <div
            className="
              text-white
              text-2xl
              font-bold
            "
          >
            {
              metrics.topCocktail
                .name
            }
          </div>

          <div
            className="
              text-gray-400
              mt-1
            "
          >
            {
              metrics.topCocktail
                .quantity
            }{" "}
            pedidos
          </div>
        </div>
      )}
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div
      className="
        bg-[#222833]
        rounded-2xl
        p-5
      "
    >
      <div
        className="
          flex
          items-center
          gap-3
          mb-3
        "
      >
        <div
          className="
            text-[#C9A86A]
          "
        >
          {icon}
        </div>

        <div
          className="
            text-gray-400
            text-sm
          "
        >
          {label}
        </div>
      </div>

      <div
        className="
          text-3xl
          font-bold
          text-white
        "
      >
        {value}
      </div>
    </div>
  );
}