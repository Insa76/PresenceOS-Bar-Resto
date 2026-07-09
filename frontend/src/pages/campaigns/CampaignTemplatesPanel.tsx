import {
  useEffect,
  useState,
} from "react";

import {
  Library,
  Play,
  BadgePercent,
} from "lucide-react";

import { API_URL } from "../../config/api";

export default function CampaignTemplatesPanel() {

  const [templates, setTemplates] =
    useState<any[]>([]);

  async function load() {

    try {

      const response =
        await fetch(
          `${API_URL}/campaign-templates`
        );

      const data =
        await response.json();

      setTemplates(data);

    } catch (error) {

      console.error(error);

    }

  }

  async function activateTemplate(
    template: any
  ) {

    try {

      await fetch(
        `${API_URL}/promotions`,
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title:
              template.title,

            description:
              template.description,

            discountPercent:
              template.discountPercent,
          }),
        }
      );

      alert(
        "Campaña activada"
      );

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
    items-center
    gap-3
    mb-5
  "
>

  <Library
    size={24}
    className="text-[#C9A86A]"
  />

  <h2
    className="
      text-xl
      font-bold
      text-white
    "
  >
    Biblioteca de Campañas
  </h2>

</div>

      <div
        className="
          grid
          md:grid-cols-2
          gap-4
        "
      >

        {templates.map(
          (template) => (

            <div
              key={template.id}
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
                  text-white
                  font-bold
                  text-lg
                "
              >
                {template.title}
              </div>

              <div
                className="
                  text-gray-400
                  mt-2
                "
              >
                {template.description}
              </div>

              <div
  className="
    flex
    items-center
    gap-2
    text-[#C9A86A]
    mt-3
  "
>

  <BadgePercent
    size={18}
  />

  <span>

    {template.discountPercent}% OFF

  </span>

</div>

              <button
                onClick={() =>
                  activateTemplate(
                    template
                  )
                }
                className="
                  mt-4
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
    justify-center
    gap-2
  "
>

  <Play
    size={18}
  />

  <span>
    Activar
  </span>

</div>
              </button>

            </div>

          )
        )}

      </div>

    </div>
  );
}