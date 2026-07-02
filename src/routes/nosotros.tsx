import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CTASection } from "@/components/site/CTASection";
import heroChef from "@/assets/hero-chef.jpg";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros — Moreno Uniformes" },
      {
        name: "description",
        content:
          "Conoce a Moreno Uniformes: una empresa mexicana especializada en uniformes empresariales con bordado y estampado profesional.",
      },
      { property: "og:title", content: "Nosotros — Moreno Uniformes" },
      { property: "og:description", content: "Historia, filosofía y compromiso con la calidad." },
      { property: "og:image", content: heroChef },
    ],
  }),
  component: Nosotros,
});

const PILARES = [
  { num: "01", title: "Calidad premium", text: "Telas de proveedores certificados, costuras reforzadas y revisiones por prenda." },
  { num: "02", title: "Personalización profesional", text: "Bordado y DTF de nivel taller para reproducir tu marca con fidelidad." },
  { num: "03", title: "Atención humana", text: "Asesoría directa para entender el contexto operativo de cada cliente." },
  { num: "04", title: "Cumplimiento", text: "Tiempos comprometidos en la cotización: si lo decimos, lo entregamos." },
];

function Nosotros() {
  return (
    <>
      <section className="surface-ink relative overflow-hidden">
        <div className="mx-auto grid min-h-[60vh] max-w-7xl items-end px-5 py-24 sm:px-8 lg:py-36">
          <div className="max-w-3xl">
            <p className="text-eyebrow text-brass">Nosotros</p>
            <h1 className="mt-6 text-display-xl text-cream">
              Una empresa mexicana que viste la <em className="italic text-teal-soft">imagen</em> de las empresas mexicanas.
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeader
              eyebrow="Filosofía"
              title="Vestir bien a un equipo es invertir en tu marca."
            />
          </div>
          <div className="space-y-6 text-base leading-relaxed text-foreground/85 sm:text-lg">
            <p>
              En Moreno Uniformes creemos que un uniforme es mucho más que ropa de trabajo: es la
              primera impresión que tu empresa proyecta cada día, en cada interacción con clientes
              y colaboradores.
            </p>
            <p>
              Por eso fabricamos prendas pensadas para durar, personalizadas con bordado
              computarizado y estampado DTF a la altura de marcas que exigen consistencia. Desde
              una pequeña cafetería hasta una operación industrial, cada cliente recibe la misma
              calidad y la misma atención personal.
            </p>
            <p>
              Hoy atendemos a más de 100 empresas en México con cuatro líneas especializadas:
              restaurantes, industria, seguridad y corporativo/escolar.
            </p>
          </div>
        </div>
      </section>

      <section className="surface-cream-warm border-y border-border">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
          <SectionHeader eyebrow="Nuestros pilares" title="Cuatro principios, una sola promesa." />
          <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2">
            {PILARES.map((p) => (
              <div key={p.num} className="bg-background p-8 sm:p-10">
                <p className="font-display text-4xl text-teal-deep">{p.num}</p>
                <h3 className="mt-4 font-display text-2xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Hablemos del uniforme de tu equipo." subtitle="Te asesoramos en telas, colores y personalización. Sin compromiso." />
    </>
  );
}
