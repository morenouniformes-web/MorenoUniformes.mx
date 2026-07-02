import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";

const WA_NUMBER = "5217711951834";

export function SiteFooter() {
  return (
    <footer className="surface-ink relative overflow-hidden">
      {/* Decorative type */}
      <div className="pointer-events-none absolute -bottom-10 left-0 right-0 select-none text-center font-display text-[22vw] leading-none text-cream/[0.04]">
        Moreno
      </div>

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo variant="light" />
            <p className="mt-6 text-cream/70 leading-relaxed">
              Vestimos la imagen profesional de tu empresa. Fabricación, venta y
              personalización de uniformes con bordado computarizado y estampado DTF en México.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href="https://www.facebook.com/morenouniformes"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook Moreno Uniformes"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:bg-cream hover:text-ink"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://www.instagram.com/morenouniformes"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Moreno Uniformes"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:bg-cream hover:text-ink"
              >
                <Instagram size={16} />
              </a>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:bg-cream hover:text-ink"
              >
                <Phone size={16} />
              </a>
            </div>
          </div>

          <FooterCol title="Navegación">
            <FooterLink to="/">Inicio</FooterLink>
            <FooterLink to="/nosotros">Nosotros</FooterLink>
            <FooterLink to="/lineas">Líneas de negocio</FooterLink>
            <FooterLink to="/catalogo">Catálogo</FooterLink>
            <FooterLink to="/galeria">Galería</FooterLink>
            <FooterLink to="/faq">Preguntas frecuentes</FooterLink>
          </FooterCol>

          <FooterCol title="Servicios">
            <FooterLink to="/bordados-estampados">Bordado computarizado</FooterLink>
            <FooterLink to="/bordados-estampados">Estampado DTF</FooterLink>
            <FooterLink to="/lineas">Uniformes industriales</FooterLink>
            <FooterLink to="/lineas">Uniformes corporativos</FooterLink>
            <FooterLink to="/lineas">Uniformes para restaurantes</FooterLink>
            <FooterLink to="/lineas">Uniformes de seguridad</FooterLink>
          </FooterCol>

          <FooterCol title="Contacto">
            <li className="flex items-start gap-3 text-cream/70">
              <Phone size={14} className="mt-1 shrink-0 text-brass" />
              <a href={`https://wa.me/${WA_NUMBER}`} className="hover:text-cream">
                771 195 1834
              </a>
            </li>
            <li className="flex items-start gap-3 text-cream/70">
              <Mail size={14} className="mt-1 shrink-0 text-brass" />
              <a href="mailto:contacto@morenouniformes.mx" className="hover:text-cream">
                contacto@morenouniformes.mx
              </a>
            </li>
            <li className="flex items-start gap-3 text-cream/70">
              <MapPin size={14} className="mt-1 shrink-0 text-brass" />
              <span>Blvd. Felipe Ángeles, Venta Prieta<br />42080 Pachuca de Soto, Hgo · México</span>
            </li>
          </FooterCol>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-cream/10 pt-8 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Moreno Uniformes. Todos los derechos reservados.</p>
          <p className="text-cream/40">
            Hecho en México · Calidad garantizada · Personalización profesional
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-eyebrow text-brass">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-cream/70 transition-colors hover:text-cream">
        {children}
      </Link>
    </li>
  );
}
