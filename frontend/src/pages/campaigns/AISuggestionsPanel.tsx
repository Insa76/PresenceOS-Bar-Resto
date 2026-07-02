import { useEffect, useState } from "react";

import {
  Bot,
  ArrowUpRight,
} from "lucide-react";

import {
  fetchRecommendations,
} from "../../api/intelligence";

export default function AISuggestionsPanel() {

  const [suggestions, setSuggestions] =
    useState<any[]>([]);

  async function load() {

    try {

      const data =
        await fetchRecommendations();

      setSuggestions(
        data.recommendations ?? []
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

  <Bot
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
    IA Suggestions
  </h2>

</div>

      {suggestions.length === 0 && (

        <div className="text-gray-400">
          No hay recomendaciones activas.
        </div>

      )}

      <div
        className="
          grid
          md:grid-cols-2
          gap-4
        "
      >

        {suggestions.map(
          (suggestion) => (

            <div
              key={suggestion.title}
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
                  mb-4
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
                    {suggestion.title}
                  </div>

                  <div
                    className="
                      text-gray-400
                      mt-2
                    "
                  >
                    {suggestion.reason}
                  </div>

                </div>

                <div
                  className="
                    text-[#C9A86A]
                    font-semibold
                  "
                >
                  {suggestion.priority}
                </div>

              </div>

              <div
  className="
    flex
    items-center
    gap-2
    text-green-400
    text-sm
  "
>

  <ArrowUpRight
    size={16}
  />

  <span>

    Impacto esperado:
    {" "}
    {suggestion.impact}

  </span>

</div>

              <div
                className="
                  text-gray-500
                  text-xs
                  mt-2
                "
              >
                Confianza IA:
                {" "}
                {suggestion.confidence}%
              </div>

            </div>

          )
        )}

      </div>

    </div>
  );
}