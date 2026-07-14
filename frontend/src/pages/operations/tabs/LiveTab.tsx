import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  fetchOperationsBoard,
} from "../../../api/operations";

import {
  Users,
  ChefHat,
  Clock3,
  CircleDollarSign,
  AlertTriangle,
  Compass,
  Wine,
  Receipt,
  Martini,
} from "lucide-react";

export default function LiveTab() {

  const navigate =
    useNavigate();

  const [
    board,
    setBoard,
  ] = useState<any>(null);

  async function load() {

    const data =
      await fetchOperationsBoard();

    setBoard(data);

  }

  useEffect(() => {

    load();

  }, []);

  if (!board) {

    return (
      <div className="p-10 text-white">
        Cargando...
      </div>
    );

  }

  const getPriorityValue = (
  priority?: string
) => {

  switch (priority) {

    case "HIGH":
      return 3;

    case "MEDIUM":
      return 2;

    case "LOW":
      return 1;

    default:
      return 0;

  }

};

const stageWeight: Record<string, number> = {

  REQUEST_BILL: 100,

  PAYMENT_PENDING: 90,

  PREPARING: 80,

  ORDERING: 70,

  DINING: 60,

  EXPLORING: 50,

};

const experiences =
  [...board.experiences].sort(

    (a: any, b: any) => {

      const priorityDiff =
        getPriorityValue(
          b.nextAction?.priority
        ) -
        getPriorityValue(
          a.nextAction?.priority
        );

      if (priorityDiff !== 0)
        return priorityDiff;

      return (
        (stageWeight[b.stage] ?? 0) -
        (stageWeight[a.stage] ?? 0)
      );

    }

  );

  return (

    <div
      className="
    text-white
    py-4
    md:py-6
  "
    >

      <div className="max-w-7xl mx-auto">

        <RestaurantStatus
    board={board}
  />

        <div className="mb-10">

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
              text-3xl
              md:text-5xl
              font-bold
              mb-4
            "
          >
            Operations Live
          </h1>

          <p
            className="
              text-gray-400
              text-lg
            "
          >
            Estado en tiempo real del establecimiento.
          </p>

        </div>

        <AttentionPanel
  experiences={experiences}
/>

        <SummaryCards
          summary={board.summary}
        />

        <div
           className="
    grid
    md:grid-cols-2
    xl:grid-cols-3
    gap-6
    mt-10
  "
        >

          {experiences.map(
            (experience: any) => (

              <ExperienceCard
                key={experience.id}
                experience={experience}
                navigate={navigate}
              />

            )
          )}

        </div>

        {board.experiences.length === 0 && (

  <div
    className="
      mt-12
      rounded-3xl
      bg-[#181C22]
      border
      border-[#2A2F38]
      p-16
      text-center
    "
  >

    <div
  className="
    flex
    justify-center
    mb-5
  "
>

  <Martini
    size={56}
    strokeWidth={1.8}
    className="
      text-[#C9A86A]
    "
  />

</div>

    <h2
      className="
        text-2xl
        font-bold
      "
    >
      No hay experiencias activas
    </h2>

    <p
      className="
        text-gray-400
        mt-3
      "
    >
      Cuando un cliente escanee un QR,
      aparecerá aquí.
    </p>

  </div>

)}

      </div>

    </div>

  );

}

function SummaryCards({
  summary,
}: any) {

  const cards = [

  {
    title: "Experiencias",
    value: summary.active,
    icon: Users,
  },

  {
    title: "Explorando",
    value: summary.exploring,
    icon: Compass,
  },

  {
    title: "Preparando",
    value: summary.preparing,
    icon: ChefHat,
  },

  {
    title: "Consumiendo",
    value: summary.dining,
    icon: Wine,
  },

  {
    title: "Cuenta",
    value: summary.requestBill,
    icon: Receipt,
  },

];

  return (

    <div
      className="
        grid
        grid-cols-2
        xl:grid-cols-5
        gap-4
        md:gap-5
      "
    >

      {cards.map((card) => (

        <div
          key={card.title}
          className="
            bg-[#181C22]
            border
            border-[#2A2F38]
            rounded-3xl
            p-6
          "
        >

          <div
  className="
    flex
    justify-between
    items-start
  "
>

  <card.icon
    size={28}
    className="
      text-[#C9A86A]
    "
  />

  <div
    className="
      text-4xl
      font-bold
      text-white
    "
  >
    {card.value}
  </div>

</div>

<div
  className="
    mt-5
    text-gray-400
    text-sm
  "
>
  {card.title}
</div>

        </div>

      ))}

    </div>

  );

}

function ExperienceCard({
  experience,
  navigate,
}: any) {

  let borderColor =
  "border-[#2A2F38]";

switch (
  experience.nextAction?.priority
) {

  case "HIGH":
    borderColor =
      "border-red-500";
    break;

  case "MEDIUM":
    borderColor =
      "border-orange-500";
    break;

  case "LOW":
    borderColor =
      "border-green-500";
    break;

}

  return (

    <div
    onClick={() =>
      navigate(
        `/experience/${experience.id}`
      )
    }
    className={`
      bg-[#181C22]
      border
      ${borderColor}
      rounded-3xl
      overflow-hidden
      cursor-pointer
      hover:border-[#C9A86A]
      hover:-translate-y-1
      hover:shadow-2xl
      transition-all
      duration-300
      p-4
      md:p-5
    `}
  >

    <PriorityBar
  priority={
    experience.nextAction?.priority
  }
/>

      <div
         className="
    flex
    flex-col
    md:flex-row
    md:items-center
    justify-between
    gap-4
    mb-5
  "
      >

        <div>

  <div
    className="
      text-2xl
      font-bold
      text-white
    "
  >
    {experience.table.name}
  </div>

  <div
    className="
      text-sm
      text-gray-400
      mt-1
    "
  >
    {stageDescription(
      experience.stage
    )}
  </div>

</div>

        <StageBadge
          stage={experience.stage}
        />

        <ExperienceHealth
  experience={experience}
/>

      </div>

      <div
  className="
    grid
    grid-cols-2
    md:grid-cols-4
    gap-4
    mt-6
    mb-6
  "
>

  <Metric
    icon={<Clock3 size={20} />}
    value={experience.duration.formatted}
  />

  <Metric
    icon={<Users size={20} />}
    value={experience.guests}
  />

  <Metric
    icon={<ChefHat size={20} />}
    value={experience.orders}
  />

  <Metric
    icon={<CircleDollarSign size={20} />}
    value={
      "$" +
      Number(
        experience.total
      ).toLocaleString("es-AR")
    }
  />

</div>

<PresenceInsight
  experience={experience}
/>

      {experience.nextAction && (

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-[#C9A86A]/30
            bg-[#C9A86A]/10
            p-4
          "
        >

          <div
            className="
              text-xs
              uppercase
              tracking-widest
              text-[#C9A86A]
              mb-2
            "
          >
            Acción recomendada
          </div>

          <div
            className="
              text-lg
              font-bold
              text-white
            "
          >
            {experience.nextAction.title}
          </div>

          <div
            className="
              text-sm
              text-gray-400
              mt-1
            "
          >
            {experience.nextAction.message}
          </div>

          <div
            className="
              mt-3
              inline-flex
              px-3
              py-1
              rounded-full
              text-xs
              font-semibold
              bg-black/20
            "
          >
            <div
  className="
    mt-3
    inline-flex
    items-center
    gap-2
    px-3
    py-2
    rounded-full
    bg-black/20
    text-sm
    font-semibold
  "
>

  <AlertTriangle size={15} />

  {experience.nextAction.priority}

</div>
          </div>

        </div>

      )}

    </div>

  );

}

function Metric({
  icon,
  value,
}: any) {

  return (

    <div
      className="
        bg-[#20252D]
        rounded-2xl
        py-3
        md:py-4
        flex
        flex-col
        items-center
        justify-center
      "
    >

      <div
        className="
          text-[#C9A86A]
          mb-2
        "
      >
        {icon}
      </div>

      <div
        className="
          text-white
          font-bold
          text-lg
        "
      >
        {value}
      </div>

    </div>

  );

}

function StageBadge({
  stage,
}: any) {

  const styles: Record<string, string> = {

    EXPLORING:
      "bg-blue-500/20 text-blue-400",

    ORDERING:
      "bg-yellow-500/20 text-yellow-400",

    PREPARING:
      "bg-orange-500/20 text-orange-400",

    DINING:
      "bg-green-500/20 text-green-400",

    REQUEST_BILL:
      "bg-red-500/20 text-red-400",

    PAYMENT_PENDING:
      "bg-purple-500/20 text-purple-400",

    CLOSED:
      "bg-gray-500/20 text-gray-400",

  };

  const labels: Record<string, string> = {

    EXPLORING:
      "Explorando",

    ORDERING:
      "Pidiendo",

    PREPARING:
      "Preparando",

    DINING:
      "Consumiendo",

    REQUEST_BILL:
      "Cuenta",

    PAYMENT_PENDING:
      "Pago",

    CLOSED:
      "Finalizada",

  };

  return (

    <div
      className={`
        px-4
        py-2
        rounded-full
        text-sm
        font-semibold
        ${styles[stage] ??
          "bg-gray-500/20 text-gray-400"}
      `}
    >
      {labels[stage] ?? stage}
    </div>

  );

}

function stageDescription(
  stage: string
) {

  switch (stage) {

    case "EXPLORING":
      return "Explorando la carta";

    case "ORDERING":
      return "Realizando pedido";

    case "PREPARING":
      return "Preparando cocktails";

    case "DINING":
      return "Disfrutando la experiencia";

    case "REQUEST_BILL":
      return "Solicitó la cuenta";

    case "PAYMENT_PENDING":
      return "Esperando pago";

    default:
      return stage;

  }

}

function RestaurantStatus({
  board,
}: any) {

  const highPriority =
    board.experiences.filter(
      (e: any) =>
        e.nextAction?.priority === "HIGH"
    ).length;

  const normal =
    highPriority === 0;

  return (

    <div
      className={`
        mb-8
        rounded-3xl
        p-4
        md:p-6
        border

        ${
          normal
            ? "bg-green-500/10 border-green-500/30"
            : "bg-red-500/10 border-red-500/30"
        }
      `}
    >

      <div
        className="
          text-lg
          font-bold
        "
      >

        {

          normal

            ? "🟢 Restaurante operando normalmente"

            : "🔴 Atención requerida"

        }

      </div>

      <div
        className="
          text-gray-300
          mt-2
        "
      >

        {

          normal

            ? `${board.summary.active} experiencias activas · Sin prioridades críticas.`

            : `${highPriority} mesa(s) requieren atención inmediata.`

        }

      </div>

    </div>

  );

}

function PriorityBar({
  priority,
}: any) {

  let color =
    "bg-green-500";

  let text =
    "Prioridad Normal";

  if (priority === "MEDIUM") {

    color =
      "bg-orange-500";

    text =
      "Prioridad Media";

  }

  if (priority === "HIGH") {

    color =
      "bg-red-500";

    text =
      "Prioridad Alta";

  }

  return (

    <div
      className={`
        ${color}
        text-white
        text-xs
        uppercase
        tracking-widest
        font-bold
        px-5
        py-2
      `}
    >

      {text}

    </div>

  );

}

function PresenceInsight({
  experience,
}: any) {

  const insight =
    buildInsight(experience);

  return (

    <div
      className="
        mt-6
        rounded-2xl
        bg-[#20252D]
        border
        border-[#2A2F38]
        p-4
      "
    >

      <div
        className="
          text-xs
          uppercase
          tracking-widest
          text-[#C9A86A]
          mb-2
        "
      >
        Presence Insight
      </div>

      <div
        className="
          text-white
          font-medium
        "
      >
        {insight}
      </div>

    </div>

  );

}

function buildInsight(
  experience: any
) {

  switch (
    experience.stage
  ) {

    case "EXPLORING":

      return "El cliente está explorando la carta sin inconvenientes.";

    case "ORDERING":

      return "La mesa está realizando un pedido.";

    case "PREPARING":

      return "La cocina o barra está preparando el pedido.";

    case "DINING":

      return "La experiencia transcurre normalmente.";

    case "REQUEST_BILL":

      return "El cliente solicitó la cuenta. Conviene atender esta mesa cuanto antes.";

    case "PAYMENT_PENDING":

      return "Esperando el pago para finalizar la experiencia.";

    default:

      return "Sin información disponible.";

  }

}

function AttentionPanel({
  experiences,
}: any) {

  const urgent =
    experiences.filter(

      (e: any) =>

        e.nextAction?.priority ===
        "HIGH"

    );

  if (urgent.length === 0) {

    return null;

  }

  return (

    <div
      className="
        mt-8
        mb-2
        rounded-3xl
        bg-red-500/10
        border
        border-red-500/30
        p-6
      "
    >

      <div
        className="
          text-red-400
          font-bold
          text-lg
          mb-4
        "
      >
        Atención inmediata
      </div>

      <div
        className="
          space-y-3
        "
      >

        {urgent.map((e:any)=>(

          <div
            key={e.id}
             className="
    flex
    flex-col
    md:flex-row
    md:items-center
    justify-between
    gap-3
  "
          >

            <div>

              <div
                className="
                  font-semibold
                  text-white
                "
              >
                {e.table.name}
              </div>

              <div
                className="
                  text-sm
                  text-gray-400
                "
              >
                {e.nextAction.title}
              </div>

            </div>

            <StageBadge
              stage={e.stage}
            />

          </div>

        ))}

      </div>

    </div>

  );

}

function ExperienceHealth({
  experience,
}: any) {

  const score =
    experience.score ?? 100;

  let color =
    "text-green-400";

  let label =
    "Excelente";

  if (score < 90) {

    color =
      "text-yellow-400";

    label =
      "Buena";

  }

  if (score < 70) {

    color =
      "text-orange-400";

    label =
      "Atención";

  }

  if (score < 50) {

    color =
      "text-red-400";

    label =
      "Crítica";

  }

  return (

    <div
      className="
        mt-4
      "
    >

      <div
        className="
          text-xs
          uppercase
          tracking-widest
          text-gray-500
          mb-1
        "
      >
        Salud de la Experience
      </div>

      <div
        className={`
          text-xl
          font-bold
          ${color}
        `}
      >
        {score}%
      </div>

      <div
        className="
          text-sm
          text-gray-400
        "
      >
        {label}
      </div>

    </div>

  );

}