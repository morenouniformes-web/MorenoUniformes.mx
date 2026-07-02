import { Link } from "@tanstack/react-router";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
};

/**
 * Final-page CTA block. Premium ink surface.
 */
export function CTASection({
  eyebrow = "Tu próximo proyecto",
  title,
  subtitle,
  primary = { label: "Solicitar cotización", to: "/contacto" },
  secondary = { label: "Ver líneas de negocio", to: "/lineas" },
}: Props) {
  return (
    <section className="surface-ink relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 0%, oklch(0.32 0.05 215 / 0.6) 0%, transparent 70%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-5 py-24 text-center sm:px-8 lg:py-36">
        <p className="text-eyebrow text-brass">{eyebrow}</p>
        <h2 className="mt-6 text-display-lg text-cream">{title}</h2>
        {subtitle ? (
          <p className="mx-auto mt-6 max-w-2xl text-base text-cream/70 sm:text-lg">{subtitle}</p>
        ) : null}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={primary.to}
            className="group inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.02]"
          >
            {primary.label}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
          </Link>
          <Link
            to={secondary.to}
            className="inline-flex items-center gap-3 rounded-full border border-cream/20 px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream/5"
          >
            {secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
