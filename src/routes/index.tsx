import { createFileRoute, Link } from "@tanstack/react-router";
import heroMain from "@/assets/hero-main.jpg";
import heroChef from "@/assets/hero-chef.jpg";
import lineaIndustria from "@/assets/linea-industria.jpg";
import lineaSeguridad from "@/assets/linea-seguridad.jpg";
import lineaCorporativo from "@/assets/linea-corporativo.jpg";
import lineaRestaurantes from "@/assets/linea-restaurantes.jpg";
import bordado from "@/assets/bordado.jpg";
import dtf from "@/assets/dtf.jpg";
import { SectionHeader } from "@/components/site/SectionHeader";
import { CTASection } from "@/components/site/CTASection";
import {
  ArrowUpRight,
  Award,
  Clock,
  Headphones,
  Layers,
  ScissorsLineDashed,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Moreno Uniformes — Vestimos la imagen profesional de tu empresa" },
      {
        name: "description",
        content:
          "Uniformes empresariales, industriales, escolares y corporativos con bordado computarizado y estampado DTF en México. Solicita tu cotización.",
      },
      { property: "og:title", content: "Moreno Uniformes — Líderes en uniformes empresariales" },
      {
        property: "og:description",
        content:
          "Fabricación y personalización de uniformes con bordado computarizado y estampado DTF.",
      },
      { property: "og:image", content: heroMain },
      { name: "twitter:image", content: heroMain },
    ],
  }),
  component: Home,
});

const LINEAS = [
  { num: "01", name: "Restaurantes", note: "Filipinas, mandiles, cocina y meseros", img: lineaRestaurantes, to: "/lineas" },
  { num: "02", name: "Industria & Gasolineras", note: "Overoles, reflejantes y seguridad", img: lineaIndustria, to: "/lineas" },
  { num: "03", name: "Seguridad", note: "Tácticos, comando y operativos", img: lineaSeguridad, to: "/lineas" },
  { num: "04", name: "Corporativo & Escolar", note: "Polos, camisas y administrativos", img: lineaCorporativo, to: "/lineas" },
] as const;

const STATS = [
  { value: "+100", label: "Empresas atendidas" },
  { value: "+1,000", label: "Uniformes entregados" },
  { value: "100%", label: "Calidad garantizada" },
  { value: "24h", label: "Respuesta a cotizaciones" },
] as const;

