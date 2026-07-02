import {
  useEffect,
  useState,
} from "react";

import { socket }
  from "../../lib/socket";

import axios from "axios";

export default function TimelinePanel() {

  const [events, setEvents] =
    useState<any[]>([]);

  async function load() {

    try {

      const response =
        await axios.get(
          "http://localhost:3005/orders/timeline"
        );

      setEvents(
        response.data.timeline ?? []
      );

    } catch (error) {

      console.error(
        "Timeline error",
        error
      );

    }
  }

  useEffect(() => {
  load();

  socket.on(
    "order:status",
    load
  );

  return () => {
    socket.off(
      "order:status",
      load
    );
  };
}, []);

  console.log(
    "EVENTS",
    events
  );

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
        Actividad Reciente
      </h2>

      <div
        className="
          space-y-3
          max-h-[450px]
          overflow-y-auto
          pr-2
        "
      >

        {events.length === 0 && (

          <div
            className="
              text-gray-500
              text-sm
            "
          >
            Sin actividad reciente
          </div>

        )}

        {events.map(
          (event) => (

            <div
              key={event.id}
              className="
                bg-[#222833]
                rounded-xl
                p-4
                border
                border-[#2A2F38]
              "
            >

              <div
                className="
                  text-xs
                  text-gray-500
                  mb-2
                "
              >
                {new Date(
                  event.createdAt
                ).toLocaleTimeString(
                  "es-AR"
                )}
              </div>

              <div
                className="
                  text-white
                  font-semibold
                  mb-1
                "
              >
                {
                  event.order
                    ?.zone?.name ??
                  "Mesa"
                }
              </div>

              <div
                className="
                  text-gray-300
                  text-sm
                "
              >
                <span
                  className="
                    text-orange-400
                  "
                >
                  {
                    event.fromStatus
                  }
                </span>

                {" → "}

                <span
                  className="
                    text-green-400
                  "
                >
                  {
                    event.toStatus
                  }
                </span>
              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}