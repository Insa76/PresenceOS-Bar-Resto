import {
  useState,
} from "react";

import {
  Bot,
  ArrowUpRight,
} from "lucide-react";

export default function PresenceCopilot() {

  const [messages, setMessages] =
    useState([
      {
        role: "assistant",
        content:
          "Hola. Soy Presence Copilot. ¿Qué necesitás saber sobre el local?",
      },
    ]);

  function addQuestion(
    question: string
  ) {

    let response =
      "No tengo una respuesta para esa consulta todavía.";

    if (
      question ===
      "¿Qué está pasando?"
    ) {

      response =
        "La operación se encuentra estable. No existen alertas críticas y la ocupación actual se mantiene dentro de parámetros normales.";

    }

    if (
      question ===
      "¿Qué debería hacer?"
    ) {

      response =
        "Se recomienda promocionar el cocktail líder y aumentar la ocupación mediante una acción comercial.";

    }

    if (
      question ===
      "¿Hay riesgos?"
    ) {

      response =
        "Actualmente no se detectan riesgos operativos significativos.";

    }

    if (
      question ===
      "¿Qué cocktail debería promocionar?"
    ) {

      response =
        "El cocktail líder es actualmente el más vendido. Se recomienda reforzar su promoción.";

    }

    setMessages(
      (prev) => [
        ...prev,
        {
          role: "user",
          content: question,
        },
        {
          role: "assistant",
          content: response,
        },
      ]
    );
  }

  return (
    <div
      className="
        min-h-screen
        bg-[#11151B]
        p-6
      "
    >
      {/* HEADER */}

      <div className="mb-8">

        <div
          className="
            text-[#C9A86A]
            uppercase
            tracking-[0.3em]
            text-sm
            mb-3
          "
        >
          PresenceOS
        </div>

        <h1
          className="
            text-5xl
            font-bold
            text-white
            mb-2
          "
        >
          <Bot
    size={64}
    className="text-[#C9A86A]"
  />
         Presence Copilot
        </h1>

        <p
          className="
            text-gray-400
          "
        >
          Asistente inteligente para la operación del local.
        </p>

      </div>

      {/* CHAT */}

      <div
        className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-6
        "
      >
        <div className="space-y-6">

          {messages.map(
            (
              message,
              index
            ) => (

              <div
                key={index}
                className={
                  message.role ===
                  "user"
                    ? "text-right"
                    : ""
                }
              >
                <div
                  className={`
                    inline-block
                    max-w-3xl
                    rounded-2xl
                    px-4
                    py-3

                    ${
                      message.role ===
                      "assistant"
                        ? "bg-[#222833] text-white"
                        : "bg-[#C9A86A] text-black"
                    }
                  `}
                >
                  {message.content}
                </div>
              </div>

            )
          )}

        </div>
      </div>

      {/* QUICK ACTIONS */}

      <div
        className="
          flex
          flex-wrap
          gap-3
        "
      >

        <button
          onClick={() =>
            addQuestion(
              "¿Qué está pasando?"
            )
          }
          className="
            bg-[#181C22]
            border
            border-[#2A2F38]
            text-white
            px-5
            py-3
            rounded-2xl
            hover:border-[#C9A86A]
          "
        >
          ¿Qué está pasando?
        </button>

        <button
          onClick={() =>
            addQuestion(
              "¿Qué debería hacer?"
            )
          }
          className="
            bg-[#181C22]
            border
            border-[#2A2F38]
            text-white
            px-5
            py-3
            rounded-2xl
            hover:border-[#C9A86A]
          "
        >
          ¿Qué debería hacer?
        </button>

        <button
          onClick={() =>
            addQuestion(
              "¿Hay riesgos?"
            )
          }
          className="
            bg-[#181C22]
            border
            border-[#2A2F38]
            text-white
            px-5
            py-3
            rounded-2xl
            hover:border-[#C9A86A]
          "
        >
          ¿Hay riesgos?
        </button>

        <button
          onClick={() =>
            addQuestion(
              "¿Qué cocktail debería promocionar?"
            )
          }
          className="
            bg-[#181C22]
            border
            border-[#2A2F38]
            text-white
            px-5
            py-3
            rounded-2xl
            hover:border-[#C9A86A]
          "
        >
          ¿Qué cocktail debería promocionar?
        </button>

      </div>
    </div>
  );
}