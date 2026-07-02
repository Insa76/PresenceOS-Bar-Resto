import PromotionAnalyticsPanel
  from "../../components/growth/PromotionAnalyticsPanel";

import CampaignCenterPanel
  from "../../components/growth/CampaignCenterPanel";

import PromotionsPanel
  from "../../components/growth/PromotionsPanel";

import AISuggestionsPanel
  from "../campaigns/AISuggestionsPanel";  

import CampaignTemplatesPanel
from "../campaigns/CampaignTemplatesPanel"; 

import {
  Megaphone,
} from "lucide-react";

export default function CampaignCenter() {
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

        <div
  className="
    flex
    items-center
    gap-4
    mb-2
  "
>

  <Megaphone
    size={40}
    className="text-[#C9A86A]"
  />

  <h1
    className="
      text-5xl
      font-bold
      text-white
    "
  >
    Campaign Center
  </h1>

</div>

        <p
          className="
            text-gray-400
          "
        >
          Gestión de campañas, promociones activas
          y resultados comerciales.
        </p>

      </div>

      <div
        className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
      >
       <AISuggestionsPanel />
      </div>

      {/* RESUMEN */}

      <div
        className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
      >
        <PromotionAnalyticsPanel />
      </div>

      {/* CAMPAÑAS */}

      <div
        className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
          mb-8
        "
      >
        <CampaignCenterPanel />
      </div>

      {/* PROMOCIONES ACTIVAS */}

      <div
        className="
          bg-[#181C22]
          rounded-3xl
          p-6
          border
          border-[#2A2F38]
        "
      >
        <PromotionsPanel />
      </div>

      <div
  className="
    bg-[#181C22]
    rounded-3xl
    p-6
    border
    border-[#2A2F38]
    mt-8
  "
>
  <CampaignTemplatesPanel />
</div>

    </div>
  );
}