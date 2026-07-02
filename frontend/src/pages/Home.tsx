import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Experiencia Cliente",
      description:
        "Mozo digital para cada mesa. Carta inteligente, recomendaciones, pedidos y cuenta desde QR.",
      icon: "🍸",
      route: "/customer",
    },
    {
      title: "Centro Operativo",
      description:
        "Control de mesas, pedidos, barra, cocina y operación en tiempo real.",
      icon: "⚙️",
      route: "/operations",
    },
    {
      title: "Growth Center",
      description:
        "Ventas, promociones, oportunidades comerciales e impacto económico generado por PresenceOS.",
      icon: "📈",
      route: "/growth",
    },
  ];

  return (
    <div className="min-h-screen bg-[#11151B] text-white">
      <div className="max-w-7xl mx-auto px-8 py-12">

        {/* HERO */}

        <div className="mb-14">

          <div
            className="
              inline-flex
              items-center
              px-4
              py-2
              rounded-full
              bg-[#181C22]
              border
              border-[#2A2F38]
              text-sm
              text-[#C9A86A]
              mb-6
            "
          >
            PresenceOS
          </div>

          <h1
            className="
              text-6xl
              font-bold
              leading-tight
              mb-5
            "
          >
            El Sistema Operativo
            <br />
            para Bares y Coctelerías
          </h1>

          <p
            className="
              text-xl
              text-gray-400
              max-w-4xl
            "
          >
            PresenceOS ayuda a los clientes a consumir mejor,
            al personal a operar mejor y al dueño a generar
            más ingresos mediante recomendaciones,
            promociones inteligentes y automatización.
          </p>

        </div>

        {/* KPIs VISUALES */}

        <div className="grid md:grid-cols-4 gap-4 mb-12">

          <div className="bg-[#181C22] rounded-2xl p-5 border border-[#2A2F38]">
            <div className="text-gray-400 text-sm">
              Experiencias
            </div>

            <div className="text-3xl font-bold">
              3
            </div>
          </div>

          <div className="bg-[#181C22] rounded-2xl p-5 border border-[#2A2F38]">
            <div className="text-gray-400 text-sm">
              Mesas Digitales
            </div>

            <div className="text-3xl font-bold">
              Live
            </div>
          </div>

          <div className="bg-[#181C22] rounded-2xl p-5 border border-[#2A2F38]">
            <div className="text-gray-400 text-sm">
              Operación
            </div>

            <div className="text-3xl font-bold text-green-400">
              Online
            </div>
          </div>

          <div className="bg-[#181C22] rounded-2xl p-5 border border-[#2A2F38]">
            <div className="text-gray-400 text-sm">
              Revenue Engine
            </div>

            <div className="text-3xl font-bold text-[#C9A86A]">
              Activo
            </div>
          </div>

        </div>

        {/* EXPERIENCIAS */}

        <div className="grid lg:grid-cols-3 gap-6">

          {cards.map((card) => (
            <button
              key={card.route}
              onClick={() => navigate(card.route)}
              className="
                bg-[#181C22]
                border
                border-[#2A2F38]
                rounded-3xl
                p-8
                text-left
                hover:border-[#C9A86A]
                hover:bg-[#1D232C]
                hover:scale-[1.02]
                transition
              "
            >
              <div className="text-6xl mb-6">
                {card.icon}
              </div>

              <h2 className="text-3xl font-bold mb-4">
                {card.title}
              </h2>

              <p className="text-gray-400 leading-relaxed">
                {card.description}
              </p>

              <div
                className="
                  mt-8
                  text-[#C9A86A]
                  font-semibold
                "
              >
                Ingresar →
              </div>

            </button>
          ))}

        </div>

      </div>
    </div>
  );
}