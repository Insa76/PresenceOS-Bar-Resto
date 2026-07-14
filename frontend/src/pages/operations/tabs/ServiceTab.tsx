import {
  useEffect,
  useState,
} from "react";

import {
  Martini,
  CreditCard,
  CheckCircle2,
} from "lucide-react";

import { socket } from "../../../lib/socket";

import {
  fetchServiceBoard,
} from "../../../api/operations";

import {
  updateOrderStatus,
} from "../../../api/orders";

import {
  closeExperience,
} from "../../../api/experience";

export default function ServiceTab() {

  const [
    board,
    setBoard,
  ] = useState<any>(null);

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
    "experience:updated",
    load
  );

  socket.on(
    "experience:closed",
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
      "experience:updated",
      load
    );

    socket.off(
      "experience:closed",
      load
    );

  };

}, []);

  async function load() {

    const data =
      await fetchServiceBoard();

    setBoard(data);

  }

  async function deliverOrder(
    orderId: string
  ) {

    try {

      await updateOrderStatus(
        orderId,
        "DELIVERED"
      );

      await load();

    } catch (error) {

      console.error(error);

      alert(
        "No se pudo entregar el pedido."
      );

    }

  }

  async function payBill(
  sessionId: string
) {

  try {

    await closeExperience(
      sessionId
    );

    await load();

  } catch (error) {

    console.error(error);

    alert(
      "No se pudo cerrar la experiencia."
    );

  }

}

  if (!board) {

    return (

      <div className="text-white">

        Cargando...

      </div>

    );

  }

  return (

    <div
      className="
      grid
      grid-cols-1
      xl:grid-cols-2
      gap-6
      xl:gap-8
    "
    >

      {/* PEDIDOS LISTOS */}

      <div>

        <h2
  className="
    flex
    items-center
    gap-3
    text-white
    text-xl
    md:text-2xl
    font-bold
    mb-4
    md:mb-6
  "
>

  <Martini
    size={26}
    className="text-[#C9A86A]"
  />

  <span>
    Listos para entregar
  </span>

</h2>

        {board.readyOrders.length === 0 && (

          <div
            className="
              bg-[#181C22]
              rounded-3xl
              p-4
              md:p-6
              text-gray-400
            "
          >
            No hay pedidos listos.
          </div>

        )}

        {board.readyOrders.map(
          (order: any) => (

            <div
              key={order.id}
              className="
                bg-[#181C22]
                rounded-3xl
                p-6
                mb-5
                border
                border-[#2A2F38]
              "
            >

              <div
                className="
                  flex
                  justify-between
                  items-center
                  mb-4
                "
              >

                <div>

                  <div
                    className="
                      text-gray-400
                      text-sm
                    "
                  >
                    Mesa
                  </div>

                  <div
                    className="
                      text-xl
                      md:text-2xl
                      font-bold
                    "
                  >
                    {order.zone?.name ??
                      "Sin mesa"}
                  </div>

                </div>

                <div
                  className="
                    bg-green-500/20
                    text-green-400
                    px-4
                    py-2
                    rounded-full
                    font-semibold
                  "
                >
                  LISTO
                </div>

              </div>

              <div
                className="
                  space-y-2
                  mb-4
                  md:mb-6
                "
              >

                {order.items.map(
                  (item: any) => (

                    <div
                      key={item.id}
                      className="
                        flex
                        justify-between
                      "
                    >

                      <div
  className="
    flex
    items-center
    gap-2
  "
>

  <Martini
    size={16}
    className="text-[#C9A86A]"
  />

  <span>
    {item.name}
  </span>

</div>

                      <div>
                        x{item.quantity}
                      </div>

                    </div>

                  )
                )}

              </div>

              <button
                onClick={() =>
                  deliverOrder(
                    order.id
                  )
                }
                className="
                  w-full
                  py-3
                  md:py-4
                  rounded-xl
                  bg-green-500
                  text-black
                  font-bold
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

  <CheckCircle2 size={18} />

  <span>
    Entregar
  </span>

</div>
              </button>

            </div>

          )
        )}

      </div>

      {/* CUENTAS */}

      <div>

        <h2
  className="
    flex
    items-center
    gap-3
    text-white
    text-xl
    md:text-2xl
    font-bold
    mb-4
    md:mb-6
  "
>

  <CreditCard
    size={26}
    className="text-[#C9A86A]"
  />

  <span>
    Cuentas pendientes
  </span>

</h2>

        {board.pendingBills?.length === 0 && (

          <div
            className="
              bg-[#181C22]
              rounded-3xl
              p-4
              md:p-6
              text-gray-400
               "
            >
            No hay cuentas pendientes.
          </div>

        )}

        {board.pendingBills?.map(
          (bill: any) => (

            <div
              key={bill.id}
              className="
                bg-[#181C22]
                rounded-3xl
                p-4
                md:p-6
                mb-5
                border
                border-[#2A2F38]
              "
            >

              <div
                className="
                  text-xl
                  font-bold
                "
              >
                {bill.table?.name ??
                  "Mesa"}
              </div>

              <div
                className="
                  mt-3
                  text-[#C9A86A]
                  text-2xl
                  md:text-3xl
                  font-bold
                "
              >
                $
                {Number(
                  bill.total
                ).toLocaleString(
                  "es-AR"
                )}
              </div>

              <button
  onClick={() =>
    payBill(
      bill.id
    )
  }
  className="
    mt-4
    md:mt-6
    w-full
    py-3
    md:py-4
    rounded-xl
    bg-[#C9A86A]
    text-black
    font-bold
    hover:opacity-90
    transition
  "
>
  COBRAR
</button>

            </div>

          )
        )}

      </div>

    </div>

  );

}