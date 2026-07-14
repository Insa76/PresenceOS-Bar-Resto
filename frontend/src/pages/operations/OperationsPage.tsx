import { useState } from "react";

import LiveTab from "./tabs/LiveTab";
import KitchenTab from "./tabs/KitchenTab";
import ServiceTab from "./tabs/ServiceTab";

export default function OperationsPage() {
  const [tab, setTab] = useState<"live" | "kitchen" | "service">("live");

  return (
    <div className="py-6">
      <div
        className="
          mb-8
        "
      >
        <div
          className="
            text-[#C9A86A]
            uppercase
            tracking-[0.3em]
            text-sm
          "
        >
          PresenceOS
        </div>

        <h1
          className="
            text-3xl
            md:text-5xl
            font-bold
            mt-2
          "
        >
          Operations
        </h1>

        <p
          className="
            text-gray-400
            text-sm
            md:text-base
            mt-2
          "
        >
          Centro operativo del establecimiento.
        </p>
      </div>

      {/* TABS */}

      <div
        className="
    grid
    grid-cols-2
    md:grid-cols-4
    gap-3
    mb-8
  "
      >
        <TabButton active={tab === "live"} onClick={() => setTab("live")}>
          LIVE
        </TabButton>

        <TabButton active={tab === "kitchen"} onClick={() => setTab("kitchen")}>
          KITCHEN
        </TabButton>

        <TabButton active={tab === "service"} onClick={() => setTab("service")}>
          SERVICE
        </TabButton>
      </div>

      {/* CONTENIDO */}

      {tab === "live" && <LiveTab />}

      {tab === "kitchen" && <KitchenTab />}

      {tab === "service" && <ServiceTab />}
    </div>
  );
}

function TabButton({ active, onClick, children }: any) {
  return (
    <button
      onClick={onClick}
      className={`
   w-full
  lg:w-auto
  px-4
  lg:px-6
  py-3
  rounded-2xl
  text-sm
  md:text-base
  font-medium
  transition

  ${
    active
      ? "bg-[#C9A86A] text-black"
      : "bg-[#181C22] text-white hover:bg-[#232A34]"
  }
`}
    >
      {children}
    </button>
  );
}
