"use client";

import DefinitionManager from "@/components/admin/DefinitionManager";

export default function StarWisePage() {
  return (
    <DefinitionManager
      type="star"
      title="Star Wise Umrah"
      description="Manage hotel/star categories used when creating packages (1–5 Star, Luxury, etc.)."
      fieldsHint="These options appear in the Hotel / Star category dropdown on Add Package."
      extraFields={[{ key: "image", label: "Image path" }, { key: "tagline", label: "Tagline" }]}
    />
  );
}
