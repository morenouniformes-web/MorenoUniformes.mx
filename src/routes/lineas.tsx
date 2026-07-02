import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CTASection } from "@/components/site/CTASection";
import lineaRestaurantes from "@/assets/linea-restaurantes.jpg";
import lineaIndustria from "@/assets/linea-industria.jpg";
import lineaSeguridad from "@/assets/linea-seguridad.jpg";
import lineaCorporativo from "@/assets/linea-corporativo.jpg";
import { CATEGORIES, productsByCategory, type CategoryId } from "@/lib/catalog";
import { ArrowUpRight } from "lucide-react";

const IMAGES: Record<CategoryId, string> = {
  restaurantes: lineaRestaurantes,
  industria: lineaIndustria,
  seguridad: lineaSeguridad,
  corporativo: lineaCorporativo,
};

export const Route = createFileRoute("/lineas")({
  head: () => ({
    meta: [
      { title: "Líneas de negocio — Moreno Uniformes" },
      { name: "description", content: "Restaurantes, industria, seguridad y corporativo: cuatro líneas con uniformes a medida." },
      { property: "og:title", content: "Líneas de negocio — Moreno Uniformes" },
      { property: "og:description", content: "Cuatro líneas especializadas en uniformes empresariales." },
      { property: "og:image", content: lineaRestaurantes },
    ],
  }),
  component: Lineas,
});

function Lineas() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-eyebrow text-teal-deep">Líneas de negocio</p>
          <h1 className="mt-6 text-display-lg max-w-4xl">
            Cuatro verticales. Una misma obsesión por la calidad.
          </h1>
        </div>
      </section>

      {CATEGORIES.map((cat, idx) => {
        const reverse = idx % 2 === 1;
        const items = productsByCategory(cat.id);
        return (
          <section key={cat.id} id={cat.id} className={`${idx % 2 === 1 ? "surface-cream-warm" : ""} border-b border-border`}>
            <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
              <div className={`grid items-start gap-14 lg:grid-cols-2 lg:gap-20 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="overflow-hidden rounded-3xl shadow-elegant">
                  <img src={IMAGES[cat.id]} alt={cat.name} loading="lazy" width={1280} height={1600} className="aspect-[4/5] w-full object-cover" />
                </div>
                <div className="lg:sticky lg:top-32">
                  <p className="font-display text-6xl text-teal-deep/30">{cat.accent}</p>
                  <p className="text-eyebrow mt-2 text-teal-deep">{cat.short}</p>
                  <h2 className="mt-4 text-display-md">{cat.name}</h2>
                  <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{cat.description}</p>

                  <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
                    {items.map((p) => (
                      <li key={p.id} className="bg-background px-5 py-4">
                        <p className="font-medium text-foreground">{p.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-1">{p.description}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap gap-3">
                    <Link to="/contacto" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream">
                      Cotizar esta línea <ArrowUpRight size={14} />
                    </Link>
                    <Link to="/catalogo" hash={cat.id} className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary">
                      Ver productos
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <CTASection title="¿Necesitas combinar varias líneas?" subtitle="Diseñamos programas integrales para empresas con varias áreas operativas." />
    </>
  );
}
