import React, {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import {
  DollarSign,
  GlassWater,
  ClipboardList,
  TrendingUp,
} from "lucide-react";

import {
  fetchOrderMetrics,
} from "../../api/orderMetrics";

import {
  fetchDashboard,
} from "../../api/dashboard";

export default function CommercialManagerBoard() {

  const [metrics, setMetrics] =
    useState<any>(null);

  const [dashboard, setDashboard] =
    useState<any>(null);

  useEffect(() => {

    async function load() {

      try {

        const [
          metricsData,
          dashboardData,
        ] = await Promise.all([
          fetchOrderMetrics(),
          fetchDashboard(),
        ]);

        setMetrics(
          metricsData
        );

        setDashboard(
          dashboardData
        );

      } catch (error) {

        console.error(error);

      }
    }

    load();

    socket.on(
      "order:new",
      load
    );

    socket.on(
      "order:status",
      load
    );

    socket.on(
      "order:ready",
      load
    );

    socket.on(
      "order:delivered",
      load
    );

    return () => {

      socket.off(
        "order:new",
        load
      );

      socket.off(
        "order:status",
        load
      );

      socket.off(
        "order:ready",
        load
      );

      socket.off(
        "order:delivered",
        load
      );

    };

  }, []);

  if (
    !metrics ||
    !dashboard
  ) {
    return (
      <div
        className="
          p-6
          text-white
        "
      >
        Cargando...
      </div>
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-[#11151B]
        p-6
      "
    >
      <div className="mb-8">

        <div
          className="
            text-[#C9A86A]
            uppercase
            tracking-[0.3em]
            text-sm
            mb-3
          "
        >
          Policastro
        </div>

        <h1
          className="
            text-5xl
            font-bold
            text-white
          "
        >
          Gerencia
        </h1>

      </div>

      {/* KPIs */}

      <div
        className="
          grid
          md:grid-cols-4
          gap-6
        "
      >
        <KpiCard
          icon={<DollarSign />}
          title="Facturación"
          value={`$${Number(
            metrics.revenue
          ).toLocaleString(
            "es-AR"
          )}`}
        />

        <KpiCard
          icon={<ClipboardList />}
          title="Pedidos"
          value={
            metrics.totalOrders
          }
        />

        <KpiCard
          icon={<TrendingUp />}
          title="Ticket Promedio"
          value={`$${Number(
            metrics.averageTicket
          ).toLocaleString(
            "es-AR"
          )}`}
        />

        <KpiCard
          icon={<GlassWater />}
          title="Cocktail Líder"
          value={
            metrics.topCocktail
              ?.name ?? "-"
          }
        />
      </div>

      {/* ESTADO OPERATIVO */}

      <div
        className="
          grid
          md:grid-cols-4
          gap-6
          mt-8
        "
      >
        <KpiCard
          icon={<span>🪑</span>}
          title="Mesas Ocupadas"
          value={
            dashboard.tables
              ?.occupied ?? 0
          }
        />

        <KpiCard
          icon={<span>📦</span>}
          title="Pedidos Activos"
          value={
            dashboard.orders
              ?.active ?? 0
          }
        />

        <KpiCard
          icon={<span>🍹</span>}
          title="Pedidos Listos"
          value={
            dashboard.orders
              ?.ready ?? 0
          }
        />

        <KpiCard
          icon={<span>⚠</span>}
          title="Alertas"
          value={
            (dashboard.alerts
              ?.staleOrders ?? 0) +
            (dashboard.alerts
              ?.longOccupiedTables ?? 0)
          }
        />
      </div>

      {/* EXECUTIVE BRIEF */}

      <div
        className="
          mt-8
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
        "
      >
        <h2
          className="
            text-xl
            font-bold
            text-white
            mb-5
          "
        >
          🤖 Executive Brief
        </h2>

        <div
          className="
            space-y-3
            text-gray-300
          "
        >
          <div>
            • Facturación actual:
            {" "}
            $
            {Number(
              metrics.revenue
            ).toLocaleString(
              "es-AR"
            )}
          </div>

          <div>
            • Cocktail líder:
            {" "}
            {metrics.topCocktail
              ?.name ?? "-"}
          </div>

          <div>
            • Ocupación actual:
            {" "}
            {dashboard
              ?.occupancyRate ?? 0}
            %
          </div>

          {(dashboard.alerts
            ?.longOccupiedTables ?? 0) > 0 && (
            <div>
              • Existen mesas
              con permanencia
              prolongada.
            </div>
          )}

          {(dashboard.alerts
            ?.staleOrders ?? 0) > 0 && (
            <div>
              • Hay pedidos
              demorados que
              requieren atención.
            </div>
          )}

          {(dashboard.alerts
            ?.staleOrders ?? 0) === 0 && (
            <div>
              • No existen
              pedidos demorados.
            </div>
          )}
        </div>
      </div>

      {/* COCKTAIL LÍDER */}

      <div
        className="
          mt-8
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
        "
      >
        <h2
          className="
            text-xl
            font-bold
            text-white
            mb-5
          "
        >
          🍸 Cocktail Líder
        </h2>

        <div
          className="
            text-4xl
            font-bold
            text-[#C9A86A]
          "
        >
          {
            metrics.topCocktail
              ?.name ?? "-"
          }
        </div>

        <div
          className="
            text-gray-400
            mt-2
          "
        >
          {
            metrics.topCocktail
              ?.quantity ?? 0
          }
          {" "}
          pedidos
        </div>
      </div>

    </div>
  );
}

function KpiCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string | number;
}) {
  return (
    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
        border
        border-[#2A2F38]
      "
    >
      <div
        className="
          text-[#C9A86A]
          mb-4
        "
      >
        {icon}
      </div>

      <div
        className="
          text-gray-400
          text-sm
          mb-2
        "
      >
        {title}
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