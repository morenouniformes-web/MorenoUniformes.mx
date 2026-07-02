import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { Mail, MapPin, Phone, ArrowUpRight, Check } from "lucide-react";

const WA_NUMBER = "5217711951834";

const schema = z.object({
  nombre: z.string().trim().min(2, "Tu nombre").max(80),
  empresa: z.string().trim().max(100).optional().or(z.literal("")),
  email: z.string().trim().email("Correo inválido").max(160),
  telefono: z.string().trim().min(7, "Teléfono inválido").max(20),
  linea: z.string().min(1, "Selecciona una línea"),
  cantidad: z.string().max(20).optional().or(z.literal("")),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más").max(1000),
});

const searchSchema = z.object({
  producto: z.string().optional(),
});

export const Route = createFileRoute("/contacto")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Contacto y cotización — Moreno Uniformes" },
      { name: "description", content: "Solicita tu cotización de uniformes empresariales. Atención por formulario, WhatsApp, correo y teléfono." },
      { property: "og:title", content: "Contacto — Moreno Uniformes" },
      { property: "og:description", content: "Cotiza tus uniformes con bordado o estampado profesional." },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const { producto } = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd) as Record<string, string>;
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        errs[i.path.join(".")] = i.message;
      });
      setErrors(errs);
      return;
    }
    setErrors({});
    const text = encodeURIComponent(
      `Hola Moreno Uniformes, soy ${parsed.data.nombre}` +
        (parsed.data.empresa ? ` de ${parsed.data.empresa}` : "") +
        `.\nLínea: ${parsed.data.linea}` +
        (parsed.data.cantidad ? `\nCantidad aprox: ${parsed.data.cantidad}` : "") +
        `\n\n${parsed.data.mensaje}\n\nContacto: ${parsed.data.email} · ${parsed.data.telefono}`
    );
    window.open(`https://wa.me/${WA_NUMBER}?text=${text}`, "_blank");
    setSent(true);
  }

  return (
    <>
      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <p className="text-eyebrow text-teal-deep">Contacto</p>
          <h1 className="mt-6 text-display-lg max-w-4xl">
            Hablemos de tu próximo uniforme.
          </h1>
          <p className="mt-6 max-w-2xl text-muted-foreground sm:text-lg">
            Respondemos en menos de 24 horas con una propuesta clara: telas, colores, personalización
            y tiempo de entrega.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <form onSubmit={onSubmit} className="space-y-6 rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nombre" name="nombre" required error={errors.nombre} />
                <Field label="Empresa (opcional)" name="empresa" error={errors.empresa} />
                <Field label="Correo" name="email" type="email" required error={errors.email} />
                <Field label="Teléfono" name="telefono" type="tel" required error={errors.telefono} />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <SelectField
                  label="Línea de interés"
                  name="linea"
                  required
                  error={errors.linea}
                  options={["Restaurantes", "Industria & Gasolineras", "Seguridad", "Corporativo & Escolar", "Bordado / DTF", "Otro"]}
                />
                <Field label="Cantidad aproximada (opcional)" name="cantidad" placeholder="ej. 50 piezas" />
              </div>
              <TextArea
                label="Cuéntanos tu proyecto"
                name="mensaje"
                required
                error={errors.mensaje}
                defaultValue={producto ? `Estoy interesado en cotizar: ${producto}\n` : ""}
              />

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02]"
                >
                  Enviar por WhatsApp <ArrowUpRight size={14} />
                </button>
                {sent && (
                  <span className="inline-flex items-center gap-2 text-sm text-teal-deep">
                    <Check size={16} /> Listo. Abrimos WhatsApp con tu mensaje.
                  </span>
                )}
                <p className="text-xs text-muted-foreground">Al enviar, abrimos WhatsApp con tu cotización lista.</p>
              </div>
            </form>
          </div>

          <aside className="space-y-6">
            <ContactCard icon={Phone} title="WhatsApp" lines={["771 195 1834"]} href={`https://wa.me/${WA_NUMBER}`} />
            <ContactCard icon={Mail} title="Correo" lines={["contacto@morenouniformes.mx"]} href="mailto:contacto@morenouniformes.mx" />
            <ContactCard
              icon={MapPin}
              title="Ubicación"
              lines={["Blvd. Felipe Ángeles, Venta Prieta", "42080 Pachuca de Soto, Hgo, México"]}
              href="https://www.google.com/maps/search/?api=1&query=Blvd.+Felipe+Angeles+Venta+Prieta+42080+Pachuca+de+Soto+Hidalgo"
            />

            <div className="overflow-hidden rounded-3xl border border-border shadow-soft">
              <iframe
                title="Mapa Moreno Uniformes"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-98.7500%2C20.1100%2C-98.7200%2C20.1350&layer=mapnik&marker=20.1220%2C-98.7345"
                className="h-72 w-full"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  error,
  placeholder,
  defaultValue,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
  defaultValue?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-eyebrow text-muted-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground transition-colors focus:border-ring focus:outline-none"
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}

function SelectField({
  label,
  name,
  required,
  error,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-eyebrow text-muted-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground focus:border-ring focus:outline-none"
      >
        <option value="" disabled>
          Selecciona una opción
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}

function TextArea({
  label,
  name,
  required,
  error,
  defaultValue,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  defaultValue?: string;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-eyebrow text-muted-foreground">
        {label}
        {required && <span className="text-destructive"> *</span>}
      </span>
      <textarea
        name={name}
        required={required}
        rows={5}
        defaultValue={defaultValue}
        placeholder="Tipo de uniforme, colores, cantidad, fecha estimada, archivos de logo..."
        className="resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground transition-colors focus:border-ring focus:outline-none"
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}

function ContactCard({
  icon: Icon,
  title,
  lines,
  href,
}: {
  icon: typeof Phone;
  title: string;
  lines: string[];
  href?: string;
}) {
  const Wrapper: React.ElementType = href ? "a" : "div";
  const wrapperProps = href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {};
  return (
    <Wrapper
      {...wrapperProps}
      className="flex items-start gap-5 rounded-3xl border border-border bg-card p-6 shadow-soft transition-all hover:shadow-elegant"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-cream">
        <Icon size={18} />
      </span>
      <div className="min-w-0">
        <p className="text-eyebrow text-muted-foreground">{title}</p>
        {lines.map((l) => (
          <p key={l} className="mt-1 font-display text-xl text-foreground">{l}</p>
        ))}
      </div>
    </Wrapper>
  );
}
