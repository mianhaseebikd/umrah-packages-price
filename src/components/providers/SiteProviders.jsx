"use client";

import { CompareProvider } from "@/context/CompareContext";
import CompareBar from "@/components/home/CompareBar";

export default function SiteProviders({ children }) {
  return (
    <CompareProvider>
      {children}
      <CompareBar />
    </CompareProvider>
  );
}
