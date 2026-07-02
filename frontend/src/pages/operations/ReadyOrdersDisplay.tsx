import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Volume2,
  Martini,
} from "lucide-react";

import { socket }
  from "../../lib/socket";

import {
  fetchOrders,
} from "../../api/orders";

export default function ReadyOrdersDisplay() {
  const [orders, setOrders] =
    useState<any[]>([]);

  const [audioEnabled, setAudioEnabled] =
  useState(false);

  const previousReady =
    useRef(0);

  async function loadOrders() {
    const response =
      await fetchOrders();

    const readyOrders =
      response.orders.filter(
        (o: any) =>
          o.status === "READY"
      );

    if (
  audioEnabled &&
  readyOrders.length >
  previousReady.current
) {
      try {
        new Audio(
          "/sounds/ready.mp3"
        ).play();
      } catch (error) {
        console.error(error);
      }
    }

    previousReady.current =
      readyOrders.length;

    setOrders(
      readyOrders
    );
  }

  useEffect(() => {
  loadOrders();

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
    <div
      className="
        min-h-screen
        bg-black
        text-white
        flex
        flex-col
        items-center
        p-12
      "
    >

      {!audioEnabled && (
  <button
  onClick={() =>
    setAudioEnabled(true)
  }
  className="
    fixed
    top-6
    right-6
    bg-[#C9A86A]
    text-black
    px-4
    py-2
    rounded-xl
    font-semibold
    z-50
    flex
    items-center
    gap-2
  "
>

  <Volume2 size={18} />

  <span>
    Activar sonido
  </span>

</button>
)}
      <div
        className="
          text-[#C9A86A]
          uppercase
          tracking-[0.3em]
          text-sm
          mb-4
        "
      >
        Policastro
      </div>

      <h1
        className="
          text-6xl
          font-bold
          mb-12
          text-[#C9A86A]
        "
      >
        Pedidos Listos
      </h1>

      {orders.length === 0 && (
        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            flex-1
          "
        >
          <Martini
  size={80}
  strokeWidth={1.6}
  className="
    mb-6
    text-[#C9A86A]
  "
/>

          <div
            className="
              text-4xl
              text-gray-500
            "
          >
            No hay pedidos listos
          </div>
        </div>
      )}

      {orders.length > 0 && (
        <div
          className="
            grid
            md:grid-cols-3
            gap-8
            w-full
            max-w-7xl
          "
        >
          {orders.map(
            (order) => (
              <div
                key={order.id}
                className="
                  bg-[#181C22]
                  border
                  border-[#C9A86A]
                  rounded-3xl
                  p-8
                  text-center
                  shadow-2xl
                "
              >
                <div
  className="
    flex
    justify-center
    mb-5
  "
>

  <Martini
    size={56}
    strokeWidth={1.8}
    className="
      text-[#C9A86A]
    "
  />

</div>

                <div
                  className="
                    text-5xl
                    font-bold
                    text-white
                    mb-4
                  "
                >
                  {order.zone?.name ??
                    "Mesa"}
                </div>

                <div
                  className="
                    text-green-400
                    font-bold
                    text-2xl
                    mb-6
                  "
                >
                  LISTO PARA RETIRAR
                </div>

                <div
                  className="
                    space-y-2
                  "
                >
                  {order.items?.map(
                    (
                      item: any
                    ) => (
                      <div
                        key={item.id}
                        className="
                          text-xl
                          text-gray-300
                        "
                      >
                        {item.quantity}x{" "}
                        {item.name}
                      </div>
                    )
                  )}
                </div>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}