const VALUES = [
  { icon: Award, title: "Calidad premium", text: "Telas seleccionadas, costuras reforzadas y acabados de fábrica." },
  { icon: Headphones, title: "Atención personalizada", text: "Asesoría directa para definir telas, colores y personalización." },
  { icon: ScissorsLineDashed, title: "Bordado profesional", text: "Bordado computarizado de logotipos, escudos y nombres." },
  { icon: Sparkles, title: "Estampado DTF", text: "Diseños a todo color con durabilidad y resolución superior." },
  { icon: Clock, title: "Entregas puntuales", text: "Producción planeada con tiempos acordados desde la cotización." },
  { icon: ShieldCheck, title: "Soluciones empresariales", text: "Programas de uniformes a medida para crecer con tu operación." },
  { icon: Layers, title: "Amplio catálogo", text: "Cuatro líneas de negocio cubriendo cada vertical industrial." },
] as const;

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Intro />
      <LineasSection />
      <Personalizacion />
      <Stats />
      <ValueGrid />
      <CTASection
        title="Cotiza el uniforme que tu marca merece."
        subtitle="Cuéntanos sobre tu empresa, número de prendas y personalización. Te respondemos en menos de 24 horas con una propuesta clara."
        eyebrow="Listos para empezar"
      />
    </>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <img
        src={heroMain}
        alt="Equipo de profesionales con uniformes Moreno Uniformes"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.18 0.02 230 / 0.3) 0%, oklch(0.18 0.02 230 / 0.55) 50%, oklch(0.18 0.02 230 / 0.95) 100%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 sm:px-8 lg:pb-24 lg:pt-40">
        <div className="reveal-soft max-w-4xl">
          <p className="text-eyebrow text-brass">Uniformes empresariales · México</p>
          <h1 className="reveal mt-6 text-display-xl text-cream">
            Vestimos la imagen <em className="font-display italic text-teal-soft">profesional</em> de tu empresa.
          </h1>
          <p className="reveal mt-8 max-w-2xl text-base leading-relaxed text-cream/75 sm:text-lg" style={{ animationDelay: "120ms" }}>
            Uniformes empresariales, industriales, escolares y corporativos con bordado computarizado
            y estampado DTF de alta calidad. Fabricamos prendas que proyectan tu marca.
          </p>
          <div className="reveal mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "240ms" }}>
            <Link
              to="/contacto"
              className="group inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
            >
              Solicitar cotización
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/lineas"
              className="inline-flex items-center gap-3 rounded-full border border-cream/25 px-6 py-3.5 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream/5"
            >
              Conocer nuestras líneas
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 right-6 hidden flex-col items-center gap-3 text-cream/60 md:flex">
        <span className="text-eyebrow [writing-mode:vertical-rl]">Scroll</span>
        <span className="h-12 w-px animate-float bg-cream/40" />
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    "Hoteles",
    "Restaurantes",
    "Gasolineras",
    "Hospitales",
    "Escuelas",
    "Industria",
    "Seguridad privada",
    "Cadenas corporativas",
    "Talleres",
    "Logística",
  ];
  return (
    <div className="surface-cream-warm overflow-hidden border-y border-border py-6">
      <div className="flex w-max marquee gap-12 whitespace-nowrap">
        {[...items, ...items].map((it, i) => (
          <div key={i} className="flex items-center gap-12">
            <span className="font-display text-2xl text-foreground/70">{it}</span>
            <span className="h-1 w-1 rounded-full bg-foreground/30" aria-hidden />
          </div>
        ))}
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader
            eyebrow="Quiénes somos"
            title="Más que uniformes, una declaración de marca."
            description="Moreno Uniformes es una empresa mexicana especializada en la fabricación, venta y personalización de uniformes para empresas, industrias e instituciones. Ayudamos a las marcas a proyectar profesionalismo a través de prendas de alta calidad."
          />
          <Link
            to="/nosotros"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-deep underline-offset-4 hover:underline"
          >
            Conoce nuestra historia <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-2xl shadow-elegant">
            <img src={heroChef} alt="Chef con filipina bordada" loading="lazy" width={1920} height={1280} className="aspect-[4/5] w-full object-cover" />
          </div>
          <div className="absolute -bottom-6 -left-6 w-48 rounded-xl bg-card p-5 shadow-lift sm:-bottom-10 sm:-left-10 sm:w-60">
            <p className="text-eyebrow text-teal-deep">Desde la primera prenda</p>
            <p className="mt-2 font-display text-2xl leading-tight">Calidad sin compromisos.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function LineasSection() {
  return (
    <section className="surface-cream-warm border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Líneas de negocio"
            title="Cuatro mundos. Una sola exigencia: calidad."
          />
          <Link
            to="/lineas"
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-teal-deep"
          >
            Ver todas <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {LINEAS.map((l) => (
            <Link
              key={l.num}
              to={l.to}
              className="group relative isolate block overflow-hidden rounded-3xl bg-ink text-cream shadow-soft"
            >
              <img
                src={l.img}
                alt={l.name}
                loading="lazy"
                width={1280}
                height={1600}
                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(180deg, transparent 30%, oklch(0.18 0.02 230 / 0.85) 100%)" }}
                aria-hidden
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <div className="min-w-0">
                  <p className="text-eyebrow text-brass">{l.num} · Línea</p>
                  <h3 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{l.name}</h3>
                  <p className="mt-2 text-sm text-cream/75">{l.note}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-all group-hover:bg-cream group-hover:text-ink">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function Personalizacion() {
  return (
    <section className="surface-ink relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-eyebrow text-brass">Personalización</p>
            <h2 className="mt-6 text-display-lg text-cream">
              Bordado <em className="font-display italic text-teal-soft">computarizado</em> & estampado DTF.
            </h2>
            <p className="mt-6 max-w-xl text-cream/70">
              Cada prenda puede llevar la identidad de tu marca con la precisión de un taller
              profesional: logotipos a color, nombres, puestos, escudos y diseños completos.
            </p>
            <ul className="mt-8 space-y-4 text-cream/85">
              {[
                "Bordado de logotipos en hilos de alta calidad",
                "Estampado DTF a todo color con tacto suave",
                "Nombres y puestos individualizados",
                "Bordado de escudos institucionales",
              ].map((it) => (
                <li key={it} className="flex items-start gap-3 border-t border-cream/10 pt-4">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brass" aria-hidden />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/bordados-estampados"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink"
            >
              Conoce el servicio <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid gap-4">
            <div className="overflow-hidden rounded-2xl">
              <img src={bordado} alt="Máquina de bordado computarizado" loading="lazy" width={1600} height={1200} className="aspect-[5/4] w-full object-cover" />
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img src={dtf} alt="Estampado DTF en proceso" loading="lazy" width={1600} height={1200} className="aspect-[5/4] w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-y border-border surface-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {STATS.map((s) => (
            <div key={s.label} className="py-10 first:pt-12 last:pb-12 md:px-8 md:py-14">
              <p className="font-display text-5xl text-foreground sm:text-6xl">{s.value}</p>
              <p className="mt-3 text-eyebrow text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-36">
      <SectionHeader
        eyebrow="¿Por qué Moreno?"
        title="Estándares que se notan en cada prenda."
        description="Nuestra propuesta de valor está construida sobre siete pilares que aplicamos en cada cotización, cada bordado y cada entrega."
      />
      <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.title} className="group bg-background p-8 transition-colors hover:bg-secondary">
            <v.icon className="text-teal-deep" size={28} strokeWidth={1.5} />
            <h3 className="mt-6 font-display text-2xl text-foreground">{v.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
