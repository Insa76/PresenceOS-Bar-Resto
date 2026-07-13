import { useNavigate, useParams } from "react-router-dom";

import { useEffect, useState } from "react";

import { openSession } from "../../api/sessions";

import { contextService } from "../../services/contextService";

import { fetchZone } from "../../api/zones";

import {
  GlassWater,
  BookOpen,
  Sparkles,
  Receipt,
  Flame,
  CheckCircle2,
} from "lucide-react";

import heroImage from "../../assets/policastro/demo/scene-1.jpeg";
import discoverCocktail from "../../assets/policastro/cards/discover-cocktail.jpeg";
import menuExperience from "../../assets/policastro/cards/menu-experience.jpeg";
import signatureCocktails from "../../assets/policastro/cards/signature-cocktails.jpeg";
import orderTracking from "../../assets/policastro/cards/order-tracking.jpeg";

export default function TableLanding() {
  const navigate = useNavigate();

  const [activeActions, setActiveActions] = useState<any[]>([]);

  const [zone, setZone] = useState<any>(null);

  const [
  hasSession,
  setHasSession,
] = useState(false);

  const params = useParams();

  const tableId = params.tableId ?? "4939f7bb-67e1-4460-8717-083098fcf4c5";

  useEffect(() => {
    async function initialize() {
      if (!tableId) return;

      try {
        const zone = await fetchZone(tableId);

        setZone(zone);

        console.log("ZONE", zone);

        contextService.setZoneId(zone.id);

        contextService.setVenueId(zone.venueId);

        setHasSession(
  !!contextService.getSessionId()
);

        // Crear la sesión solo si no existe
      } catch (error) {
        console.error(error);

        if (error instanceof Error) {
          console.error(error.message);
        }
      }
    }

    initialize();
  }, [tableId]);

  async function startExperience() {

  if (!zone) return;

  try {

    const session =
      await openSession(
        zone.id
      );

    contextService.setSessionId(
      session.id
    );

    setHasSession(true);

    navigate("/menu");

  } catch (error) {

    console.error(error);

  }

}

  const currentOrderId = localStorage.getItem("currentOrderId");


  const actions = [
    {
      title: "Descubrir tu Cocktail",
      description: "La IA encuentra el cocktail ideal para vos.",
      icon: GlassWater,
      image: discoverCocktail,
      route: `/cocktail`,
    },

    {
      title: "Explorar la Carta",
      description: "Conocé toda la propuesta de Policastro.",
      icon: BookOpen,
      image: menuExperience,
      route: `/menu`,
    },

    {
      title: "Selección de la Casa",
      description: "Cocktails y propuestas recomendadas por la casa.",
      icon: Sparkles,
      image: signatureCocktails,
      route: `/signature`,
    },
  ];

  if (currentOrderId) {
    actions.push({
      title: "Mi Pedido",
      description: "Consultá el estado en tiempo real.",
      icon: Receipt,
      image: orderTracking,
      route: `/order/${currentOrderId}`,
    });
  }

  return (
    <div className="min-h-screen bg-[#11151B] text-white">
      <div className="max-w-4xl
    mx-auto
    px-4
    md:px-6
    py-6
    md:py-10">
        <img
          src={heroImage}
          alt="Policastro"
          className="
          w-full
h-56
md:h-[320px]
object-cover
rounded-3xl
mb-8
shadow-2xl
        "
        />
        <div className="mb-10 text-center">
          <div className="text-[#C9A86A] uppercase tracking-[0.3em] text-sm mb-4">
            Policastro
          </div>

          {activeActions.length > 0 && (
            <div
              className="
              mb-6
              bg-gradient-to-r
              from-[#C9A86A]
              to-[#D7B77A]
              text-black
              rounded-3xl
              p-5
              text-left
            "
            >
              <div
  className="
    flex
    items-center
    gap-2
    font-bold
    text-lg
    mb-2
  "
>

  <Flame
    size={20}
  />

  <span>
    Promoción Activa
  </span>

</div>

              {activeActions.map((action) => (
                <div key={action.id} className="mb-3">
                  <div className="font-bold text-lg">
                    {action.customerTitle ?? action.title}
                  </div>

                  <div className="text-sm mt-1">
                    {action.customerMessage ?? action.message}
                  </div>
                </div>
              ))}
            </div>
          )}

          <h1 className="text-3xl md:text-5xl font-bold mb-3">
            {zone?.name ?? "Bienvenido"}
          </h1>

          <div
            className="
            inline-flex
flex-wrap
justify-center
items-center
gap-2
px-4
py-2
rounded-full
bg-[#1B2028]
border
border-[#2A2F38]
text-sm
text-[#C9A86A]
mt-2
          "
          >
            Experience Powered by PresenceOS
          </div>

          <p
            className="
            text-gray-400
            text-base
            md:text-xl
            max-w-2xl
            mx-auto
          "
          >
            Descubrí cocktails únicos, recomendaciones personalizadas y seguí tu
            pedido en tiempo real.
          </p>

          <div className="mt-8 mb-10">

 {!hasSession ? (

  <button
  onClick={startExperience}
  className="
    w-full
    py-4
    rounded-3xl
    bg-[#C9A86A]
    text-black
    font-bold
    text-lg
    hover:opacity-90
    transition
  "
>
  <div
    className="
      flex
      items-center
      justify-center
      gap-3
    "
  >
    <GlassWater size={22} />

    <span>
      Comenzar experiencia
    </span>
  </div>
</button>

) : (

  <div
    className="
      rounded-3xl
      border
      border-green-500/30
      bg-green-500/10
      p-6
      text-center
    "
  >

    <div
      className="
        flex
        items-center
        justify-center
        gap-3
        text-green-400
        text-xl
        font-bold
      "
    >
      <CheckCircle2 size={24}/>
      Experiencia iniciada
    </div>

    <p className="mt-3 text-gray-300">
      Ya podés explorar la carta, descubrir cocktails
      y seguir tu pedido en tiempo real.
    </p>

    <button
      onClick={() => navigate("/menu")}
      className="
        mt-6
        w-full
        py-4
        rounded-2xl
        bg-[#C9A86A]
        text-black
        font-bold
      "
    >
      Explorar la carta →
    </button>

  </div>

)}

</div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <button
  key={action.title}
  onClick={() => {

    if (!hasSession) return;

    navigate(action.route);

  }}
  className={`
    overflow-hidden
    bg-[#181C22]
    border
    border-[#2A2F38]
    rounded-3xl
    text-left
    transition-all
    duration-300

    ${
      hasSession
        ? "hover:border-[#C9A86A] hover:-translate-y-1"
        : "opacity-50 cursor-not-allowed"
    }
  `}
>
                <img
                  src={action.image}
                  alt={action.title}
                  className="
                  w-full
                  h-52
                  object-cover
                "
                />

                <div className="p-6">
                  <Icon
                    size={32}
                    strokeWidth={1.8}
                    className="
                    text-[#C9A86A]
                    mb-4
                  "
                  />

                  <h3
                    className="
                    text-white
                    font-bold
                    text-xl
                    mb-2
                    "
                  >
                    {action.title}
                  </h3>

                  <p
                    className="
                    text-gray-400
                  "
                  >
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
