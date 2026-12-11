"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function DurationWisePage() {
  return (
    <DefinitionManager
      type="duration"
      title="Duration Wise Umrah"
      description="Manage duration cards (3–28 Days). Packages are linked from All Packages by matching duration."
    />
  );
}
