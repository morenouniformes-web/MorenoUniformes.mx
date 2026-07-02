import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CTASection } from "@/components/site/CTASection";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Preguntas frecuentes — Moreno Uniformes" },
      { name: "description", content: "Respondemos las dudas más comunes sobre cotizaciones, tiempos de entrega, personalización y mínimos de pedido." },
      { property: "og:title", content: "FAQ — Moreno Uniformes" },
      { property: "og:description", content: "Tiempos, mínimos, telas y personalización." },
    ],
  }),
  component: FAQ,
});

const QUESTIONS = [
  { q: "¿Cuál es el mínimo de pedido?", a: "Trabajamos desde 10 piezas para mantener costos accesibles y calidad. Para personalizaciones especiales podemos ajustar el mínimo según el proyecto." },
  { q: "¿Cuánto tardan en entregar?", a: "Los tiempos varían según el volumen y el tipo de personalización. Una vez aprobada la cotización y la prueba, el promedio es de 10 a 20 días hábiles." },
  { q: "¿Qué necesito para cotizar?", a: "Nos basta con saber la cantidad, las tallas aproximadas, el tipo de uniforme y si requiere bordado o estampado. Si tienes tu logo, envíalo en vectorial o alta resolución." },
  { q: "¿Hacen envíos a toda la República?", a: "Sí. Coordinamos envíos a todo México con paqueterías certificadas. Para volúmenes grandes ofrecemos opciones de logística dedicada." },
  { q: "¿Qué telas usan?", a: "Trabajamos con telas industriales, gabardinas, oxford, piqué, dril, ripstop y telas técnicas según la línea. Te asesoramos para elegir la más adecuada." },
  { q: "¿Puedo ver una muestra antes de producir?", a: "Sí. Para pedidos grandes producimos una prenda muestra con tu personalización para que apruebes antes de lanzar la producción completa." },
  { q: "¿Manejan tallas extra y a medida?", a: "Sí. Producimos desde talla CH hasta 5XL, y para casos especiales podemos confeccionar a medida." },
  { q: "¿Cuál es la diferencia entre bordado y DTF?", a: "El bordado es la opción más durable y elegante para logotipos sólidos. El DTF es ideal para diseños con muchos colores, degradados o detalles fotográficos." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-eyebrow text-teal-deep">Preguntas frecuentes</p>
          <h1 className="mt-6 text-display-lg max-w-3xl">Todo lo que necesitas saber antes de cotizar.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 lg:py-28">
        <ul className="divide-y divide-border border-y border-border">
          {QUESTIONS.map((qa, i) => {
            const isOpen = open === i;
            return (
              <li key={qa.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-xl text-foreground sm:text-2xl">{qa.q}</span>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-foreground/70 transition-transform ${isOpen ? "rotate-45 bg-ink text-cream border-ink" : ""}`}>
                    <Plus size={16} />
                  </span>
                </button>
                <div className={`grid overflow-hidden transition-all duration-500 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0">
                    <p className="max-w-2xl text-muted-foreground">{qa.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <CTASection title="¿Tu pregunta no está aquí?" subtitle="Escríbenos por WhatsApp o llena el formulario y te respondemos personalmente." />
    </>
  );
}
