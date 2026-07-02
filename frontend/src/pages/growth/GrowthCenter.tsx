import { useEffect, useState } from "react";

import {
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  AlertTriangle,
  Brain,
  Target,
  MapPinned,
} from "lucide-react";

import { socket } from "../../lib/socket";

import {
  fetchBrief,
  fetchRecommendations,
} from "../../api/intelligence";

import { fetchDashboard } from "../../api/dashboard";

import CommercialAnalyticsPanel from "../../components/growth/CommercialAnalyticsPanel";

import InsightsPanel from "../../components/growth/InsightsPanel";

import { fetchOrderMetrics } from "../../api/orderMetrics";


export default function GrowthCenter() {
  const [brief, setBrief] = useState<any>(null);

  const [recommendations, setRecommendations] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  const [dashboard, setDashboard] = useState<any>(null);

  const [metrics, setMetrics] = useState<any>(null);

  async function loadData() {
    try {
      const [briefData, recommendationsData, dashboardData, metricsData] =
        await Promise.all([
          fetchBrief(),
          fetchRecommendations(),
          fetchDashboard(),
          fetchOrderMetrics(),
        ]);

      setBrief(briefData);

      setRecommendations(recommendationsData);

      setDashboard(dashboardData);

      setMetrics(metricsData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    socket.on("order:new", loadData);

    socket.on("order:status", loadData);

    socket.on("order:ready", loadData);

    socket.on("order:delivered", loadData);

    return () => {
      socket.off("order:new", loadData);

      socket.off("order:status", loadData);

      socket.off("order:ready", loadData);

      socket.off("order:delivered", loadData);
    };
  }, []);

  if (loading) {
    return (
      <div
        className="
          min-h-screen
          bg-[#11151B]
          flex
          items-center
          justify-center
          text-white
        "
      >
        Cargando Intelligence Center...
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
      {/* HEADER */}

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
          PresenceOS
        </div>

        <h1
          className="
            text-5xl
            font-bold
            text-white
            mb-2
          "
        >
          Growth Center
        </h1>

       <div
  className="
    bg-[#181C22]
    rounded-3xl
    p-8
    border
    border-[#2A2F38]
    mb-8
  "
>
  <div
    className="
      text-gray-400
      text-sm
      mb-2
    "
  >
    Estado General
  </div>

  <div
    className={`
      text-4xl
      font-bold

      ${
        brief?.riskLevel === "HIGH"
          ? "text-red-400"
          : brief?.riskLevel === "MEDIUM"
            ? "text-yellow-400"
            : "text-green-400"
      }
    `}
  >
    <div
  className="
    flex
    items-center
    gap-3
  "
>

  {

    brief?.riskLevel === "HIGH"

      ? <ShieldX size={34} />

      : brief?.riskLevel === "MEDIUM"

        ? <ShieldAlert size={34} />

        : <ShieldCheck size={34} />

  }

  <span>

    {

      brief?.riskLevel === "HIGH"

        ? "Riesgo Operativo"

        : brief?.riskLevel === "MEDIUM"

          ? "Requiere Atención"

          : "Operación Saludable"

    }

  </span>

</div>
  </div>
</div>

        <p
          className="
            text-gray-400
          "
        >
          Inteligencia comercial, insights y recomendaciones impulsadas por IA.
        </p>
      </div>

      <div
        className="
    grid
    md:grid-cols-4
    gap-6
    mb-8
  "
      >
        <InfoCard
          title="Facturación"
          value={`$${Number(metrics?.revenue ?? 0).toLocaleString("es-AR")}`}
        />

        <InfoCard title="Pedidos" value={metrics?.totalOrders ?? 0} />

        <InfoCard
          title="Ticket Promedio"
          value={`$${Number(metrics?.averageTicket ?? 0).toLocaleString(
            "es-AR",
          )}`}
        />

        <InfoCard
          title="Cocktail Líder"
          value={metrics?.topCocktail?.name ?? "-"}
        />
      </div>

      {/* RISK LEVEL */}

      <div
        className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
      >
        <h2
  className="
    flex
    items-center
    gap-3
    text-2xl
    font-bold
    text-white
    mb-4
  "
>

  <AlertTriangle
    size={26}
    className="text-[#C9A86A]"
  />

  Nivel de Riesgo

</h2>

        <div
          className={`
            text-3xl
            font-bold

            ${
              brief?.riskLevel === "HIGH"
                ? "text-red-400"
                : brief?.riskLevel === "MEDIUM"
                  ? "text-yellow-400"
                  : "text-green-400"
            }
          `}
        >
          {brief?.riskLevel ?? "LOW"}
        </div>
      </div>

      {/* BRIEF + RECOMMENDATIONS */}

      <div
        className="
          grid
          lg:grid-cols-2
          gap-6
          mb-8
        "
      >
        {/* EXECUTIVE BRIEF */}

        <div
          className="
            bg-[#181C22]
            rounded-3xl
            p-6
            border
            border-[#2A2F38]
          "
        >
          <h2
  className="
    flex
    items-center
    gap-3
    text-2xl
    font-bold
    text-white
    mb-5
  "
>

  <Brain
    size={26}
    className="text-[#C9A86A]"
  />

  Executive Brief

</h2>

          <div className="space-y-3">
            {brief?.summary?.map((item: string, index: number) => (
              <div
                key={index}
                className="
                    bg-[#222833]
                    rounded-xl
                    p-4
                    text-gray-300
                  "
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* RECOMMENDATIONS */}

        <div
          className="
            bg-[#181C22]
            rounded-3xl
            p-6
            border
            border-[#2A2F38]
          "
        >
          <h2
  className="
    flex
    items-center
    gap-3
    text-2xl
    font-bold
    text-white
    mb-5
  "
>

  <AlertTriangle
    size={26}
    className="text-[#C9A86A]"
  />

  Recomendaciones

</h2>

         <div className="space-y-3">
  {recommendations?.recommendations?.map((rec: any) => {

    console.log(
      "RECOMMENDATION",
      rec
    );

    return (

      <div
        key={rec.title}
        className={`
          border-l-4
          bg-[#222833]
          rounded-r-xl
          p-4
          ${
            rec.priority === "HIGH"
              ? "border-red-500"
              : rec.priority === "MEDIUM"
                ? "border-yellow-500"
                : "border-green-500"
          }
        `}
      >
        <div
          className={`
            text-sm
            font-semibold
            mb-3
            ${
              rec.priority === "HIGH"
                ? "text-red-400"
                : rec.priority === "MEDIUM"
                  ? "text-yellow-400"
                  : "text-green-400"
            }
          `}
        >
          {rec.priority}
        </div>

        <div className="mb-4">

          <div
            className="
              text-white
              text-lg
              font-bold
            "
          >
            {rec.title}
          </div>

          <div
            className="
              text-gray-400
              mt-2
            "
          >
            {rec.reason}
          </div>

          <div
            className="
              text-[#C9A86A]
              text-sm
              mt-3
            "
          >
            Impacto esperado: {rec.impact}
          </div>

          <div
            className="
              text-xs
              text-gray-500
              mt-2
            "
          >
            Confianza IA: {rec.confidence}%
          </div>

        </div>

        <div
  className="
    mt-4
    inline-flex
    items-center
    gap-2
    px-3
    py-2
    rounded-xl
    bg-[#181C22]
    border
    border-[#2A2F38]
    text-sm
    text-[#C9A86A]
  "
>

  <Target size={16} />

  <span>

    Disponible en Campaign Center

  </span>

</div>

      </div>

    );

  })}
</div>
          
        </div>

        

        <div
          className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
        >
          <h2
  className="
    flex
    items-center
    gap-3
    text-xl
    font-bold
    text-white
    mb-5
  "
>

  <MapPinned
    size={24}
    className="text-[#C9A86A]"
  />

  Situación Actual

</h2>

          <div
            className="
            grid
            md:grid-cols-4
            gap-4
          "
          >
            <InfoCard
              title="Mesas ocupadas"
              value={dashboard?.tables?.occupied}
            />

            <InfoCard
              title="Pedidos activos"
              value={dashboard?.orders?.active}
            />

            <InfoCard title="Pedidos listos" value={dashboard?.orders?.ready} />

            <InfoCard
              title="Facturación"
              value={`$${Number(dashboard?.revenue ?? 0).toLocaleString(
                "es-AR",
              )}`}
            />
          </div>
        </div>

        {/* ANALYTICS COMERCIAL */}

        <div
          className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
        >
          <CommercialAnalyticsPanel />
        </div>

        {/* INSIGHT COMERCIAL */}

        <div
          className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
        >
          <InsightsPanel />
        </div>

      </div>
    </div>
  );
}

function InfoCard({ title, value }: { title: string; value: any }) {
  return (
    <div
      className="
        bg-[#222833]
        rounded-2xl
        p-4
      "
    >
      <div
        className="
          text-gray-400
          text-sm
        "
      >
        {title}
      </div>

      <div
        className="
          text-white
          text-3xl
          font-bold
          mt-2
        "
      >
        {value}
      </div>
    </div>
  );
}
