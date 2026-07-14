import { useEffect, useState, useRef } from "react";
import { socket } from "../../../lib/socket";

import { fetchOrders, updateOrderStatus } from "../../../api/orders";

import {
  Volume2,
  AlertTriangle,
  Clock3,
  Martini,
} from "lucide-react";

export default function KitchenTab() {
  const [orders, setOrders] = useState<any[]>([]);

  const [audioEnabled, setAudioEnabled] = useState(false);

  const previousNewOrders = useRef(0);

  async function loadOrders() {
    const response = await fetchOrders();

    const currentNewOrders = response.orders.filter(
      (o: any) => o.status === "NEW",
    ).length;

    if (
      previousNewOrders.current > 0 &&
      audioEnabled &&
      currentNewOrders > previousNewOrders.current
    ) {
      try {
        new Audio("/sounds/new-order.mp3").play();
      } catch (error) {
        console.error(error);
      }
    }

    previousNewOrders.current = currentNewOrders;

    setOrders(response.orders);
  }

  async function moveOrder(id: string, status: string) {
    await updateOrderStatus(id, status);

    loadOrders();
  }

  useEffect(() => {
    loadOrders();

    socket.on("order:new", loadOrders);

    socket.on("order:status", loadOrders);

    return () => {
      socket.off("order:new", loadOrders);

      socket.off("order:status", loadOrders);
    };
  }, []);

  const criticalOrders = orders.filter((o) => minutesFrom(o.createdAt) > 15);

  const newOrders = orders.filter((o) => o.status === "NEW");

  const preparing = orders.filter((o) => o.status === "PREPARING");

  const ready = orders.filter((o) => o.status === "READY");

  return (
    <div
      className="
    py-4
    md:py-6
  "
    >
      {!audioEnabled && (
        <button
          onClick={() => setAudioEnabled(true)}
          className="
fixed
bottom-4
right-4
lg:top-6
lg:right-6
lg:bottom-auto
bg-[#C9A86A]
text-black
px-4
py-2
rounded-xl
font-semibold
z-50
"
        >
          <div className="flex items-center gap-2">

  <Volume2 size={18} />

  <span>
    Activar sonido
  </span>

</div>
        </button>
      )}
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
            text-3xl
            md:text-5xl
            font-bold
            text-white
            mb-2
          "
        >
          Operations · Kitchen
        </h1>

        <p
          className="
            text-sm
            md:text-base
            text-gray-400
          "
        >
          Gestión de pedidos de barra en tiempo real.
        </p>
      </div>

      <div
        className="
    grid
    grid-cols-2
    lg:grid-cols-4
    gap-4
    md:gap-6
    mb-8
  "
      >
        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-5
      border
      border-[#2A2F38]
    "
        >
          <div className="text-gray-400">Nuevos</div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {newOrders.length}
          </div>
        </div>

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-5
      border
      border-[#2A2F38]
    "
        >
          <div className="text-gray-400">Preparando</div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {preparing.length}
          </div>
        </div>

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-5
      border
      border-[#2A2F38]
    "
        >
          <div className="text-gray-400">Listos</div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {ready.length}
          </div>
        </div>

        <div
          className="
    bg-red-500/10
    rounded-3xl
    p-5
    border
    border-red-500/30
  "
        >
          <div
            className="
      text-red-400
    "
          >
            Críticos
          </div>

          <div
            className="
      text-4xl
      font-bold
      text-white
    "
          >
            {criticalOrders.length}
          </div>
        </div>
      </div>

      <div
        className="
          grid
          grid-cols-1
          xl:grid-cols-3
          gap-6
        "
      >
        <Column
          title="Nuevos"
          orders={newOrders}
          actionLabel="Preparar"
          actionStatus="PREPARING"
          onAction={moveOrder}
        />

        <Column
          title="Preparando"
          orders={preparing}
          actionLabel="Listo"
          actionStatus="READY"
          onAction={moveOrder}
        />

        <Column
          title="Listos"
          orders={ready}
          actionLabel="Entregado"
          actionStatus="DELIVERED"
          onAction={moveOrder}
        />
      </div>
    </div>
  );
}

function minutesFrom(date: string) {
  return Math.floor((Date.now() - new Date(date).getTime()) / 1000 / 60);
}

function Column({ title, orders, actionLabel, actionStatus, onAction }: any) {
  return (
    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-5
        border
        border-[#2A2F38]
      "
    >
      <h2
        className="
          text-2xl
          font-bold
          text-white
          mb-5
        "
      >
        {title} ({orders.length})
      </h2>

      <div className="space-y-4">
        {orders.map((order: any) => {
          const elapsed = minutesFrom(order.createdAt);

          return (
            <div
              key={order.id}
              className={`
      rounded-2xl
      p-4
      border

      ${
        elapsed > 15
          ? "bg-red-500/10 border-red-500"
          : elapsed > 10
            ? "bg-yellow-500/10 border-yellow-500"
            : "bg-[#222833] border-[#2A2F38]"
      }
    `}
            >
              {elapsed > 15 && (
                <div
                  className="
          bg-red-600
          text-white
          text-center
          font-bold
          py-2
          rounded-xl
          mb-4
          animate-pulse
        "
                >
                  <div
  className="
    flex
    items-center
    justify-center
    gap-2
  "
>

  <AlertTriangle size={18} />

  <span>
    PEDIDO CRÍTICO
  </span>

</div>
                </div>
              )}
              <div
                className="
      flex
      justify-between
      items-start
      mb-2
  "
              >
                <div>
                  <div
                    className="
                        text-white
                        font-bold
                        text-lg
                      "
                  >
                    {order.zone?.name ?? "Mesa"}
                  </div>

                  <div
                    className="
    text-xs
    text-[#C9A86A]
    mt-1
  "
                  >
                    Experience activa
                  </div>

                  <div
                    className="
                        text-xs
                        text-gray-500
                      "
                  >
                    {order.items.reduce(
                      (total: number, item: any) => total + item.quantity,
                      0,
                    )}
                  </div>

                  <div
                    className={`
    mt-1
    text-xs
    font-semibold

    ${
      elapsed > 15
        ? "text-red-400"
        : elapsed > 10
          ? "text-yellow-400"
          : "text-green-400"
    }
  `}
                  >
                    {elapsed > 15
                      ? " CRÍTICO"
                      : elapsed > 10
                        ? " ATENCIÓN"
                        : " NORMAL"}
                  </div>
                </div>

                <div
                  className="
                      text-right
                    "
                >
                  <div
                    className="
                        text-xs
                        text-gray-500
                      "
                  >
                    {new Date(order.createdAt).toLocaleTimeString()}
                  </div>

                  <div
  className={`
    flex
    items-center
    justify-end
    gap-1
    text-sm
    font-semibold

    ${
      elapsed > 15
        ? "text-red-400"
        : elapsed > 10
        ? "text-yellow-400"
        : "text-green-400"
    }
  `}
>

  <Clock3 size={15} />

  <span>
    {elapsed} min
  </span>

</div>
                </div>
              </div>

              <div
                className="
    text-sm
    text-[#C9A86A]
    font-semibold
    mb-3
  "
              >
                {order.items.reduce(
                  (total: number, item: any) => total + item.quantity,
                  0,
                )}{" "}
                bebidas
              </div>

              <div className="space-y-1 mt-3">
                {order.items?.map((item: any) => (
                  <div
                    key={item.id}
                    className="
      flex
      justify-between
      text-sm
      text-gray-300
  "
                  >
                    <div className="flex items-center gap-2">

  <Martini
    size={15}
    className="text-[#C9A86A]"
  />

  <span>

    {item.quantity}x {item.name}

  </span>

</div>

                    <span>
                      $
                      {(item.quantity * Number(item.unitPrice)).toLocaleString(
                        "es-AR",
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <div
                className="
                    border-t
                    border-[#2A2F38]
                    mt-4
                    pt-4
                    flex
                    justify-between
                    items-center
                  "
              >
                <div
                  className="
                      text-white
                      font-semibold
                    "
                >
                  ${Number(order.total).toLocaleString("es-AR")}
                </div>

                <button
                  onClick={() => onAction(order.id, actionStatus)}
                  className="
                      px-4
                      py-2
                      rounded-xl
                      bg-[#C9A86A]
                      text-black
                      font-semibold
                    "
                >
                  {actionLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
