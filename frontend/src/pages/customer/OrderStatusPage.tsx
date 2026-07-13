import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getCocktailImage } from "../../assets/policastro/cocktails";
import { fetchOrder } from "../../api/orders";

import { requestBill, fetchExperience } from "../../api/experience";

import { contextService } from "../../services/contextService";

import {
  CircleCheck,
  ChefHat,
  BellRing,
  Clock3,
  CreditCard,
  CheckCircle2,
  Martini,
  Circle,
} from "lucide-react";

type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
};

type Order = {
  id: string;
  status: string;
  total: number;
  zoneId?: string;
  items: OrderItem[];
};

export default function OrderStatusPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [order, setOrder] = useState<Order | null>(null);

  const [loading, setLoading] = useState(true);

  const [experience, setExperience] = useState<any>(null);

  async function loadOrder() {
    if (!id) return;

    try {
      const data = await fetchOrder(id);

      setOrder(data);

      const sessionId = contextService.getSessionId();

      if (sessionId) {
        const exp = await fetchExperience(sessionId);

        setExperience(exp);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrder();

    const interval = setInterval(loadOrder, 5000);

    return () => clearInterval(interval);
  }, [id]);

  async function handleRequestBill() {
    const sessionId = contextService.getSessionId();

    if (!sessionId) {
      const zoneId = contextService.getZoneId();

      navigate(`/table/${zoneId}`);

      return;
    }

    try {
      await requestBill(sessionId);

      await loadOrder();
    } catch (error) {
      console.error(error);
    }
  }

  function getStatusInfo(status: string) {

  switch (status) {

    case "NEW":

      return {

        title: "Pedido recibido",

        description:
          "Tu pedido fue recibido correctamente y ya ingresó al sistema.",

        icon: Circle,

        color: "text-yellow-400",

      };

    case "PREPARING":

      return {

        title: "Preparando tu cocktail",

        description:
          "Nuestro bartender ya comenzó a preparar tu cocktail.",

        icon: ChefHat,

        color: "text-orange-400",

      };

    case "READY":

      return {

        title: "Listo para retirar",

        description:
          "Tu cocktail está listo para disfrutar.",

        icon: Martini,

        color: "text-green-400",

      };

    case "DELIVERED":

      return {

        title: "Pedido entregado",

        description:
          "Esperamos que disfrutes la experiencia Policastro.",

        icon: CheckCircle2,

        color: "text-green-400",

      };

    default:

      return {

        title: status,

        description: "",

        icon: Circle,

        color: "text-gray-400",

      };

  }

}

  if (loading) {
    return <div className="text-white p-8">Cargando pedido...</div>;
  }

  if (!order) {
    return <div className="text-white p-8">Pedido no encontrado</div>;
  }

  const statusInfo = getStatusInfo(order.status);

  const StatusIcon =
  statusInfo.icon;

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-0">
      <div
        className="
            bg-[#181C22]
            border
            border-[#2A2F38]
            rounded-3xl
            p-5 md:p-8
            text-white
          "
      >
        {/* HEADER */}

        <div className="mb-8">
          <div className="mb-8">
            <img
              src={getCocktailImage(order.items?.[0]?.name)}
              alt={order.items?.[0]?.name}
              className="
                w-full
                h-56 md:h-[320px]
                object-cover
                rounded-3xl
                mb-8
                "
            />

            <div className="text-center">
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
                  text-3xl md:text-5xl
                  font-bold
                  mb-3
                  "
              >
                {order.items?.[0]?.name}
              </h1>

              <p
                className="
                  text-gray-400
                  text-lg
                  "
              >
                Seguimiento en tiempo real
              </p>
            </div>
          </div>
        </div>

        {/* SINCRONIZACIÓN AUTOMÁTICA */}

<div
  className="
    flex
    items-center
    justify-center
    gap-3
    bg-[#1D232D]
    border
    border-[#2A2F38]
    rounded-2xl
    p-4
    mb-6
  "
>

  <Clock3
    size={18}
    className="
      text-[#C9A86A]
      animate-pulse
    "
  />

  <span
    className="
      text-sm
      text-gray-300
    "
  >
    El estado del pedido se actualiza automáticamente.
  </span>

</div>

        {/* ESTADO VISUAL */}

        <div
          className="
              bg-[#222833]
              rounded-2xl
              p-6
              mb-8
            "
        >
          <StatusIcon
  size={56}
  className={`
    mb-4
    ${statusInfo.color}
  `}
/>
          <h2
            className="
                text-2xl
                font-bold
                mb-2
              "
          >
            {statusInfo.title}
          </h2>

          <p className="text-gray-400">{statusInfo.description}</p>
        </div>

        <div
          className="
          bg-[#1D232D]
          rounded-2xl
          p-5
          mb-8
          text-center
        "
        >
          <div
            className="
            text-gray-400
            text-sm
            mb-2
          "
          >
            Tiempo estimado
          </div>

          <div
            className="
            text-3xl
            font-bold
            text-[#C9A86A]
          "
          >
            {order.status === "NEW"
              ? "10 min"
              : order.status === "PREPARING"
                ? "5 min"
                : order.status === "READY"
                  ? "Listo"
                  : "--"}
          </div>
        </div>

        {/* TIMELINE */}

        <div
          className="
          grid
          grid grid-cols-1 sm:grid-cols-3 gap-4
          gap-4
          mb-10
        "
        >
          <div
            className="
            bg-[#222833]
            rounded-2xl
            p-4
            text-center
          "
          >
            <CircleCheck
              size={28}
              className="
              mx-auto
              mb-3
              text-yellow-400
            "
            />

            <div
              className="
        text-sm
        font-semibold
      "
            >
              Recibido
            </div>
          </div>

          <div
            className="
            bg-[#222833]
            rounded-2xl
            p-4
            text-center
          "
          >
            <ChefHat
              size={28}
              className={`
              mx-auto
              mb-3
        ${
          order.status === "PREPARING" ||
          order.status === "READY" ||
          order.status === "DELIVERED"
            ? "text-orange-400"
            : "text-gray-600"
        }
      `}
            />

            <div
              className="
        text-sm
        font-semibold
      "
            >
              Preparando
            </div>
          </div>

          <div
            className="
            bg-[#222833]
            rounded-2xl
            p-4
            text-center
          "
          >
            <BellRing
              size={28}
              className={`
        mx-auto
        mb-3
        ${
          order.status === "READY" || order.status === "DELIVERED"
            ? "text-green-400"
            : "text-gray-600"
        }
      `}
            />

            <div
              className="
              text-sm
              font-semibold
            "
            >
              Listo
            </div>
          </div>
        </div>

        {order.status === "READY" && (
          <div
            className="
            bg-green-500/10
            border
            border-green-500/30
            rounded-2xl
            p-5
            mb-8
            "
          >
            <h3
              className="
              text-green-400
              font-bold
              text-xl
              mb-2
            "
            >
              <div className="flex items-center gap-3 mb-3">
                <Martini size={24} className="text-green-400" />

                <h3 className="...">Tu cocktail está listo</h3>
              </div>
            </h3>

            <p
              className="
              text-gray-300
            "
            >
              Podés retirarlo en barra.
            </p>
          </div>
        )}

        {order.status === "DELIVERED" &&
          experience?.stage !== "REQUEST_BILL" && (
            <div
              className="
              bg-[#1D232D]
              border
              border-[#2A2F38]
              rounded-3xl
              p-6
              mb-8
            "
            >
              <h3
                className="
                text-2xl
                font-bold
                mb-3
              "
              >
                ¿Terminaste tu experiencia?
              </h3>

              <p
                className="
                text-gray-400
                mb-6
              "
              >
                Cuando desees finalizar tu visita, podés solicitar la cuenta y
                un miembro del staff se acercará a tu mesa.
              </p>

              <button
                onClick={handleRequestBill}
                className="
                w-full
                py-4
                rounded-2xl
                bg-[#C9A86A]
                text-black
                font-bold
                hover:opacity-90
                transition
              "
              >
                <CreditCard size={18} />
                Solicitar cuenta
              </button>
            </div>
          )}

        {order.status === "DELIVERED" &&
          experience?.stage === "REQUEST_BILL" && (
            <div
              className="
              bg-green-500/10
              border
              border-green-500/30
              rounded-3xl
              p-6
              mb-8
              text-center
            "
            >
              <div
                className="
                text-green-400
                text-2xl
                font-bold
                mb-3
                "
              >
                <div className="flex items-center justify-center gap-3">
                  <CheckCircle2 size={28} className="text-green-400" />

                  <span>Cuenta solicitada</span>
                </div>
              </div>

              <p
                className="
                text-gray-300
              "
              >
                Nuestro personal fue notificado. En unos instantes se acercará a
                tu mesa.
              </p>
            </div>
          )}

        {/* DATOS */}

        <div className="space-y-4 mb-8">
          <div>
            <span className="text-gray-400">Estado actual</span>

            <div
              className="
              font-semibold
              text-[#C9A86A]
            "
            >
              {statusInfo.title}
            </div>
          </div>

          <div>
            <span className="text-gray-400">Total</span>

            <div className="font-semibold">
              ${order.total.toLocaleString("es-AR")}
            </div>
          </div>
        </div>

        <div>
          <h2
            className="
                text-xl
                font-semibold
                mb-4
              "
          >
            Productos
          </h2>

          <div className="space-y-3">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="
                      flex
                      justify-between
                      border-b
                      border-[#2A2F38]
                      pb-3
                    "
              >
                <span>
                  {item.quantity}x {item.name}
                </span>

                <span>
                  ${(item.quantity * item.unitPrice).toLocaleString("es-AR")}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate(`/table/${contextService.getZoneId()}`)}
          className="
          mt-8
          w-full
          py-4
          rounded-2xl
          bg-[#C9A86A]
          text-black
          font-semibold
          hover:opacity-90
          transition
        "
        >
          Seguir explorando Policastro
        </button>
      </div>
    </div>
  );
}
