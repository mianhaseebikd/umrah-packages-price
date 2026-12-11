"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function MonthWisePage() {
  return (
    <DefinitionManager
      type="month"
      title="Month Wise Umrah"
      description="Manage travel months (January–December). Only name, sort order and image."
    />
  );
}
