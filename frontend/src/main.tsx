import "./index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ApolloProvider } from "@apollo/client";

import { ColorModeProvider } from "./components/ModeToggle";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/Router";
import { apolloClient } from "./queries/apollo";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <ColorModeProvider>
        <RouterProvider router={router} />
      </ColorModeProvider>
    </ApolloProvider>
  </StrictMode>
);
