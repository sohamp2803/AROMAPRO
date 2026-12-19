import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchProducts, fetchSiteContent } from "../services/adminService.js";
import SiteDataContext from "./siteDataContext.js";

export function SiteDataProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProducts = useCallback(async () => {
    try {
      const list = await fetchProducts();
      setProducts(Array.isArray(list) ? list : []);
    } catch (error) {
      console.error("Failed to load products", error);
    }
  }, []);

  const refreshContent = useCallback(async () => {
    try {
      const data = await fetchSiteContent();
      setContent(data);
    } catch (error) {
      console.error("Failed to load site content", error);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([refreshProducts(), refreshContent()]);
  }, [refreshProducts, refreshContent]);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchProducts().catch(() => []),
      fetchSiteContent().catch(() => null),
    ]).then(([productList, siteContent]) => {
      if (!active) return;
      setProducts(Array.isArray(productList) ? productList : []);
      setContent(siteContent);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      products,
      content,
      loading,
      refreshProducts,
      refreshContent,
      refreshAll,
    }),
    [products, content, loading, refreshProducts, refreshContent, refreshAll],
  );

  return (
    <SiteDataContext.Provider value={value}>
      {children}
    </SiteDataContext.Provider>
  );
}
