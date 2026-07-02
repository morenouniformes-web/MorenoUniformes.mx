import { createFileRoute } from "@tanstack/react-router";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CTASection } from "@/components/site/CTASection";
import bordado from "@/assets/bordado.jpg";
import dtf from "@/assets/dtf.jpg";
import { Check } from "lucide-react";

export const Route = createFileRoute("/bordados-estampados")({
  head: () => ({
    meta: [
      { title: "Bordado computarizado y estampado DTF — Moreno Uniformes" },
      { name: "description", content: "Bordado computarizado de logotipos, escudos y nombres. Estampado DTF a todo color con durabilidad y resolución superior." },
      { property: "og:title", content: "Bordado & DTF — Moreno Uniformes" },
      { property: "og:description", content: "Personalización profesional para cualquier prenda." },
      { property: "og:image", content: bordado },
    ],
  }),
  component: Bordados,
});

const BORDADO_FEATURES = [
  "Máquinas multicabezal con 15+ hilos por diseño",
  "Reproducción precisa de logotipos corporativos",
  "Bordado de escudos institucionales y militares",
  "Nombres y puestos individualizados",
  "Hilos de algodón premium y poliéster anti-decoloración",
];

const DTF_FEATURES = [
  "Diseños a todo color sin límite de tonos",
  "Resolución fotográfica con detalle fino",
  "Tacto suave que no agrieta con el lavado",
  "Aplicable en algodón, poliéster y mezclas",
  "Ideal para playeras, sudaderas, gorras y bolsas",
];

function Bordados() {
  return (
    <>
      <section className="surface-ink relative overflow-hidden">
        <img src={bordado} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/75 to-ink" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-40">
          <p className="text-eyebrow text-brass">Servicios de personalización</p>
          <h1 className="mt-6 text-display-xl text-cream max-w-4xl">
            Donde tu marca <em className="italic text-teal-soft">se cose</em> y <em className="italic text-teal-soft">se imprime</em> con precisión.
          </h1>
          <p className="mt-8 max-w-2xl text-cream/75 sm:text-lg">
            Combinamos dos técnicas profesionales para que cada prenda lleve tu identidad con la calidad
            que mereces: bordado computarizado para logos sólidos y estampado DTF para diseños complejos.
          </p>
        </div>
      </section>

      <ServiceBlock
        eyebrow="Servicio 01"
        title="Bordado computarizado"
        text="La técnica más duradera y prestigiosa para llevar tu logotipo a cualquier prenda. Operamos máquinas multicabezal industriales que reproducen tus diseños hilo por hilo."
        features={BORDADO_FEATURES}
        image={bordado}
      />

      <ServiceBlock
        eyebrow="Servicio 02"
        title="Estampado DTF"
        text="Direct-To-Film: la tecnología más avanzada para diseños a todo color. Imprimimos sobre un film especial y lo transferimos con calor para resultados nítidos y duraderos."
        features={DTF_FEATURES}
        image={dtf}
        reverse
      />

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
          <SectionHeader eyebrow="Personalizamos" title="Cualquier prenda. Cualquier diseño." description="Trabajamos con tu archivo vectorial o lo digitalizamos profesionalmente. Te enviamos pruebas antes de producir." />
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-4">
            {["Logotipos corporativos", "Escudos institucionales", "Nombres y puestos", "Diseños a color"].map((t) => (
              <div key={t} className="bg-background p-8">
                <p className="font-display text-2xl text-foreground">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection title="Envíanos tu logo y cotizamos tu personalización." subtitle="Recibimos archivos vectoriales, imágenes o referencias. Te enviamos prueba previa antes de producir." />
    </>
  );
}

function ServiceBlock({
  eyebrow,
  title,
  text,
  features,
  image,
  reverse,
}: {
  eyebrow: string;
  title: string;
  text: string;
  features: string[];
  image: string;
  reverse?: boolean;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className={`grid items-center gap-14 lg:grid-cols-2 lg:gap-20 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="overflow-hidden rounded-3xl shadow-elegant">
          <img src={image} alt={title} loading="lazy" width={1600} height={1200} className="aspect-[5/4] w-full object-cover" />
        </div>
        <div>
          <p className="text-eyebrow text-teal-deep">{eyebrow}</p>
          <h2 className="mt-4 text-display-md">{title}</h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>
          <ul className="mt-8 space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-foreground/85">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-teal-deep/10 text-teal-deep">
                  <Check size={12} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
