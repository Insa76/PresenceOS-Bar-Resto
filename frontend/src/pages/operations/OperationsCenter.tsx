import {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import {
  Link
} from "react-router-dom";

import {
  Armchair,
  ClipboardList,
  DollarSign,
  Martini,
  TriangleAlert,
  Trophy,
  Package,
  TrendingUp,
  CookingPot,
  Monitor,
} from "lucide-react";

import SessionBoard from "../../components/operations/SessionBoard";
import OrdersPanel from "../../components/operations/OrdersPanel";
import MetricsPanel from "../../components/operations/MetricsPanel";
import TimelinePanel from "../../components/operations/TimelinePanel";

import LiveTab from "./tabs/LiveTab";
import KitchenTab from "./tabs/KitchenTab";
import ServiceTab from "./tabs/ServiceTab";


import {
  fetchDashboard,
} from "../../api/dashboard";



export default function OperationsCenter() {
  const [dashboard, setDashboard] =
    useState<any>(null);

  const [tab, setTab] = useState<
  "live" |
  "kitchen" |
  "service"
>("live");  

  useEffect(() => {
    async function load() {
      try {
        const data =
          await fetchDashboard();

        setDashboard(data);
        console.log("DASHBOARD", data);
      } catch (error) {
        console.error(error);
      }
    }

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
  "order:ready",
  load
);

socket.on(
  "order:delivered",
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
    "order:ready",
    load
  );

  socket.off(
    "order:delivered",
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

  const occupiedTables =
  dashboard?.tables
    ?.occupied ?? 0;

const totalTables =
  dashboard?.tables
    ?.total ?? 0;

const activeOrders =
  dashboard?.orders
    ?.active ?? 0;

const revenue =
  Number(
    dashboard?.revenue ?? 0
  );

const readyOrders =
  dashboard?.orders
    ?.ready ?? 0;

const topCocktail =
  dashboard?.topCocktail;

  const occupancy =
    totalTables > 0
      ? (
          occupiedTables *
          100
        ) /
        totalTables
      : 0;

      console.log({
  occupiedTables,
  totalTables,
  activeOrders,
  revenue,
});

  return (
    <div
      className="
        min-h-screen
        bg-[#11151B]
        p-6
      "
    >
      {/* HEADER */}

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
          Policastro
        </div>

        <h1
          className="
            text-5xl
            font-bold
            text-white
            mb-2
          "
        >
          Centro de Operaciones
        </h1>

        <p
          className="
            text-gray-400
          "
        >
          Operación en tiempo real del local.
        </p>
      </div>

      <div
  className="
    grid
    grid-cols-2
    lg:flex
    gap-3
    mb-8
  "
>

  <button
    onClick={() => setTab("live")}
    className={`
      w-full
      lg:w-auto
      px-4
      py-3
      rounded-2xl
      text-sm
      md:text-base
      transition

      ${
        tab === "live"
          ? "bg-[#C9A86A] text-black"
          : "bg-[#181C22] text-white border border-[#2A2F38]"
      }
    `}
  >
    LIVE
  </button>

  <button
    onClick={() => setTab("kitchen")}
    className={`
      w-full
      lg:w-auto
      px-4
      py-3
      rounded-2xl
      text-sm
      md:text-base
      transition

      ${
        tab === "kitchen"
          ? "bg-[#C9A86A] text-black"
          : "bg-[#181C22] text-white border border-[#2A2F38]"
      }
    `}
  >
    KITCHEN
  </button>

  <button
    onClick={() => setTab("service")}
    className={`
      w-full
      lg:w-auto
      px-4
      py-3
      rounded-2xl
      text-sm
      md:text-base
      transition

      ${
        tab === "service"
          ? "bg-[#C9A86A] text-black"
          : "bg-[#181C22] text-white border border-[#2A2F38]"
      }
    `}
  >
    SERVICE
  </button>

  <Link
    to="/display"
    className="
      w-full
      lg:ml-auto
      lg:w-auto
      px-4
      py-3
      rounded-2xl
      bg-[#181C22]
      border
      border-[#2A2F38]
      text-white
      text-center
      hover:border-[#C9A86A]
      transition
    "
  >
    DISPLAY
  </Link>

</div>

      {/* KPIs */}

      <div
        className="
    grid
    md:grid-cols-3
    gap-6
    mb-8
  "
      >
        {/* MESAS */}

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-6
      border
      border-[#2A2F38]
    "
        >
          <Armchair
            size={32}
            className="
        text-[#C9A86A]
        mb-4
      "
          />

          <div
            className="
        text-gray-400
        text-sm
      "
          >
            Mesas ocupadas
          </div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {occupiedTables}
          </div>

          <div
            className="
        text-gray-500
        text-sm
        mt-1
      "
          >
            de {totalTables} mesas
          </div>
        </div>

        {/* PEDIDOS ACTIVOS */}

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-6
      border
      border-[#2A2F38]
    "
        >
          <ClipboardList
            size={32}
            className="
        text-[#C9A86A]
        mb-4
      "
          />

          <div
            className="
        text-gray-400
        text-sm
      "
          >
            Pedidos activos
          </div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {activeOrders}
          </div>
        </div>

        {/* FACTURACIÓN */}

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-6
      border
      border-[#2A2F38]
    "
        >
          <DollarSign
            size={32}
            className="
        text-[#C9A86A]
        mb-4
      "
          />

          <div
            className="
        text-gray-400
        text-sm
      "
          >
            Facturación
          </div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            ${revenue.toLocaleString("es-AR")}
          </div>
        </div>

        <div
          className="
    bg-green-500/10
    border
    border-green-500/30
    rounded-3xl
    p-6
  "
        >
          <div
            className="
      text-green-400
      text-sm
      mb-2
    "
          >
            <Martini
              size={32}
              className="
    text-green-400
    mb-4
  "
            />
            Listos para entregar
          </div>

          <div
            className="
      text-4xl
      font-bold
      text-white
    "
          >
            {readyOrders}
          </div>
        </div>

        {/* ALERTA PEDIDOS */}

        <div
          className="
      bg-red-500/10
      border
      border-red-500/30
      rounded-3xl
      p-6
    "
        >
          <div
            className="
        text-red-400
        text-sm
        mb-2
      "
          >
            <TriangleAlert
              size={32}
              className="
    text-red-400
    mb-4
  "
            />
            Pedidos demorados
          </div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {dashboard?.alerts?.staleOrders ?? 0}
          </div>
        </div>

        {/* ALERTA MESAS */}

        <div
          className="
      bg-orange-500/10
      border
      border-orange-500/30
      rounded-3xl
      p-6
    "
        >
          <div
            className="
        text-orange-400
        text-sm
        mb-2
      "
          >
            <TriangleAlert
              size={32}
              className="
    text-orange-400
    mb-4
  "
            />
            Mesas +90 min
          </div>

          <div
            className="
        text-4xl
        font-bold
        text-white
      "
          >
            {dashboard?.alerts?.longOccupiedTables ?? 0}
          </div>
        </div>
      </div>

      {/* OCUPACIÓN */}

      <div
        className="
    bg-[#181C22]
    rounded-3xl
    p-6
    border
    border-[#2A2F38]
    mb-8
  "
      >
        <div
          className="
      text-white
      font-semibold
      mb-4
    "
        >
          Ocupación del Local
        </div>

        <div
          className="
      w-full
      bg-[#222833]
      rounded-full
      h-4
      overflow-hidden
    "
        >
          <div
            className="
        bg-[#C9A86A]
        h-full
      "
            style={{
              width: `${
                totalTables > 0 ? (occupiedTables * 100) / totalTables : 0
              }%`,
            }}
          />
        </div>

        <div
          className="
      text-gray-400
      text-sm
      mt-3
    "
        >
          {occupiedTables} de {totalTables} mesas ocupadas
        </div>
      </div>

      {/* INTELIGENCIA COMERCIAL */}

      <div
        className="
    grid
    md:grid-cols-3
    gap-6
    mb-8
  "
      >
        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-6
      border
      border-[#2A2F38]
    "
        >
          <div
            className="
        text-gray-400
        text-sm
        mb-3
      "
          >
            <Trophy
              size={28}
              className="
    text-[#C9A86A]
    mb-3
  "
            />
            Cocktail Líder
          </div>

          <div
            className="
        text-3xl
        font-bold
        text-[#C9A86A]
      "
          >
            {topCocktail?.name ?? "-"}
          </div>

          <div
            className="
        text-gray-500
        mt-2
      "
          >
            {topCocktail?.quantity ?? 0} pedidos
          </div>
        </div>

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-6
      border
      border-[#2A2F38]
    "
        >
          <div
            className="
        text-gray-400
        text-sm
        mb-3
      "
          >
            <Package
              size={28}
              className="
    text-[#C9A86A]
    mb-3
  "
            />
            Pedidos Totales
          </div>

          <div
            className="
        text-3xl
        font-bold
        text-white
      "
          >
            {dashboard?.orders?.total ?? 0}
          </div>
        </div>

        <div
          className="
      bg-[#181C22]
      rounded-3xl
      p-6
      border
      border-[#2A2F38]
    "
        >
          <div
            className="
        text-gray-400
        text-sm
        mb-3
      "
          >
            <TrendingUp
              size={28}
              className="
    text-green-400
    mb-3
  "
            />
            Ocupación
          </div>

          <div
            className="
        text-3xl
        font-bold
        text-green-400
      "
          >
            {dashboard?.occupancyRate ?? 0}%
          </div>
        </div>
      </div>

      <div className="mb-8">

  {tab === "live" && (
    <LiveTab />
  )}

  {tab === "kitchen" && (
    <KitchenTab />
  )}

  {tab === "service" && (
    <ServiceTab />
  )}

</div>

      {/* TIMELINE */}

      <div
        className="
    grid
    lg:grid-cols-2
    gap-6
  "
      >
        <div
  className="
    bg-[#181C22]
    rounded-3xl
    p-6
    border
    border-[#2A2F38]
  "
>
  {/*<TimelinePanel />*/}
</div>

      </div>

    </div>
  );
}