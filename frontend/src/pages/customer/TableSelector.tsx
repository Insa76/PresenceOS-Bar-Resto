import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  fetchTablesLive,
} from "../../api/operations";

import {
  contextService,
} from "../../services/contextService";

import { API_URL } from "../../config/api";

export default function TableSelector() {

  const navigate =
    useNavigate();

  const [
    zones,
    setZones,
  ] = useState<any[]>([]);

  useEffect(() => {

  load();

  const interval =
    setInterval(
      load,
      5000
    );

  return () =>
    clearInterval(interval);

}, []);

  async function load() {

    try {

      const data =
        await fetchTablesLive();

      setZones(data);

    } catch (error) {

      console.error(error);

    }

  }

  async function handleReleaseTables() {

  const ok = window.confirm(
    "¿Liberar todas las mesas?"
  );

  if (!ok) return;

  try {

    await fetch(
  `${API_URL}/zones/release-all`,
  {
    method: "POST",
  }
);

    // Limpiar contexto local
    contextService.clear();

    localStorage.removeItem(
      "currentOrderId"
    );

    // Recargar las mesas
    await load();

  } catch (error) {

    console.error(error);

  }

}

  return (

    <div
      className="
        min-h-screen
        bg-[#11151B]
        text-white
        p-4 md:p-10
      "
    >

      <div
        className="
          max-w-6xl
          mx-auto
        "
      >

        <div className="mb-12">

          <div
            className="
              text-[#C9A86A]
              uppercase
              tracking-[0.35em]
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
            "
          >
            Seleccioná tu mesa
          </h1>

          <p
            className="
              mt-4
              text-gray-400
              text-base md:text-lg
            "
          >
            Elegí una mesa para comenzar
            una experiencia.
          </p>

        </div>

        <button
  onClick={handleReleaseTables}
  className="
    w-full
    md:w-auto
    px-5
    py-3
    rounded-xl
    border
    border-[#2A2F38]
    text-gray-300
    hover:border-[#C9A86A]
    hover:text-white
    transition
    mb-6
  "
>
  🧹 Liberar Mesas
</button>

        <div
          className="
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-8
          "
        >

          {zones.map((zone) => (

            <TableCard

              key={zone.id}

              zone={zone}

              onClick={() =>
                navigate(
                  `/table/${zone.id}`
                )
              }

            />

          ))}

        </div>

      </div>

    </div>

  );

}

function TableCard({
  zone,
  onClick,
}: any) {

  const occupied =
    zone.status === "OCCUPIED";

  return (

    <button
      onClick={onClick}
      className="
        bg-[#181C22]
        border
        border-[#2A2F38]
        rounded-3xl
        p-5 md:p-8
        text-left
        hover:border-[#C9A86A]
        transition
        w-full
      "
    >

      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:justify-between
          sm:items-center
          gap-4
          mb-6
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
              text-2xl md:text-3xl
              font-bold
              text-white
            "
          >
            {zone.name}
          </div>

        </div>

        <div
          className={`
            px-4
            py-2
            rounded-full
            text-sm
            font-semibold
            ${
              occupied
                ? "bg-orange-500/20 text-orange-400"
                : "bg-green-500/20 text-green-400"
            }
          `}
        >
          {occupied
            ? "Ocupada"
            : "Libre"}
        </div>

      </div>

      <div
        className="
          mt-6
          space-y-2
          text-sm
        "
      >

        <InfoRow
          label="Estado"
          value={stageLabel(zone.stage)}
        />

        <InfoRow
          label="Invitados"
          value={zone.guests}
        />

        <InfoRow
          label="Pedidos"
          value={zone.orders}
        />

        <InfoRow
          label="Consumo"
          value={
            "$" +
            Number(zone.total).toLocaleString("es-AR")
          }
        />

        <InfoRow
          label="Tiempo"
          value={zone.duration}
        />

      </div>

      {/* Simula un botón pero no lo es */}
      <div
        className="
          mt-6
          w-full
          py-4
          rounded-xl
          bg-[#C9A86A]
          text-black
          font-bold
          text-center
        "
      >
        {occupied
          ? "Continuar"
          : "Ingresar"}
      </div>

    </button>

  );

}

function InfoRow({
  label,
  value,
}: any) {

  return (

    <div
      className="
        flex
        justify-between
        items-center
        gap-3
        text-gray-300
      "
    >

      <span>
        {label}
      </span>

      <span
        className="
          font-semibold
          text-white
        "
      >
        {value}
      </span>

    </div>

  );

}

function stageLabel(
  stage: string
) {

  switch (stage) {

    case "FREE":
      return "Libre";

    case "EXPLORING":
      return "Explorando";

    case "ORDERING":
      return "Pidiendo";

    case "PREPARING":
      return "Preparando";

    case "DINING":
      return "Consumiendo";

    case "REQUEST_BILL":
      return "Cuenta";

    default:
      return stage;

  }

}