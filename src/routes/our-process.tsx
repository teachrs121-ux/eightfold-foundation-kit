import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/our-process")({
  head: () => ({
    meta: pageMetadata("Our Process | LATIYAL", "Information about LATIYAL's process will be added here."),
  }),
  component: OurProcessPage,
});

function OurProcessPage() {
  return (
    <RoutePlaceholder title="Our Process" summary="Process information will be added here." />
  );
}