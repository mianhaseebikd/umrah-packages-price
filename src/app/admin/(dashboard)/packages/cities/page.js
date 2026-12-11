"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function CityWisePage() {
  return (
    <DefinitionManager
      type="city"
      title="City Wise Umrah"
      description="Manage departure cities (Islamabad, Lahore, Karachi, …) used in packages."
      fieldsHint="All UI city cards are imported. Package form departure city uses these values."
      extraFields={[
        { key: "title", label: "Page title" },
        { key: "image", label: "Image path" },
        { key: "fallbackImage", label: "Fallback image" },
      ]}
    />
  );
}
