import { Container } from "@/components/common/Container";

type RoutePlaceholderProps = {
  title: string;
  summary: string;
};

export function RoutePlaceholder({ title, summary }: RoutePlaceholderProps) {
  return (
    <Container className="py-20 sm:py-28">
      <section className="max-w-3xl" aria-labelledby="page-title">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-forest">
          LATIYAL
        </p>
        <h1
          id="page-title"
          className="font-display text-5xl font-medium leading-[1.05] text-walnut sm:text-6xl"
        >
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">{summary}</p>
        <div className="mt-12 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">
            Detailed page content will be developed here.
          </p>
        </div>
      </section>
    </Container>
  );
}