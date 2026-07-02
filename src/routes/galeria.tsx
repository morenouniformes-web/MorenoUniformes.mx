import { createFileRoute } from "@tanstack/react-router";
import { CTASection } from "@/components/site/CTASection";
import heroChef from "@/assets/hero-chef.jpg";
import lineaIndustria from "@/assets/linea-industria.jpg";
import lineaSeguridad from "@/assets/linea-seguridad.jpg";
import lineaCorporativo from "@/assets/linea-corporativo.jpg";
import lineaRestaurantes from "@/assets/linea-restaurantes.jpg";
import bordado from "@/assets/bordado.jpg";
import dtf from "@/assets/dtf.jpg";
import heroMain from "@/assets/hero-main.jpg";

export const Route = createFileRoute("/galeria")({
  head: () => ({
    meta: [
      { title: "Galería de trabajos — Moreno Uniformes" },
      { name: "description", content: "Una selección de uniformes y personalizaciones realizadas para empresas en México." },
      { property: "og:title", content: "Galería — Moreno Uniformes" },
      { property: "og:description", content: "Trabajos realizados en bordado, estampado y uniformes empresariales." },
      { property: "og:image", content: heroChef },
    ],
  }),
  component: Galeria,
});

const ITEMS = [
  { src: heroChef, label: "Filipina bordada", tag: "Restaurantes", h: "tall" },
  { src: lineaIndustria, label: "Overol industrial", tag: "Industria", h: "tall" },
  { src: bordado, label: "Bordado computarizado", tag: "Personalización", h: "short" },
  { src: lineaSeguridad, label: "Uniforme operativo", tag: "Seguridad", h: "tall" },
  { src: lineaCorporativo, label: "Polo corporativo", tag: "Corporativo", h: "short" },
  { src: dtf, label: "Estampado DTF", tag: "Personalización", h: "short" },
  { src: lineaRestaurantes, label: "Brigada de cocina", tag: "Restaurantes", h: "tall" },
  { src: heroMain, label: "Soluciones multi-vertical", tag: "Editorial", h: "short" },
] as const;

function Galeria() {
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-eyebrow text-teal-deep">Galería</p>
          <h1 className="mt-6 text-display-lg max-w-3xl">Trabajos que vestimos para empresas en México.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {ITEMS.map((it, i) => (
            <figure
              key={i}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-soft transition-shadow hover:shadow-elegant"
            >
              <img
                src={it.src}
                alt={it.label}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] ${
                  it.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent p-5 text-cream opacity-0 transition-opacity group-hover:opacity-100">
                <div>
                  <p className="text-eyebrow text-brass">{it.tag}</p>
                  <p className="mt-1 font-display text-xl">{it.label}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <CTASection title="¿Te imaginas a tu equipo aquí?" subtitle="Cuéntanos tu proyecto y suma tu marca a nuestra galería." />
    </>
  );
}
