"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function DurationWisePage() {
  return (
    <DefinitionManager
      type="duration"
      title="Duration Wise Umrah"
      description="Manage trip lengths (3 Days, 7 Days, 10 Days, …) used across packages."
      fieldsHint="Imported from site duration cards. Add or edit freely — package form uses these values."
      extraFields={[
        { key: "days", label: "Days", inputType: "number" },
        { key: "fromPrice", label: "From price", inputType: "number" },
        { key: "tagline", label: "Tagline" },
        { key: "image", label: "Image path" },
      ]}
    />
  );
}
