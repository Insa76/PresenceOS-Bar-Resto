import { useState, useEffect  } from "react";
import { useNavigate } from "react-router-dom";

import {
  createOrder,
} from "../../api/orders";

import {
 getCocktailImage,
} from "../../assets/policastro/cocktails";

import {
  cocktails,
  type MenuItem,
} from "../../data/policastroMenu";

import {
  getActiveCommercialActions,
} from "../../api/commercialActions";

import {
  contextService
} from "../../services/contextService";

import {
  getActivePromotions,
} from "../../api/promotions";


export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] =
    useState("cocktails");

  const navigate = useNavigate();

  const [activeActions, setActiveActions] =
  useState<any[]>([]);

  const [promotions, setPromotions] =
  useState<any[]>([]);

  const venueId =
  contextService.getVenueId();

  const zoneId =
  contextService.getZoneId()?? undefined;

  const sessionId =
  contextService.getSessionId() ?? undefined;

  const categories = [
    {
      id: "cocktails",
      label: "🍸 Coctelería",
    },
    {
      id: "promos",
      label: "🔥 Promos",
    },
    {
      id: "tapas",
      label: "🍽 Tapas",
    },
    {
      id: "wines",
      label: "🍷 Vinos",
    },
    {
      id: "drinks",
      label: "🥤 Bebidas",
    },
  ];

  useEffect(() => {

    if (!venueId) {

  console.error(
    "Venue no encontrada."
  );

  navigate("/tables");

  return;

}

  async function loadActions() {

    try {

      const actions =
        await getActiveCommercialActions();

      setActiveActions(actions);

      const promos =
  await getActivePromotions();

setPromotions(promos);

    } catch (error) {

      console.error(error);

    }

  }

  loadActions();

}, []);

  const items =
    cocktails.filter(
      (item) =>
        item.category ===
        selectedCategory
    );

async function addToOrder(
  item: MenuItem
) {
  try {

    const finalPrice =
      discount > 0
        ? Math.round(
            item.price *
            (1 - discount / 100)
          )
        : item.price;

    // 👇 Agregar esto
    if (!venueId) {
      alert(
        "No se pudo identificar el establecimiento."
      );
      return;
    }

    const order =
      await createOrder({
        venueId,

        zoneId,

        sessionId,

        promotionName:
          happyHour?.title,

        promotionDiscount:
          happyHour?.discountPercent,

        items: [
          {
            name: item.name,
            quantity: 1,
            unitPrice: finalPrice,
          },
        ],
      });

       if (sessionId) {
  localStorage.setItem(
    `order_${sessionId}`,
    order.id
  );
}

localStorage.setItem(
  "currentOrderId",
  order.id
);

navigate(
  `/order/${order.id}`
);

    if (sessionId) {

  localStorage.setItem(
    `order_${sessionId}`,
    order.id
  );

}

    navigate(
      `/order/${order.id}`
    );

  } catch (error) {
    console.error(error);

    console.error(
  "Error creando pedido"
);

navigate("/tables");
  }
}

const happyHour =
  promotions.find(
    (p) =>
      p.title === "Happy Hour"
  );

const discount =
  happyHour?.discountPercent ?? 0;

  return (
   
      <div className="max-w-7xl mx-auto mt-8">
        {/* HERO */}

        {activeActions.length > 0 && (

  <div
    className="
      mb-8
      rounded-3xl
      p-6
      bg-gradient-to-r
      from-[#C9A86A]
      to-[#D9B97A]
      text-black
    "
  >
    <div
      className="
        text-xl
        font-bold
        mb-3
      "
    >
      🔥 Promociones Activas
    </div>

    {activeActions.map(
      (action) => (
        <div
          key={action.id}
          className="mb-2"
        >
          <div className="font-bold text-lg">
  {action.customerTitle ?? action.title}
</div>

<div className="text-sm mt-1">
  {action.customerMessage ??
    action.message}
</div>
        </div>
      )
    )}
  </div>

)}

        <div className="mb-10">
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
              mb-4
            "
          >
            Carta Digital
          </h1>

          <p
            className="
              text-gray-400
              text-lg
            "
          >
            Explorá toda la propuesta gastronómica y encontrá tu próxima
            experiencia.
          </p>
        </div>

        {/* CATEGORÍAS */}

        <div
          className="
            flex
            gap-3
            overflow-x-auto
            pb-4
            mb-10
          "
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`
                  px-5
                  py-3
                  rounded-2xl
                  whitespace-nowrap
                  transition
                  border
                  ${
                    selectedCategory === category.id
                      ? `
                        bg-[#C9A86A]
                        text-black
                        border-[#C9A86A]
                      `
                      : `
                        bg-[#181C22]
                        text-white
                        border-[#2A2F38]
                      `
                  }
                `}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* PRODUCTOS */}

        <div
          className="
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
          "
        >
          {items.map((item: MenuItem) => (
            <div
              key={item.id}
              className="
                  bg-[#181C22]
                  border
                  border-[#2A2F38]
                  rounded-3xl
                  overflow-hidden
                "
            >
              <img
                src={getCocktailImage(item.name.toUpperCase())}
                alt={item.name}
                className="
                w-full
                h-64
                object-cover
                "
              />

              <div className="p-6">
                <div
                  className="
                      flex
                      justify-between
                      items-start
                      mb-3
                    "
                >
                  <h2
                    className="
                        text-2xl
                        font-bold
                        text-white
                      "
                  >
                    {item.name}
                  </h2>

                  <div className="text-right">

  {discount > 0 && (
    <div
      className="
        text-xs
        bg-green-500
        text-black
        px-2
        py-1
        rounded-full
        mb-1
      "
    >
      🔥 {discount}% OFF
    </div>
  )}

  {discount > 0 ? (
    <>
      <div
        className="
          text-sm
          text-gray-500
          line-through
        "
      >
        $
        {item.price.toLocaleString(
          "es-AR"
        )}
      </div>

      <div
        className="
          text-[#C9A86A]
          font-bold
          text-xl
        "
      >
        $
        {Math.round(
          item.price *
            (1 - discount / 100)
        ).toLocaleString("es-AR")}
      </div>
    </>
  ) : (
    <div
      className="
        text-[#C9A86A]
        font-bold
      "
    >
      $
      {item.price.toLocaleString(
        "es-AR"
      )}
    </div>
  )}

</div>
                </div>

                <p
                  className="
                      text-gray-400
                      mb-5
                    "
                >
                  {item.description}
                </p>

                <button
                  onClick={() => addToOrder(item)}
                  className="
                      w-full
                      py-3
                      rounded-xl
                      bg-[#C9A86A]
                      text-black
                      font-semibold
                      hover:opacity-90
                      transition
                    "
                >
                  Agregar al pedido
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    
  );
}