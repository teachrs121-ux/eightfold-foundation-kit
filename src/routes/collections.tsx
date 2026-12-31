import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: pageMetadata(
      "Collections | LATIYAL",
      "Information about LATIYAL collections will be added here.",
    ),
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <RoutePlaceholder
      title="Collections"
      summary="Collection information will be added here."
    />
  );
}