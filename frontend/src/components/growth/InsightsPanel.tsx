import {
  useEffect,
  useState,
} from "react";
import { socket }
  from "../../lib/socket";

import {
  Martini,
  Package,
  TrendingUp,
  Lightbulb,
  Flame,
  AlertTriangle,
  Armchair,
  Clock3,
  CheckCircle2,
  Wallet,
} from "lucide-react";  

import {
  fetchDashboard,
} from "../../api/dashboard";

import {
  fetchCommercialAnalytics,
} from "../../api/commercialAnalytics";

export default function InsightsPanel() {

  const [insights, setInsights] =
  useState<any[]>([]);

  async function load() {

  try {

    const [
      dashboard,
      analytics,
    ] = await Promise.all([
      fetchDashboard(),
      fetchCommercialAnalytics(),
    ]);

    const result: any[] = [];

    const leader =
      analytics.topCocktails?.[0];

    if (leader) {

      result.push({
  icon: Martini,
  text: `${leader.name} es el cocktail más vendido con ${leader.quantity} pedidos.`,
});

      if (
        leader.quantity >= 3
      ) {
        result.push({
  icon: Package,
  text: `Reforzar stock de ingredientes para ${leader.name}.`,
});
      }

    }

    result.push({
  icon: TrendingUp,
  text: `La ocupación actual es del ${dashboard.occupancyRate}% del local.`,
});

    if (
      dashboard.occupancyRate < 30
    ) {
      result.push({
  icon: Lightbulb,
  text:
    "La ocupación es baja. Considerar promociones o acciones comerciales para aumentar el flujo de clientes.",
});
    }

    if (
      dashboard.occupancyRate > 80
    ) {
      result.push({
  icon: Flame,
  text:
    "El local opera con alta ocupación. Revisar capacidad de barra y tiempos de atención.",
});
    }

    if (
      dashboard.alerts
        ?.longOccupiedTables > 0
    ) {

      result.push({
  icon: AlertTriangle,
  text: `Hay ${dashboard.alerts.longOccupiedTables} mesas ocupadas hace más de 90 minutos.`,
});

      result.push({
  icon: Armchair,
  text:
    "Revisar rotación de mesas para optimizar disponibilidad.",
});

    }

    if (
      dashboard.alerts
        ?.staleOrders > 0
    ) {

      result.push({
  icon: AlertTriangle,
  text: `Existen ${dashboard.alerts.staleOrders} pedidos demorados.`,
});

      result.push({
  icon: Clock3,
  text:
    "Priorizar preparación y entrega de pedidos pendientes.",
});

    } else {

      result.push({
  icon: CheckCircle2,
  text:
    "No existen pedidos demorados.",
});

    }

    result.push({
  icon: Wallet,
  text: `Facturación actual: $${Number(
    dashboard.revenue
  ).toLocaleString("es-AR")}.`,
});

    if (
      Number(
        dashboard.revenue
      ) > 50000
    ) {
      result.push({
  icon: TrendingUp,
  text:
    "La facturación supera el objetivo operativo base del local.",
});
    }

    if (
      dashboard.orders?.ready > 0
    ) {

      result.push({
  icon: Martini,
  text: `Hay ${dashboard.orders.ready} pedidos listos para entregar.`,
});

    }

    setInsights(result);

  } catch (error) {

    console.error(error);

  }
}

  useEffect(() => {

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

  return (
    <div>

      <h2
        className="
          text-xl
          font-bold
          text-white
          mb-5
        "
      >
        Insights Operativos
      </h2>

      <div className="space-y-4">

        {insights
  .slice(0, 5)
  .map((item: any, index) => {

    const Icon = item.icon;

    return (

      <div
        key={index}
        className="
          bg-[#222833]
          rounded-2xl
          p-4
          flex
          items-start
          gap-3
        "
      >

        <Icon
          size={20}
          className="
            text-[#C9A86A]
            mt-0.5
            shrink-0
          "
        />

        <div
          className="
            text-gray-300
          "
        >
          {item.text}
        </div>

      </div>

    );

})}

      </div>

    </div>
  );
}