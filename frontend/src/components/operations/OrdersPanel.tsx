import {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import {
  fetchOrders,
  updateOrderStatus,
} from "../../api/orders";

export default function OrdersPanel() {
  const [orders, setOrders] =
    useState<any[]>([]);

  async function loadOrders() {
    const response =
      await fetchOrders();

    setOrders(
      response.orders
    );
  }

  async function changeStatus(
    orderId: string,
    status: string
  ) {
    await updateOrderStatus(
      orderId,
      status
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

  return (
    <div>
      <h2
        className="
          text-xl
          font-bold
          text-white
          mb-4
        "
      >
        Pedidos
      </h2>

      <div className="space-y-4">

        {orders.map(
          (order) => (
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
                  flex
                  justify-between
                  items-center
                  mb-3
                "
              >
                <div>
  <div
    className="
      text-white
      font-bold
    "
  >
    {order.zone?.name ?? "Mesa"}
  </div>

  <div
    className="
      text-xs
      text-gray-500
    "
  >
    Pedido #{order.id.slice(0, 8)}
  </div>

  <div
    className="
      text-xs
      text-gray-500
    "
  >
    {new Date(
      order.createdAt
    ).toLocaleTimeString()}
  </div>
</div>

                <div
                  className={`
                    px-3
                    py-1
                    rounded-full
                    text-xs
                    font-semibold

                    ${
                      order.status ===
                      "NEW"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : ""
                    }

                    ${
                      order.status ===
                      "PREPARING"
                        ? "bg-orange-500/20 text-orange-400"
                        : ""
                    }

                    ${
                      order.status ===
                      "READY"
                        ? "bg-green-500/20 text-green-400"
                        : ""
                    }
                  `}
                >
                  {order.status}
                </div>
              </div>

              <div className="space-y-2 mb-4">

                {order.items?.map(
                  (
                    item: any
                  ) => (
                    <div
                      key={item.id}
                      className="
                        flex
                        justify-between
                        text-white
                      "
                    >
                      <span>
                        🍸 {item.name}
                      </span>

                      <span>
                        x
                        {
                          item.quantity
                        }
                      </span>
                    </div>
                  )
                )}

              </div>

              <div
                className="
                  flex
                  gap-2
                "
              >
                <button
                  onClick={() =>
                    changeStatus(
                      order.id,
                      "PREPARING"
                    )
                  }
                  className="
                    flex-1
                    py-2
                    rounded-lg
                    bg-orange-500
                    text-white
                    text-sm
                  "
                >
                  Preparar
                </button>

                <button
                  onClick={() =>
                    changeStatus(
                      order.id,
                      "READY"
                    )
                  }
                  className="
                    flex-1
                    py-2
                    rounded-lg
                    bg-green-600
                    text-white
                    text-sm
                  "
                >
                  Listo
                </button>
                <button
  onClick={() =>
    changeStatus(
      order.id,
      "DELIVERED"
    )
  }
  className="
    flex-1
    py-2
    rounded-lg
    bg-blue-600
    text-white
    text-sm
  "
>
  Entregado
</button>
              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
}