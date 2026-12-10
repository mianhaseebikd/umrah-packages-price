"use client";

import { createContext, useContext, useMemo, useState } from "react";

const MonthFilterContext = createContext(null);

export function MonthFilterProvider({ children }) {
  const [month, setMonth] = useState("all");

  const value = useMemo(
    () => ({
      month,
      setMonth,
    }),
    [month],
  );

  return (
    <MonthFilterContext.Provider value={value}>
      {children}
    </MonthFilterContext.Provider>
  );
}

export function useMonthFilter() {
  const context = useContext(MonthFilterContext);
  if (!context) {
    throw new Error("useMonthFilter must be used within MonthFilterProvider");
  }
  return context;
}
