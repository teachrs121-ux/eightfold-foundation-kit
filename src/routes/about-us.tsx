import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/about-us")({
  head: () => ({
    meta: pageMetadata("About Us | LATIYAL", "Information about LATIYAL will be added here."),
  }),
  component: AboutUsPage,
});

function AboutUsPage() {
  return <RoutePlaceholder title="About Us" summary="Information about LATIYAL will be added here." />;
}