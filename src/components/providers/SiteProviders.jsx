"use client";

import { CompareProvider } from "@/context/CompareContext";

export default function SiteProviders({ children }) {
  return <CompareProvider>{children}</CompareProvider>;
}
