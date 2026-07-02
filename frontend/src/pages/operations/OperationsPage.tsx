import { useState } from "react";

import LiveTab
  from "./tabs/LiveTab";

import KitchenTab
  from "./tabs/KitchenTab";

import ServiceTab
  from "./tabs/ServiceTab";

export default function OperationsPage() {

  const [
    tab,
    setTab,
  ] = useState<
    "live" |
    "kitchen" |
    "service"
  >("live");

  return (

    <div
      className="
        min-h-screen
        bg-[#11151B]
        text-white
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto
          p-8
        "
      >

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
              text-5xl
              font-bold
              mt-2
            "
          >
            Operations
          </h1>

          <p
            className="
              text-gray-400
              mt-2
            "
          >
            Centro operativo del establecimiento.
          </p>

        </div>

        <div
          className="
            flex
            gap-3
            mb-10
          "
        >

          <TabButton
            active={
              tab==="live"
            }
            onClick={()=>
              setTab("live")
            }
          >
            LIVE
          </TabButton>

          <TabButton
            active={
              tab==="kitchen"
            }
            onClick={()=>
              setTab("kitchen")
            }
          >
            KITCHEN
          </TabButton>

          <TabButton
            active={
              tab==="service"
            }
            onClick={()=>
              setTab("service")
            }
          >
            SERVICE
          </TabButton>

        </div>

        {tab==="live" && (
          <LiveTab/>
        )}

        {tab==="kitchen" && (
          <KitchenTab/>
        )}

        {tab==="service" && (
          <ServiceTab/>
        )}

      </div>

    </div>

  );

}

function TabButton({
  active,
  onClick,
  children,
}:any){

  return(

    <button
      onClick={onClick}
      className={`
        px-6
        py-3
        rounded-2xl
        transition
        ${
          active
          ? "bg-[#C9A86A] text-black"
          : "bg-[#181C22] text-white"
        }
      `}
    >

      {children}

    </button>

  );

}