import {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import {
  DollarSign,
  TrendingUp,
} from "lucide-react";

import {
  fetchCommercialAnalytics,
} from "../../api/commercialAnalytics";

export default function CommercialAnalyticsPanel() {

  const [analytics, setAnalytics] =
    useState<any>(null);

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

  async function load() {

    try {

      const data =
        await fetchCommercialAnalytics();

      setAnalytics(data);

    } catch (error) {

      console.error(error);

    }
  }

  if (!analytics) {
    return (
      <div className="text-gray-400">
        Cargando analytics...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div
  className="
    grid
    md:grid-cols-3
    gap-4
  "
>
  {analytics.topCocktails
    .slice(0, 3)
    .map(
      (
        cocktail: any,
        index: number
      ) => (
        <div
          key={cocktail.name}
          className="
            bg-[#222833]
            rounded-2xl
            p-5
            border
            border-[#2A2F38]
          "
        >
          <div
            className="
              text-[#C9A86A]
              text-sm
              mb-2
            "
          >
            #{index + 1}
          </div>

          <div
            className="
              text-white
              text-xl
              font-bold
            "
          >
            {cocktail.name}
          </div>

          <div
            className="
              text-gray-400
              mt-2
            "
          >
            {cocktail.quantity}
            {" "}
            pedidos
          </div>
        </div>
      )
    )}
</div>

<div
  className="
    grid
    md:grid-cols-3
    gap-4
    mt-6
  "
>
  {analytics.revenueByCocktail
    .slice(0, 3)
    .map(
      (
        cocktail: any,
        index: number
      ) => (
        <div
          key={cocktail.name}
          className="
            bg-[#222833]
            rounded-2xl
            p-5
            border
            border-[#2A2F38]
          "
        >
          <div
  className="
    flex
    items-center
    gap-2
    text-green-400
    text-sm
    mb-2
  "
>

  <DollarSign
    size={16}
  />

  <span>
    TOP {index + 1}
  </span>

</div>

          <div
            className="
              text-white
              text-xl
              font-bold
            "
          >
            {cocktail.name}
          </div>

          <div
            className="
              text-gray-400
              mt-2
            "
          >
            $
            {Number(
              cocktail.revenue
            ).toLocaleString(
              "es-AR"
            )}
          </div>
        </div>
      )
    )}
</div>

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
    text-white
    font-bold
    mb-3
  "
>

  <TrendingUp
    size={18}
    className="
      text-[#C9A86A]
    "
  />

  <span>
    Insight Comercial
  </span>

</div>

  <div
    className="
      text-gray-300
    "
  >
    {
      analytics.topCocktails?.[0]
        ? `${analytics.topCocktails[0].name} concentra la mayor demanda actual del local.`
        : "Sin datos."
    }
  </div>
</div>

      

    </div>
  );
}