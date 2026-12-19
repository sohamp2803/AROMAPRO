import { createContext, useContext } from "react";

const SiteDataContext = createContext(null);

export function useSiteData() {
  const context = useContext(SiteDataContext);
  if (!context)
    throw new Error("useSiteData must be used inside SiteDataProvider");
  return context;
}

export function useProducts() {
  return useSiteData().products;
}

export function useSiteContent() {
  return useSiteData().content;
}

export default SiteDataContext;
