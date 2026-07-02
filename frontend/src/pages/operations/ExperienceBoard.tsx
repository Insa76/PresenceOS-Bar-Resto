import {
  useEffect,
  useState,
} from "react";

import {
  fetchActiveExperiences,
} from "../../api/experience";

export default function ExperienceBoard() {

  const [
    experiences,
    setExperiences,
  ] = useState<any[]>([]);

  async function load() {

    try {

      const data =
        await fetchActiveExperiences();

      setExperiences(
        data.experiences
      );

    } catch (error) {

      console.error(error);

    }

  }

  useEffect(() => {

    load();

  }, []);

  return (

    <div className="p-8">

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
          "
        >
          Live Experiences
        </h1>

      </div>

      <div
        className="
          grid
          xl:grid-cols-3
          gap-6
        "
      >

        {experiences.map(
          (experience) => (

            <ExperienceCard
              key={experience.id}
              experience={experience}
            />

          )
        )}

      </div>

    </div>

  );

}

function ExperienceCard({
  experience,
}: any) {

  return (

    <div
      className="
        bg-[#181C22]
        rounded-3xl
        p-6
        border
        border-[#2A2F38]
      "
    >

      <div
        className="
          flex
          justify-between
          items-center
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
              text-gray-400
              text-sm
            "
          >
            Experience Activa
          </div>

        </div>

        <div
          className="
            text-green-400
            font-semibold
          "
        >
          ● LIVE
        </div>

      </div>

      <div
        className="
          grid
          grid-cols-2
          gap-5
        "
      >

        <Metric
          title="Invitados"
          value={experience.guests}
        />

        <Metric
          title="Consumo"
          value={
            "$" +
            experience.total.toLocaleString(
              "es-AR"
            )
          }
        />

        <Metric
          title="Preparando"
          value={experience.preparing}
        />

        <Metric
          title="Listos"
          value={experience.ready}
        />

      </div>

      <button
        className="
          w-full
          mt-6
          py-3
          rounded-xl
          bg-[#C9A86A]
          text-black
          font-semibold
        "
      >
        Abrir Experience
      </button>

    </div>

  );

}

function Metric({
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
          mb-1
        "
      >
        {title}
      </div>

      <div
        className="
          text-white
          text-xl
          font-bold
        "
      >
        {value}
      </div>

    </div>

  );

}