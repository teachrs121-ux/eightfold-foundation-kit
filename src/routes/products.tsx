import { createFileRoute } from "@tanstack/react-router";

import { RoutePlaceholder } from "@/components/common/RoutePlaceholder";
import { pageMetadata } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: pageMetadata("Products | LATIYAL", "Product information for LATIYAL will be added here."),
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return <RoutePlaceholder title="Products" summary="Product information will be added here." />;
}