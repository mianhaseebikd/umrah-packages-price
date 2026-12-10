"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getPackageById } from "@/lib/packageDetails";

const STORAGE_KEY = "upp-compare-ids";
const MAX_COMPARE = 4;
const CompareContext = createContext(null);

function readStoredIds() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function CompareProvider({ children }) {
  const [selected, setSelected] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const ids = readStoredIds();
    const packages = ids.map((id) => getPackageById(id)).filter(Boolean);
    setSelected(packages);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(selected.map((pkg) => pkg.id)),
    );
  }, [selected, hydrated]);

  const isSelected = useCallback(
    (id) => selected.some((item) => item.id === id),
    [selected],
  );

  const toggleCompare = useCallback((pkg) => {
    if (!pkg?.id) return;
    const enriched = getPackageById(pkg.id) || pkg;
    setSelected((prev) => {
      if (prev.some((item) => item.id === enriched.id)) {
        return prev.filter((item) => item.id !== enriched.id);
      }
      if (prev.length >= MAX_COMPARE) {
        return [...prev.slice(1), enriched];
      }
      return [...prev, enriched];
    });
  }, []);

  const removeCompare = useCallback((id) => {
    setSelected((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCompare = useCallback(() => setSelected([]), []);

  const value = useMemo(
    () => ({
      selected,
      count: selected.length,
      max: MAX_COMPARE,
      hydrated,
      isSelected,
      toggleCompare,
      removeCompare,
      clearCompare,
    }),
    [
      selected,
      hydrated,
      isSelected,
      toggleCompare,
      removeCompare,
      clearCompare,
    ],
  );

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within CompareProvider");
  }
  return context;
}
