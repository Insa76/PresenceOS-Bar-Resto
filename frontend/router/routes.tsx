import { createBrowserRouter } from "react-router-dom";

import AppShell from "../src/components/layouts/AppShell";
import Home from "../src/pages/Home";

/* SHARED */

import AlertsSettingsPage from "../src/pages/shared/AlertsSettingsPage";

/* CUSTOMER */

import TableLanding from "../src/pages/customer/TableLanding";
import MenuPage from "../src/pages/customer/MenuPage";
import MenuExperience from "../src/pages/customer/MenuExperience";
import ConsumptionSummary from "../src/pages/customer/ConsumptionSummary";
import OrderStatusPage from "../src/pages/customer/OrderStatusPage";
import SignaturePage from "../src/pages/customer/SignaturePage";
import TableSelector from "../src/pages/customer/TableSelector";

/* OPERATIONS */

import StaffBoard from "../src/pages/operations/StaffBoard";
import OrdersBoard from "../src/pages/operations/OrdersBoard";
import TableBoard from "../src/pages/operations/TableBoard";
import OperationsCenter from "../src/pages/operations/OperationsCenter";
import KitchenBoard from "../src/pages/operations/tabs/KitchenTab";
import ReadyOrdersDisplay from "../src/pages/operations/ReadyOrdersDisplay";
import OperationsPage from "../src/pages/operations/OperationsPage";

/* GROWTH */

import ManagerAnalytics from "../src/pages/growth/ManagerAnalytics";
import PresenceIntelligenceCenter from "../src/pages/growth/GrowthCenter";

/* COPILOT */

import PresenceCopilot from "../src/pages/copilot/PresenceCopilot";

/* DEMOS */

import PolicastroDemo from "../src/pages/demo/PolicastroDemo";
import PolicastroDemoFlow from "../src/pages/demo/PolicastroDemoFlow";
import ClientJourneyDemo from "../src/pages/demo/ClientJourneyDemo";

/* EXPERIENCE */

import CocktailExperience from "../src/pages/customer/CocktailExperience";
import CocktailAnalytics from "../src/pages/growth/CocktailAnalytics";

import CampaignCenter from "../src/pages/campaigns/CampaignCenter";

export const router = createBrowserRouter([
  {
    element: <AppShell />,

    children: [
      //{
      //  path: "/",
       // element: <Home />,
      //},
      {
        path: "/",
        element: <TableSelector />,
      },

      /* CUSTOMER */

      {
        path: "/customer",
        element: <TableLanding />,
      },

      {
        path: "/table/:tableId",
        element: <TableLanding />,
      },

      {
        path: "/menu",
        element: <MenuPage />,
      },

      {
        path: "/menu/:zoneId",
        element: <MenuPage />,
      },

      {
        path: "/experience/:venueId",
        element: <MenuExperience />,
      },

      {
        path: "/experience/:venueId/summary",
        element: <ConsumptionSummary />,
      },

      {
        path: "/order/:id",
        element: <OrderStatusPage />,
      },

      {
        path: "/signature",
        element: <SignaturePage />,
      },

      {
        path: "/cocktail",
        element: <CocktailExperience />,
      },

      /* OPERATIONS */

      {
        path: "/operations",
        element: <OperationsCenter />,
      },

      {
        path: "/staff",
        element: <StaffBoard />,
      },

      {
        path: "/staff/orders",
        element: <OrdersBoard />,
      },

      {
        path: "/staff/tables",
        element: <TableBoard />,
      },

      {
        path: "/staff/kitchen",
        element: <KitchenBoard />,
      },

      {
        path: "/display",
        element: <ReadyOrdersDisplay />,
      },

      {
        path: "/campaigns",
        element: <CampaignCenter />,
      },

      /* GROWTH */

      {
        path: "/growth",
        element: <PresenceIntelligenceCenter />,
      },

      {
        path: "/manager/:venueId/analytics",
        element: <ManagerAnalytics />,
      },

      {
        path: "/cocktail/analytics",
        element: <CocktailAnalytics />,
      },

      /* COPILOT */

      {
        path: "/copilot",
        element: <PresenceCopilot />,
      },

      /* SETTINGS */

      {
        path: "/venues/:venueId/settings/alerts",
        element: <AlertsSettingsPage />,
      },

      /* DEMOS */

      {
        path: "/policastro",
        element: <PolicastroDemo />,
      },

      {
        path: "/policastro/demo",
        element: <PolicastroDemoFlow />,
      },

      {
        path: "/experience/demo",
        element: <ClientJourneyDemo />,
      },
    ],
  },
]);
