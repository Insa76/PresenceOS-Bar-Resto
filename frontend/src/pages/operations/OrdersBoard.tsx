import { useEffect, useState, useRef } from "react";
import { socket }
  from "../../lib/socket";

import {
  fetchOrders,
  updateOrderStatus,
} from "../../api/orders";

export default function OrdersBoard() {
  const [orders, setOrders] =
    useState<any[]>([]);

  const [previousCount, setPreviousCount] =
  useState(0); 
  
  const firstLoad =
  useRef(true);

  async function loadOrders() {
    const response =
      await fetchOrders();

    setOrders(
      response.orders
    );

    if (
  !firstLoad.current &&
  response.orders.length >
    previousCount
) {
  console.log(
    "🔔 Nuevo pedido"
  );
}

firstLoad.current = false;

setPreviousCount(
  response.orders.length
);
  }

  useEffect(() => {
  loadOrders();

  socket.on(
    "order:new",
    loadOrders
  );

  socket.on(
    "order:status",
    loadOrders
  );

  socket.on(
    "order:ready",
    loadOrders
  );

  socket.on(
    "order:delivered",
    loadOrders
  );

  return () => {
    socket.off(
      "order:new",
      loadOrders
    );

    socket.off(
      "order:status",
      loadOrders
    );

    socket.off(
      "order:ready",
      loadOrders
    );

    socket.off(
      "order:delivered",
      loadOrders
    );
  };
}, []);

  async function moveOrder(
    id: string,
    status: string
  ) {
    await updateOrderStatus(
      id,
      status
    );

    loadOrders();
  }

  const newOrders =
    orders.filter(
      (o) =>
        o.status === "NEW"
    );

  const preparing =
    orders.filter(
      (o) =>
        o.status ===
        "PREPARING"
    );

  const ready =
    orders.filter(
      (o) =>
        o.status === "READY"
    );

  return (
    <div className="p-8">

      <h1
        className="
          text-4xl
          font-bold
          mb-8
        "
      >
        Staff Board
      </h1>

      <div
        className="
          grid
          md:grid-cols-3
          gap-6
        "
      >
        <Column
          title={`Nuevos (${newOrders.length})`}
          color="#3B82F6"
          orders={newOrders}
          next="PREPARING"
          moveOrder={moveOrder}
        />

        <Column
          title={`Preparando (${preparing.length})`}
          color="#F59E0B"
          orders={preparing}
          next="READY"
          moveOrder={moveOrder}
        />

        <Column
          title={`Listos (${ready.length})`}
          color="#22C55E"
          orders={ready}
          next="DELIVERED"
          moveOrder={moveOrder}
        />
      </div>

    </div>
  );
}

function Column({
  title,
  orders,
  next,
  moveOrder,
  color,
}: any) {
  return (
    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-5
      "
    >
      <h2
        className="
        text-xl
        font-bold
        mb-4
        "
        style={{
          color,
        }}
      >
        {title}
      </h2>

      <div
        className="
          space-y-4
        "
      >
        {orders.map((order: any) => (
          <div
            key={order.id}
            className="
                bg-[#222833]
                rounded-xl
                p-4
              "
          >

            <div
  className="
    inline-flex
    px-3
    py-1
    rounded-full
    text-xs
    font-semibold
    bg-[#C9A86A]
    text-black
    mb-3
  "
>
  {order.status}
</div>
            <div
              className="
                  text-white
                  font-semibold
                "
            >
              Mesa: {order.zone?.name ?? "Mesa"}
            </div>

            <div
              className="
              text-xs
              text-gray-500
              mt-1
            "
            >
              {new Date(order.createdAt).toLocaleTimeString()}
            </div>

            <div className="mt-3 space-y-1">
              {order.items?.map((item: any) => (
                <div
                  key={item.id}
                  className="
                  text-sm
                  text-gray-300
                  "
                >
                  {item.quantity}x {item.name}
                </div>
              ))}
            </div>

            <div
              className="
                  mt-2
                  text-gray-300
                "
            >
              ${Number(order.total)}
            </div>

            <button
              onClick={() => moveOrder(order.id, next)}
              className="
                  mt-4
                  bg-[#C9A86A]
                  text-black
                  px-4
                  py-2
                  rounded-xl
                "
            >
              Avanzar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}