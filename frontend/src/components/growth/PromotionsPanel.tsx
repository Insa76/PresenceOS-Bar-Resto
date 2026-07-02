import { useEffect, useState } from "react";

import {
  BadgePercent,
  Ban,
} from "lucide-react";

export default function PromotionsPanel() {
  const [promotions, setPromotions] =
    useState<any[]>([]);

  async function load() {
    try {
      const response =
        await fetch(
          "http://localhost:3005/promotions/active"
        );

      const data =
        await response.json();

      setPromotions(data);
    } catch (error) {
      console.error(error);
    }
  }

  async function deactivate(
    id: string
  ) {
    try {
      await fetch(
        `http://localhost:3005/promotions/${id}/deactivate`,
        {
          method: "POST",
        }
      );

      load();
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    load();
  }, []);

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

  <BadgePercent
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
    Promociones Activas
  </h2>

</div>

      {promotions.length === 0 && (
        <div className="text-gray-400">
          No hay promociones activas
        </div>
      )}

      <div className="space-y-4">
        {promotions.map(
          (promotion) => (
            <div
              key={promotion.id}
              className="
                bg-[#222833]
                rounded-2xl
                p-4
                flex
                justify-between
                items-center
              "
            >
              <div>
                <div className="text-white font-bold">
                  {promotion.title}
                </div>

                <div className="text-gray-400 text-sm">
                  {promotion.description}
                </div>

                <div className="text-[#C9A86A] text-sm mt-1">
                  {promotion.discountPercent}% OFF
                </div>
              </div>

              <button
  onClick={() =>
    deactivate(
      promotion.id
    )
  }
  className="
    flex
    items-center
    gap-2
    px-4
    py-2
    rounded-xl
    bg-red-500
    hover:bg-red-600
    transition
    text-white
  "
>

  <Ban size={16} />

  <span>
    Desactivar
  </span>

</button>
            </div>
          )
        )}
      </div>
    </div>
  );
}