import { useEffect, useState } from "react";
import {
  fetchActiveSessions,
} from "../../api/sessions";

export default function SessionBoard() {

  const [sessions, setSessions] =
    useState<any[]>([]);

  async function load() {

    try {

      const data =
      await fetchActiveSessions();

      setSessions(data);

    } catch (error) {

      console.error(error);

    }

  }

  useEffect(() => {

    load();

  }, []);

  return (
    <div>

      <h2
        className="
          text-xl
          font-bold
          text-white
          mb-5
        "
      >
        🔥 Sessions Activas
      </h2>

      {sessions.length === 0 && (

        <div className="text-gray-400">
          No existen sesiones activas.
        </div>

      )}

      <div className="space-y-4">

        {sessions.map(
          (session) => (

            <div
              key={session.id}
              className="
                bg-[#222833]
                rounded-2xl
                p-5
                border
                border-[#2A2F38]
              "
            >
              <div
                className="
                  flex
                  justify-between
                  items-center
                "
              >
                <div>

                  <div
                    className="
                      text-white
                      font-bold
                      text-lg
                    "
                  >
                    {
                      session.touchpointName
                    }
                  </div>

                  <div
                    className="
                      text-gray-400
                      text-sm
                    "
                  >
                    Session
                    {" "}
                    {session.id}
                  </div>

                </div>

                <div
                  className="
                    text-green-400
                    font-semibold
                  "
                >
                  🟢 Activa
                </div>
              </div>

              <div
                className="
                  grid
                  grid-cols-2
                  gap-4
                  mt-5
                "
              >
                <div>

                  <div
                    className="
                      text-gray-500
                      text-sm
                    "
                  >
                    Guests
                  </div>

                  <div
                    className="
                      text-white
                      text-xl
                      font-bold
                    "
                  >
                    {
                      session.guests
                    }
                  </div>

                </div>

                <div>

                  <div
                    className="
                      text-gray-500
                      text-sm
                    "
                  >
                    Pedidos
                  </div>

                  <div
                    className="
                      text-white
                      text-xl
                      font-bold
                    "
                  >
                    {
                      session.orders
                    }
                  </div>

                </div>

                <div>

                  <div
                    className="
                      text-gray-500
                      text-sm
                    "
                  >
                    Total
                  </div>

                  <div
                    className="
                      text-[#C9A86A]
                      text-xl
                      font-bold
                    "
                  >
                    $
                    {Number(
                      session.total
                    ).toLocaleString(
                      "es-AR"
                    )}
                  </div>

                </div>

                <div>

                  <div
                    className="
                      text-gray-500
                      text-sm
                    "
                  >
                    Duración
                  </div>

                  <div
                    className="
                      text-white
                      text-xl
                      font-bold
                    "
                  >
                    {
                      session.duration
                    }
                  </div>

                </div>

              </div>
            </div>

          )
        )}

      </div>

    </div>
  );
}