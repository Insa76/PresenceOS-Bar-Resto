import { useEffect, useState } from "react";

import {
  Target,
  BadgePercent,
  ShoppingCart,
  DollarSign,
  Trophy,
} from "lucide-react";

export default function PromotionAnalyticsPanel() {
  const [analytics, setAnalytics] =
    useState<any>(null);

  async function load() {
    try {
      const response =
        await fetch(
          "http://localhost:3005/promotions/analytics"
        );

      const data =
        await response.json();

      setAnalytics(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (!analytics) {
    return (
      <div className="text-gray-400">
        Cargando analytics...
      </div>
    );
  }

  return (
    <div>
      <div
  className="
    flex
    items-center
    gap-3
    mb-5
  "
>

  <Target
    size={24}
    className="text-[#C9A86A]"
  />

  <h2
    className="
      text-xl
      font-bold
      text-white
    "
  >
    Promotion Analytics
  </h2>

</div>

      <div
        className="
          grid
          md:grid-cols-2
          gap-4
        "
      >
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
    gap-2
    text-gray-400
    text-sm
  "
>

  <BadgePercent
    size={16}
  />

  <span>
    Promociones activas
  </span>

</div>

          <div
            className="
              text-3xl
              font-bold
              text-white
              mt-2
            "
          >
            {analytics.activePromotions}
          </div>
        </div>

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
    gap-2
    text-gray-400
    text-sm
  "
>

  <ShoppingCart
    size={16}
  />

  <span>
    Pedidos generados
  </span>

</div>

          <div
            className="
              text-3xl
              font-bold
              text-white
              mt-2
            "
          >
            {analytics.ordersWithPromotion}
          </div>
        </div>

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
    gap-2
    text-gray-400
    text-sm
  "
>

  <DollarSign
    size={16}
  />

  <span>
    Facturación generada
  </span>

</div>

          <div
            className="
              text-3xl
              font-bold
              text-green-400
              mt-2
            "
          >
            $
            {Number(
              analytics.revenueWithPromotion
            ).toLocaleString(
              "es-AR"
            )}
          </div>
        </div>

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
    gap-2
    text-gray-400
    text-sm
  "
>

  <Trophy
    size={16}
  />

  <span>
    Promoción líder
  </span>

</div>

          <div
            className="
              text-3xl
              font-bold
              text-[#C9A86A]
              mt-2
            "
          >
            {analytics.topPromotion ??
              "-"}
          </div>
        </div>
      </div>
    </div>
  );
}