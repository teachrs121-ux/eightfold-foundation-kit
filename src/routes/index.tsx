import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMetadata(
      "LATIYAL | Wooden Furniture & Handicrafts",
      "The LATIYAL home page foundation. Full page content will be added in a later phase.",
    ),
  }),
  component: HomePage,
});

function HomePage() {
  return <RoutePlaceholder title="LATIYAL" summary="Home page content will be added here." />;
}
