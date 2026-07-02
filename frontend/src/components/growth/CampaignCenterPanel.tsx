import { useEffect, useState } from "react";

import {
  Megaphone,
  Plus,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function CampaignCenterPanel() {

  const [campaigns, setCampaigns] =
    useState<any[]>([]);

  const [showForm, setShowForm] =
    useState(false);

  const [title, setTitle] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [discountPercent, setDiscountPercent] =
    useState(20);

  async function load() {

    try {

      const response =
        await fetch(
          "http://localhost:3005/promotions"
        );

      const data =
  await response.json();

console.log("STATUS", response.status);
console.log("DATA", data);
console.log("ARRAY", Array.isArray(data));

setCampaigns(
  Array.isArray(data)
    ? data
    : []
);

    } catch (error) {

      console.error(error);

    }

  }

  async function createCampaign() {

    try {

      await fetch(
        "http://localhost:3005/promotions",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title,
            description,
            discountPercent,

            campaignType:
              "PROMOTION",
          }),
        }
      );

      setTitle("");
      setDescription("");
      setDiscountPercent(20);

      setShowForm(false);

      load();

    } catch (error) {

      console.error(error);

    }

  }

  useEffect(() => {

    load();

  }, []);

  return (
    <div>

      <div
        className="
          flex
          justify-between
          items-center
          mb-5
        "
      >
        <h2
  className="
    flex
    items-center
    gap-3
    text-xl
    font-bold
    text-white
  "
>

  <Megaphone
    size={22}
    className="text-[#C9A86A]"
  />

  Campaign Center

</h2>

        <button
          onClick={() =>
            setShowForm(
              !showForm
            )
          }
          className="
            px-4
            py-2
            rounded-xl
            bg-[#C9A86A]
            text-black
            font-semibold
          "
        >
         <div
  className="
    flex
    items-center
    gap-2
  "
>

  <Plus size={18} />

  <span>
    Nueva Campaña
  </span>

</div>
        </button>
      </div>

      {showForm && (

        <div
          className="
            bg-[#222833]
            rounded-2xl
            p-5
            mb-6
            space-y-4
          "
        >
          <input
            value={title}
            onChange={(e) =>
              setTitle(
                e.target.value
              )
            }
            placeholder="Nombre de campaña"
            className="
              w-full
              p-3
              rounded-xl
              bg-[#181C22]
              text-white
              border
              border-[#2A2F38]
            "
          />

          <input
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            placeholder="Descripción"
            className="
              w-full
              p-3
              rounded-xl
              bg-[#181C22]
              text-white
              border
              border-[#2A2F38]
            "
          />

          <input
            type="number"
            value={discountPercent}
            onChange={(e) =>
              setDiscountPercent(
                Number(
                  e.target.value
                )
              )
            }
            placeholder="Descuento %"
            className="
              w-full
              p-3
              rounded-xl
              bg-[#181C22]
              text-white
              border
              border-[#2A2F38]
            "
          />

          <button
            onClick={
              createCampaign
            }
            className="
              px-5
              py-3
              rounded-xl
              bg-green-500
              text-white
              font-semibold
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

  <CheckCircle2
    size={18}
  />

  <span>
    Crear Campaña
  </span>

</div>
          </button>
        </div>

      )}

      {campaigns.length === 0 && (

        <div className="text-gray-400">
          No existen campañas.
        </div>

      )}

      <div
  className="
    grid
    md:grid-cols-2
    gap-4
  "
>

        {campaigns.map(
          (campaign) => (

            <div
              key={campaign.id}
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
                  items-start
                  mb-3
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
                    {campaign.title}
                  </div>

                  <div
                    className="
                      text-gray-400
                      text-sm
                    "
                  >
                    {campaign.description}
                  </div>

                </div>

                <div
                  className={`
                    px-3
                    py-1
                    rounded-full
                    text-sm

                    ${
                      campaign.active
                        ? "bg-green-500/20 text-green-400"
                        : "bg-red-500/20 text-red-400"
                    }
                  `}
                >
                  <div
  className="
    flex
    items-center
    gap-2
  "
>

  {

    campaign.active

      ? (
        <CheckCircle2
          size={16}
        />
      )

      : (
        <XCircle
          size={16}
        />
      )

  }

  <span>

    {
      campaign.active
        ? "Activa"
        : "Finalizada"
    }

  </span>

</div>
                </div>
              </div>

              <div
                className="
                  grid
                  md:grid-cols-3
                  gap-4
                  mt-4
                "
              >
                <div>

                  <div
                    className="
                      text-gray-500
                      text-sm
                    "
                  >
                    Tipo
                  </div>

                  <div
                    className="
                      text-white
                    "
                  >
                    {
                      campaign.campaignType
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
                    Descuento
                  </div>

                  <div
                    className="
                      text-[#C9A86A]
                    "
                  >
                    {
                      campaign.discountPercent
                    }%
                  </div>

                </div>

                <div>

                  <div
                    className="
                      text-gray-500
                      text-sm
                    "
                  >
                    Inicio
                  </div>

                  <div
                    className="
                      text-white
                    "
                  >
                    {new Date(
                      campaign.createdAt
                    ).toLocaleDateString(
                      "es-AR"
                    )}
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