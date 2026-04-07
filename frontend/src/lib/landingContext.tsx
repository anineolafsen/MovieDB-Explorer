import { createContext, useContext } from "react";

type LandingContextType = {
  onLogoClick: () => void;
};

export const LandingContext = createContext<LandingContextType | null>(null);

export function useLandingContext() {
  const context = useContext(LandingContext);
  return context;
}
