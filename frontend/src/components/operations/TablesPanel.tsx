import {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import {
  Armchair,
  Circle,
} from "lucide-react";

import {
  fetchZones,
} from "../../api/zones";

type OrderItem = {
  name: string;
  quantity: number;
};

type Order = {
  status: string;
  items: OrderItem[];
};

type Zone = {
  id: string;
  name: string;
  status: string;
  orders: Order[];
};

export default function TablesPanel() {
  const [zones, setZones] =
    useState<Zone[]>([]);

  async function loadZones() {
    const response =
      await fetchZones();

    setZones(
      response.zones
    );
  }

  useEffect(() => {
  loadZones();

  socket.on(
    "order:new",
    loadZones
  );

  socket.on(
    "order:status",
    loadZones
  );

  socket.on(
    "order:delivered",
    loadZones
  );

  return () => {
    socket.off(
      "order:new",
      loadZones
    );

    socket.off(
      "order:status",
      loadZones
    );

    socket.off(
      "order:delivered",
      loadZones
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
          mb-6
        "
      >
        Estado de Mesas
      </h2>

      <div className="space-y-4">

        {zones.map(
          (zone) => {

            const occupied =
              zone.status ===
              "OCCUPIED";

            return (
              <div
                key={zone.id}
                className="
                  bg-[#222833]
                  rounded-2xl
                  p-5
                "
              >

                <div
                  className="
                    flex
                    justify-between
                    items-center
                    mb-3
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >
                    <Armchair
                      size={20}
                      className="
                        text-[#C9A86A]
                      "
                    />

                    <span
                      className="
                        text-white
                        font-semibold
                      "
                    >
                      {zone.name}
                    </span>

                  </div>

                  <Circle
                    size={12}
                    fill={
                      occupied
                        ? "#22c55e"
                        : "#6b7280"
                    }
                    className={
                      occupied
                        ? "text-green-500"
                        : "text-gray-500"
                    }
                  />

                </div>

                <div
                  className="
                    text-sm
                    text-gray-400
                  "
                >
                  {
                    occupied
                      ? "Mesa ocupada"
                      : "Mesa disponible"
                  }
                </div>

                {zone.orders?.[0] && (
  <div
    className="
      mt-4
      pt-4
      border-t
      border-[#2F3744]
    "
  >
    <div
      className="
        text-white
        font-medium
        mb-1
      "
    >
      {zone.orders[0]?.items?.map(
  (item) => (
    <div
      key={item.name}
      className="
        text-sm
        text-gray-300
      "
    >
      🍸 {item.quantity}x {item.name}
    </div>
  )
)}
    </div>

    <div
      className="
        text-sm
        text-gray-400
      "
    >
      {
        zone.orders[0]
          .items?.[0]?.quantity
      }{" "}
      unidad(es)
    </div>

    <div
      className={`
        mt-2
        text-sm
        font-semibold

        ${
          zone.orders[0]
            .status ===
          "READY"
            ? "text-green-400"
            : zone.orders[0]
                .status ===
              "PREPARING"
            ? "text-orange-400"
            : "text-yellow-400"
        }
      `}
    >
      {
        zone.orders[0]
          .status
      }
    </div>
  </div>
)}

              </div>
            );
          }
        )}

      </div>

    </div>
  );
}