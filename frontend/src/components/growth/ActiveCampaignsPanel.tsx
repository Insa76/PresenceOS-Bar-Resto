import {
  useEffect,
  useState,
} from "react";

import {
  getActiveCommercialActions,
} from "../../api/commercialActions";

export default function ActiveCampaignsPanel() {

  const [actions, setActions] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  async function load() {

    try {

      const data =
        await getActiveCommercialActions();

      setActions(data);

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    load();

  }, []);

  if (loading) {

    return (
      <div
        className="
          text-gray-400
        "
      >
        Cargando campañas...
      </div>
    );

  }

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
        🔥 Campañas Activas
      </h2>

      {
        actions.length === 0 && (
          <div
            className="
              bg-[#222833]
              rounded-2xl
              p-4
              text-gray-400
            "
          >
            No existen campañas activas.
          </div>
        )
      }

      <div
        className="
          space-y-4
        "
      >

        {actions.map(
          (action) => (

            <div
              key={action.id}
              className="
                bg-[#222833]
                rounded-2xl
                p-5
                border
                border-green-500/30
              "
            >

              <div
                className="
                  flex
                  items-center
                  justify-between
                  mb-3
                "
              >

                <div
                  className="
                    text-white
                    font-semibold
                    text-lg
                  "
                >
                  {action.title}
                </div>

                <div
                  className="
                    text-green-400
                    text-sm
                    font-semibold
                  "
                >
                  ACTIVA
                </div>

              </div>

              <div
                className="
                  text-gray-400
                "
              >
                {action.message}
              </div>

              <div
                className="
                  mt-3
                  text-xs
                  text-gray-500
                "
              >
                Creada:
                {" "}
                {
                  new Date(
                    action.createdAt
                  ).toLocaleString(
                    "es-AR"
                  )
                }
              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}