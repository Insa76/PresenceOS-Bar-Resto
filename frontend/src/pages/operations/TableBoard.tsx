import {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import {
  fetchZones,
} from "../../api/zones";

export default function TableBoard() {

  const [zones, setZones] =
    useState<any[]>([]);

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
    <div className="p-8">

      <h1
        className="
          text-4xl
          font-bold
          mb-8
        "
      >
        Estado de Mesas
      </h1>

      <div
        className="
          grid
          grid-cols-2
          md:grid-cols-3
          xl:grid-cols-5
          gap-6
        "
      >
        {zones.map(
          (zone) => (
            <TableCard
              key={zone.id}
              zone={zone}
            />
          )
        )}
      </div>

    </div>
  );
}

function TableCard({
  zone,
}: any) {

  const status =
    getStatusConfig(
      zone.status
    );

  return (
    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
        border
      "
      style={{
        borderColor:
          status.color,
      }}
    >
      <div
        className="
          text-2xl
          font-bold
          text-white
          mb-4
        "
      >
        {zone.name}
      </div>

      <div
        className="
          text-sm
          font-semibold
          uppercase
          tracking-wider
        "
        style={{
          color:
            status.color,
        }}
      >
        {status.label}
      </div>
    </div>
  );
}

function getStatusConfig(
  status: string
) {

  switch (status) {

    case "FREE":
      return {
        label:
          "Libre",
        color:
          "#22C55E",
      };

    case "OCCUPIED":
      return {
        label:
          "Ocupada",
        color:
          "#F59E0B",
      };

    case "REQUESTED_BILL":
      return {
        label:
          "Pidió Cuenta",
        color:
          "#EF4444",
      };

    case "PAYMENT_PENDING":
      return {
        label:
          "Pago Pendiente",
        color:
          "#A855F7",
      };

    default:
      return {
        label:
          status,
        color:
          "#94A3B8",
      };
  }
}