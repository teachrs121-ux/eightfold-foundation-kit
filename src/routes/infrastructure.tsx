import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/infrastructure")({
  head: () => ({
    meta: pageMetadata(
      "Infrastructure | LATIYAL",
      "Information about LATIYAL's manufacturing infrastructure will be added here.",
    ),
  }),
  component: InfrastructurePage,
});

function InfrastructurePage() {
  return (
    <RoutePlaceholder
      title="Infrastructure"
      summary="Infrastructure information will be added here."
    />
  );
}