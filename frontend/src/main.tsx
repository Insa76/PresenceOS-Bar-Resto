import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

import { router } from "../router/routes";

import {
  PresenceProvider,
} from "./context/PresenceContext";

import "./index.css";

const queryClient =
  new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  });

const container =
  document.getElementById("root");

if (!container) {
  throw new Error(
    "Root container missing in index.html"
  );
}

createRoot(container).render(

  <QueryClientProvider
    client={queryClient}
  >

    <PresenceProvider>

      <RouterProvider
        router={router}
      />

    </PresenceProvider>

  </QueryClientProvider>

);