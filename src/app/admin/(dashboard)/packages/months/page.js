"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function MonthWisePage() {
  return (
    <DefinitionManager
      type="month"
      title="Month Wise Umrah"
      description="Manage travel months (January–December + All Year) for package filtering."
      fieldsHint="All UI calendar months are imported. Value should be 01–12 or all."
      extraFields={[
        { key: "short", label: "Short label" },
        { key: "fromPrice", label: "From price", inputType: "number" },
        { key: "image", label: "Image path" },
      ]}
    />
  );
}
