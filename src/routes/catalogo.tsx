import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CTASection } from "@/components/site/CTASection";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/lib/catalog";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/catalogo")({
  head: () => ({
    meta: [
      { title: "Catálogo de productos — Moreno Uniformes" },
      { name: "description", content: "Explora nuestro catálogo de uniformes por categoría: restaurantes, industria, seguridad y corporativo." },
      { property: "og:title", content: "Catálogo — Moreno Uniformes" },
      { property: "og:description", content: "Catálogo completo de uniformes empresariales con personalización." },
    ],
  }),
  component: Catalogo,
});

type Filter = "all" | CategoryId;

function Catalogo() {
  const [filter, setFilter] = useState<Filter>("all");
  const products = filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-eyebrow text-teal-deep">Catálogo</p>
          <h1 className="mt-6 text-display-lg max-w-4xl">Una prenda para cada operación.</h1>
          <p className="mt-6 max-w-2xl text-muted-foreground sm:text-lg">
            Cada producto puede personalizarse con bordado computarizado, estampado DTF, colores
            corporativos y tallas a medida. Solicita una cotización en un clic.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        {/* Filters */}
        <div className="sticky top-16 z-20 -mx-5 mb-12 flex gap-2 overflow-x-auto border-y border-border bg-background/85 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 md:top-20">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            Todos <span className="ml-1.5 text-xs text-muted-foreground">{PRODUCTS.length}</span>
          </FilterChip>
          {CATEGORIES.map((c) => {
            const count = PRODUCTS.filter((p) => p.category === c.id).length;
            return (
              <FilterChip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}>
                {c.name} <span className="ml-1.5 text-xs opacity-70">{count}</span>
              </FilterChip>
            );
          })}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => {
            const cat = CATEGORIES.find((c) => c.id === p.category)!;
            return (
              <article key={p.id} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:shadow-elegant">
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  {/* Decorative graphic placeholder per product */}
                  <ProductGraphic name={p.name} />
                  <span className="absolute left-4 top-4 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground/80 backdrop-blur">
                    {cat.name}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl leading-tight">{p.name}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{p.description}</p>
                  <dl className="mt-5 space-y-2 text-xs">
                    <div className="flex gap-2">
                      <dt className="font-semibold text-foreground/70">Colores:</dt>
                      <dd className="text-muted-foreground">{p.colors.join(", ")}</dd>
                    </div>
                    {p.customization.length > 0 && (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-foreground/70">Personalización:</dt>
                        <dd className="text-muted-foreground">{p.customization.join(", ")}</dd>
                      </div>
                    )}
                  </dl>
                  <Link
                    to="/contacto"
                    search={{ producto: p.name }}
                    className="mt-6 inline-flex items-center justify-between gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream transition-all hover:bg-teal-deep"
                  >
                    Solicitar cotización
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection title="¿No encuentras un producto específico?" subtitle="Fabricamos a medida. Cuéntanos qué necesitas y armamos una propuesta." />
    </>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
        active ? "border-ink bg-ink text-cream" : "border-border bg-background text-foreground/75 hover:bg-secondary"
      }`}
    >
      {children}
    </button>
  );
}

/** Simple thematic graphic for products without photo */
function ProductGraphic({ name }: { name: string }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-secondary to-cream-warm">
      <span className="px-6 text-center font-display text-3xl text-teal-deep/30">{name}</span>
      <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(60% 50% at 50% 100%, oklch(0.52 0.08 210 / 0.25) 0%, transparent 70%)" }} />
    </div>
  );
}
