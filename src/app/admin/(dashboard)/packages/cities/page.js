"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function CityWisePage() {
  return (
    <DefinitionManager
      type="city"
      title="City Wise Umrah"
      description="Manage departure cities (Islamabad, Lahore, Karachi, …). Only name, sort order and image."
    />
  );
}
