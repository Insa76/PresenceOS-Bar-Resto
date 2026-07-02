import {
  useEffect,
  useState,
} from "react";

import { socket } from "../../lib/socket";

import {
  useParams,
} from "react-router-dom";

import {
  fetchExperience,
} from "../../api/experience";

import {
  DoorOpen,
  ShoppingCart,
  Martini,
  CheckCircle2,
  Receipt,
  Circle,
  Plus,
  CreditCard,
  Flag,
} from "lucide-react";

export default function ExperienceDetail() {

  const { id } =
    useParams();

  const [
    experience,
    setExperience,
  ] = useState<any>(null);

  async function load() {

    if (!id) return;

    const data =
      await fetchExperience(id);

    setExperience(data);

  }

  useEffect(() => {

  load();

  socket.on(
    "order:new",
    load
  );

  socket.on(
    "order:status",
    load
  );

  socket.on(
    "experience:updated",
    load
  );

  socket.on(
    "experience:closed",
    load
  );

  return () => {

    socket.off(
      "order:new",
      load
    );

    socket.off(
      "order:status",
      load
    );

    socket.off(
      "experience:updated",
      load
    );

    socket.off(
      "experience:closed",
      load
    );

  };

}, [id]);

  if (!experience) {

    return (
      <div className="p-8 text-white">
        Cargando...
      </div>
    );

  }

  return (

    <div
      className="
        min-h-screen
        bg-[#11151B]
        p-8
      "
    >

      <ExperienceHeader
        experience={experience}
      />

      <ExperienceJourney
  experience={experience}
/>

      <>
  {/* Fila 1 */}
  <div className="grid xl:grid-cols-2 gap-6 mt-8">

    <AIConciergePanel
      experience={experience}
    />

    <NextActionPanel
      experience={experience}
    />

  </div>

  {/* Fila 2 */}
  <div className="mt-6">

    <TimelinePanel
      experience={experience}
    />

  </div>

  {/* Fila 3 */}
  <div className="grid xl:grid-cols-3 gap-6 mt-6">

    <OrdersPanel
      experience={experience}
    />

    <SummaryPanel
      experience={experience}
    />

    <ActivityPanel
      experience={experience}
    />

  </div>

  {/* Fila 4 */}
  <div className="grid xl:grid-cols-2 gap-6 mt-6">

    <GuestsPanel
      experience={experience}
    />

    <ActionsPanel
      experience={experience}
    />

  </div>

</>

    </div>

  );

}

function ExperienceHeader({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-8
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
              text-[#C9A86A]
              uppercase
              tracking-[0.3em]
              text-sm
            "
          >
            Experience
          </div>

          <h1
            className="
              text-5xl
              font-bold
              text-white
            "
          >
            {experience.table.name}
          </h1>

          <div
  className="
    flex
    gap-8
    mt-6
  "
>

  <HeaderMetric
    title="Invitados"
    value={experience.guests}
  />

  <HeaderMetric
    title="Pedidos"
    value={
      experience.orders.length
    }
  />

  <HeaderMetric
    title="Consumo"
    value={
      "$"+
      Number(
        experience.total
      ).toLocaleString("es-AR")
    }
  />

  <HeaderMetric
    title="Score"
    value={experience.score}
/>

</div>



        </div>

        <div
  className="
    flex
    flex-col
    items-end
    gap-4
  "
>

  <ExperienceStatus
    experience={experience}
  />

  {experience.nextAction && (

    <div
      className="
        px-4
        py-3
        rounded-2xl
        bg-[#C9A86A]/10
        border
        border-[#C9A86A]/30
        max-w-xs
      "
    >

      <div
        className="
          text-xs
          uppercase
          tracking-wider
          text-[#C9A86A]
        "
      >
        Siguiente acción
      </div>

      <div
        className="
          text-white
          font-bold
          mt-1
        "
      >
        {experience.nextAction.title}
      </div>

    </div>

  )}

</div>

      </div>

    </div>

  );

}

function ExperienceJourney({
  experience,
}: any) {

  const stepMap: Record<string, number> = {

  EXPLORING: 1,

  ORDERING: 2,

  PREPARING: 2,

  DINING: 3,

  REQUEST_BILL: 4,

  PAYMENT_PENDING: 4,

  CLOSED: 4,

};

const currentStep =
  stepMap[experience.stage] ?? 0;

  const steps = [

    {
      label: "Llegada",
      active: true,
    },

    {
      label: "Carta",
      active: true,
    },

    {
      label: "Pedido",
      active: [
        "ORDERING",
        "PREPARING",
        "DINING",
        "REQUEST_BILL",
        "PAYMENT_PENDING",
        "CLOSED",
      ].includes(experience.stage),
    },

    {
      label: "Consumo",
      active: [
        "DINING",
        "REQUEST_BILL",
        "PAYMENT_PENDING",
        "CLOSED",
      ].includes(experience.stage),
    },

    {
      label: "Cuenta",
      active: [
        "REQUEST_BILL",
        "PAYMENT_PENDING",
        "CLOSED",
      ].includes(experience.stage),
    },

  ];

  return (

    <div
      className="
        mt-6
        bg-[#181C22]
        border
        border-[#2A2F38]
        rounded-3xl
        p-8
      "
    >

      <div
        className="
          text-[#C9A86A]
          uppercase
          tracking-[0.3em]
          text-xs
          mb-8
        "
      >
        Journey
      </div>

      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        {steps.map((step, index) => (

          <div
            key={step.label}
            className="
              flex
              items-center
              flex-1
            "
          >

            <div
              className="
                flex
                flex-col
                items-center
              "
            >

              <div
                className={`
                  w-5
                  h-5
                  rounded-full
                  border-4
                  transition-all
                  duration-300

                  ${
                    index === currentStep

                      ? "bg-white border-[#C9A86A] scale-125 shadow-lg shadow-[#C9A86A]/40"

                      : step.active

                      ? "bg-[#C9A86A] border-[#C9A86A]"

                      : "bg-[#2A2F38] border-[#2A2F38]"

                  }
                `}
              />

              <div
                className={`
                  mt-3
                  text-sm
                  text-center
                  ${
                    index === currentStep

                      ? "text-[#C9A86A] font-semibold"

                      : step.active

                      ? "text-white"

                      : "text-gray-500"

                  }
                `}
              >
                {step.label}
              </div>

            </div>

            {index < steps.length - 1 && (

              <div
                className={`
                  flex-1
                  h-[2px]
                  mx-3

                  ${
                    steps[index + 1].active

                      ? "bg-[#C9A86A]"

                      : "bg-[#2A2F38]"

                  }
                `}
              />

            )}

          </div>

        ))}

      </div>

    </div>

  );

}

function stageLabel(
  stage: string
) {

  switch (stage) {

    case "EXPLORING":
      return "Explorando";

    case "ORDERING":
      return "Realizando pedido";

    case "PREPARING":
      return "Preparando";

    case "DINING":
      return "Consumiendo";

    case "REQUEST_BILL":
      return "Solicitó la cuenta";

    case "PAYMENT_PENDING":
      return "Pago pendiente";

    case "CLOSED":
      return "Finalizada";

    default:
      return stage;

  }

}

function stageColor(
  stage: string
) {

  switch (stage) {

    case "EXPLORING":
      return "bg-blue-500/20 text-blue-400";

    case "ORDERING":
      return "bg-yellow-500/20 text-yellow-400";

    case "PREPARING":
      return "bg-orange-500/20 text-orange-400";

    case "DINING":
      return "bg-green-500/20 text-green-400";

    case "REQUEST_BILL":
      return "bg-red-500/20 text-red-400";

    case "PAYMENT_PENDING":
      return "bg-purple-500/20 text-purple-400";

    case "CLOSED":
      return "bg-gray-500/20 text-gray-400";

    default:
      return "bg-gray-500/20 text-gray-400";

  }

}

function ExperienceStatus({
  experience,
}: any) {

  return (

    <div
      className={`
  px-4
  py-2
  rounded-full
  font-semibold
  ${stageColor(
    experience.stage
  )}
`}
    >
      {experience.stage}
    </div>

  );

}

function HeaderMetric({
  title,
  value,
}: any) {

  return (

    <div>

      <div
        className="
          text-xs
          uppercase
          text-gray-500
        "
      >
        {title}
      </div>

      <div
  className={`
    text-2xl
    font-bold
    ${
      title === "Score"
        ? scoreColor(Number(value))
        : "text-white"
    }
  `}
>
  {value}
</div>

    </div>

  );

}

function scoreColor(score: number) {

  if (score >= 90)
    return "text-green-400";

  if (score >= 70)
    return "text-yellow-400";

  if (score >= 50)
    return "text-orange-400";

  return "text-red-400";

}



function OrdersPanel({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-white
          text-xl
          font-bold
          mb-5
        "
      >
        Pedidos
      </h2>

     {experience.orders.map((order:any) => (

  <div
    key={order.id}
    className="
      border-b
      border-[#2A2F38]
      py-4
    "
  >

    <div
      className="
        text-sm
        text-[#C9A86A]
        mb-2
      "
    >
      {order.status}
    </div>

    {order.items.map((item:any)=>(
      <div
        key={item.id}
        className="
          flex
          justify-between
          text-white
        "
      >
        <span>
          {item.quantity} × {item.name}
        </span>

        <span>
          ${Number(item.subtotal).toLocaleString("es-AR")}
        </span>

      </div>
    ))}

  </div>

))}

    </div>

  );

}

function GuestsPanel({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-white
          text-xl
          font-bold
          mb-5
        "
      >
        Invitados
      </h2>

      {experience.guests.length === 0 && (

        <div
          className="
            text-gray-500
          "
        >
          Sin identificar
        </div>

      )}

    </div>

  );

}

function SummaryPanel({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-white
          text-xl
          font-bold
          mb-5
        "
      >
        Resumen
      </h2>

      <SummaryRow
        title="Etapa"
        value={
          stageLabel(
            experience.stage
          )
        }
      />

      <SummaryRow
        title="Duración"
        value={
          experience.duration.formatted
        }
      />

      <SummaryRow
        title="Pedidos"
        value={
          experience.orders.length
        }
      />

      <SummaryRow
        title="Invitados"
        value={
          experience.guests.length
        }
      />

      <SummaryRow
        title="Consumo"
        value={
          "$" +
          Number(
            experience.total
          ).toLocaleString("es-AR")
        }
      />

      <SummaryRow
  title="Score"
  value={experience.score}
/>

    </div>

  );

}

function SummaryRow({
  title,
  value,
}: any) {

  return (

    <div
      className="
        flex
        justify-between
        py-3
        border-b
        border-[#2A2F38]
      "
    >

      <div
        className="
          text-gray-400
        "
      >
        {title}
      </div>

      <div
        className="
          text-white
          font-bold
        "
      >
        {value}
      </div>

    </div>

  );

}

function timelineEvent(
  event: any
) {

  switch (event.type) {

    case "SESSION_STARTED":

      return {

        icon: DoorOpen,

        color: "text-blue-400",

        border: "border-blue-500",

        title: "Cliente llegó a la mesa",

      };

    case "ORDER_CREATED":

      return {

        icon: ShoppingCart,

        color: "text-yellow-400",

        border: "border-yellow-500",

        title: "Realizó un pedido",

      };

    case "ORDER_READY":

      return {

        icon: Martini,

        color: "text-orange-400",

        border: "border-orange-500",

        title: "Pedido listo",

      };

    case "ORDER_DELIVERED":

      return {

        icon: CheckCircle2,

        color: "text-green-400",

        border: "border-green-500",

        title: "Pedido entregado",

      };

    case "REQUEST_BILL":

      return {

        icon: Receipt,

        color: "text-red-400",

        border: "border-red-500",

        title: "Solicitó la cuenta",

      };

    default:

      return {

        icon: Circle,

        color: "text-gray-500",

        border: "border-gray-500",

        title: event.title,

      };

  }

}

function TimelinePanel({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-xl
          text-white
          font-bold
          mb-6
        "
      >
        Timeline
      </h2>

      {experience.timeline?.length === 0 && (

  <div className="text-gray-500">
    Sin eventos todavía
  </div>

)}

      {(experience.timeline ?? []).map(
  (event: any) => {

    const item =
      timelineEvent(event);

      const Icon = item.icon;

    return (
      <div
        key={event.time + event.type}
        className={`
  border-l-2
  ${item.border}
  pl-4
  pb-6
`}
      >
        <div
          className="
            flex
            items-center
            gap-2
            text-white
            font-semibold
          "
        >
          
          <Icon size={18} className={item.color} />

          <span>{item.title}</span>

        </div>

        {event.subtitle && (
          <div
            className="
              text-gray-400
              text-sm
            "
          >
            {event.subtitle}
          </div>
        )}

        <div
          className="
            text-xs
            text-gray-500
            mt-1
          "
        >
          {new Date(event.time).toLocaleTimeString()}
        </div>
      </div>
    );

  }
)}
      

    </div>

  );

}

function NextActionPanel({
  experience,
}: any) {

  if (!experience.nextAction) {

    return null;

  }

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <div
        className="
          text-[#C9A86A]
          uppercase
          tracking-widest
          text-xs
          mb-2
        "
      >
        Acción recomendada
      </div>

      <div
        className="
          text-2xl
          font-bold
          text-white
        "
      >
        {experience.nextAction.title}
      </div>

      <div
        className="
          text-gray-400
          mt-2
        "
      >
        {experience.nextAction.message}
      </div>

      <div
        className="
          mt-5
          inline-flex
          px-3
          py-1
          rounded-full
          bg-[#C9A86A]/20
          text-[#C9A86A]
          text-sm
          font-semibold
        "
      >
        Prioridad:
        {" "}
        {experience.nextAction.priority}
      </div>

    </div>

  );

}

function ActionsPanel({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-xl
          text-white
          font-bold
          mb-6
        "
      >
        Acciones
      </h2>

      <div className="space-y-3">

        <button
          className="
            w-full
            py-3
            rounded-xl
            bg-[#C9A86A]
            text-black
            font-semibold
          "
        >
          <div className="flex items-center justify-center gap-2">

  <Plus size={18} />

  <span>
    Agregar Pedido
  </span>

</div>
        </button>

        <button
          className="
            w-full
            py-3
            rounded-xl
            bg-[#2563EB]
            text-white
          "
        >
          <div className="flex items-center justify-center gap-2">

  <CreditCard size={18} />

  <span>
    Pedir Cuenta
  </span>

</div>
        </button>

        <button
          className="
            w-full
            py-3
            rounded-xl
            bg-[#16A34A]
            text-white
          "
        >
          <div className="flex items-center justify-center gap-2">

  <Flag size={18} />

  <span>
    Finalizar Experience
  </span>

</div>
        </button>

      </div>

    </div>

  );

}

function ActivityPanel({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <h2
        className="
          text-white
          text-xl
          font-bold
          mb-5
        "
      >
        Actividad
      </h2>

      {experience.alerts.length === 0 && (

        <div className="text-gray-500">
          Sin novedades
        </div>

      )}

      {experience.alerts.map(
        (alert:any,index:number)=>(

          <div
            key={index}
            className="
              mb-4
              p-4
              rounded-xl
              bg-[#20252D]
            "
          >

            <div
              className="
                font-semibold
                text-white
              "
            >
              {alert.title}
            </div>

            <div
              className="
                text-sm
                text-gray-400
              "
            >
              {alert.message}
            </div>

          </div>

        )
      )}

    </div>

  );

}

function AIConciergePanel({
  experience,
}: any) {

  const insight =
    buildInsight(
      experience
    );

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
      "
    >

      <div
        className="
          text-[#C9A86A]
          uppercase
          tracking-widest
          text-xs
          mb-2
        "
      >
        AI Concierge
      </div>

      <h2
        className="
          text-2xl
          font-bold
          text-white
          mb-6
        "
      >
        {insight.title}
      </h2>

      <div
  className="
    grid
    grid-cols-2
    gap-4
    mb-6
  "
>

  <InsightMetric
    title="Score"
    value={`${experience.score}%`}
    color={scoreColor(experience.score)}
  />

  <InsightMetric
    title="Etapa"
    value={stageLabel(experience.stage)}
  />

</div>

      <div className="space-y-6">

        <InsightRow
          title="Estado"
          value={insight.status}
        />

        <InsightRow
          title="Comportamiento"
          value={insight.behaviour}
        />

        <InsightRow
          title="Oportunidad"
          value={insight.opportunity}
        />

        <InsightRow
          title="Riesgo"
          value={insight.risk}
        />

      </div>

    </div>

  );

}

function InsightRow({
  title,
  value,
}: any) {

  return (

    <div>

      <div
        className="
          text-xs
          uppercase
          text-gray-500
        "
      >
        {title}
      </div>

      <div
        className="
          text-white
          mt-1
          font-semibold
        "
      >
        {value}
      </div>

    </div>

  );

}

function InsightMetric({
  title,
  value,
  color = "text-white",
}: any) {

  return (

    <div
      className="
        rounded-2xl
        bg-[#20252D]
        p-4
      "
    >

      <div
        className="
          text-xs
          uppercase
          tracking-wider
          text-gray-500
        "
      >
        {title}
      </div>

      <div
        className={`
          text-xl
          font-bold
          mt-2
          ${color}
        `}
      >
        {value}
      </div>

    </div>

  );

}

function buildInsight(
  experience: any
) {

  if (
    experience.stage ===
    "EXPLORING"
  ) {

    return {

      title:
        "Cliente explorando",

      status:
        "Todavía no realizó pedidos.",

      behaviour:
        "Está recorriendo la carta.",

      opportunity:
        "Sugerir cocktail de autor.",

      risk:
        "Bajo",

    };

  }

  if (
    experience.stage ===
    "ORDERING"
  ) {

    return {

      title:
        "Primer pedido realizado",

      status:
        "Esperando preparación.",

      behaviour:
        "Experiencia iniciada.",

      opportunity:
        "Ofrecer acompañamiento.",

      risk:
        "Bajo",

    };

  }

  if (
    experience.stage ===
    "PREPARING"
  ) {

    return {

      title:
        "Pedido en preparación",

      status:
        "Bartender trabajando.",

      behaviour:
        "Esperando entrega.",

      opportunity:
        "Enviar promoción.",

      risk:
        "Medio",

    };

  }

  if (
    experience.stage ===
    "DINING"
  ) {

    return {

      title:
        "Cliente consumiendo",

      status:
        "Disfrutando la experiencia.",

      behaviour:
        "Momento ideal para observar consumo.",

      opportunity:
        "Sugerir segundo cocktail o postre.",

      risk:
        "Bajo",

    };

  }

  if (
    experience.stage ===
    "REQUEST_BILL"
  ) {

    return {

      title:
        "Experiencia finalizando",

      status:
        "Cuenta solicitada.",

      behaviour:
        "Esperando al personal.",

      opportunity:
        "Cobrar rápidamente.",

      risk:
        "Alto si demora.",

    };

  }

  return {

    title:
      "Sin información",

    status: "-",

    behaviour: "-",

    opportunity: "-",

    risk: "-",

  };

}