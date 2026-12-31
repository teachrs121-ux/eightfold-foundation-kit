import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/global-presence")({
  head: () => ({
    meta: pageMetadata(
      "Global Presence | LATIYAL",
      "Information about LATIYAL's global presence will be added here.",
    ),
  }),
  component: GlobalPresencePage,
});

function GlobalPresencePage() {
  return (
    <RoutePlaceholder
      title="Global Presence"
      summary="Global presence information will be added here."
    />
  );
}