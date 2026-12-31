import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    meta: pageMetadata(
      "Contact Us | LATIYAL",
      "LATIYAL contact information will be added here.",
    ),
  }),
  component: ContactUsPage,
});

function ContactUsPage() {
  return (
    <RoutePlaceholder title="Contact Us" summary="Contact details will be added here." />
  );
}