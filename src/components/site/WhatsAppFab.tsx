import { useEffect, useState } from "react";

const WA_NUMBER = "5217711951834";
const MESSAGE = encodeURIComponent(
  "Hola Moreno Uniformes, me gustaría solicitar una cotización."
);

export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <a
      href={`https://wa.me/${WA_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className={`fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[oklch(0.62_0.18_145)] py-3 pl-3 pr-5 text-white shadow-lift transition-all duration-500 hover:scale-[1.03] hover:bg-[oklch(0.56_0.17_145)] sm:bottom-7 sm:right-7 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white/15 animate-pulse-ring">
        <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden>
          <path d="M19.11 17.45c-.27-.14-1.59-.78-1.84-.87-.25-.09-.42-.14-.6.14-.18.27-.69.87-.85 1.05-.16.18-.31.2-.58.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.14-.6-1.45-.82-1.98-.22-.52-.44-.45-.6-.46l-.51-.01a.99.99 0 0 0-.71.33c-.24.27-.93.91-.93 2.22 0 1.31.96 2.58 1.09 2.76.13.18 1.88 2.88 4.56 4.04.64.27 1.13.44 1.51.56.64.2 1.22.18 1.68.11.51-.08 1.59-.65 1.81-1.27.22-.62.22-1.16.16-1.27-.07-.11-.25-.18-.52-.32zM16.02 5.33C10.13 5.33 5.34 10.12 5.34 16c0 1.95.51 3.78 1.41 5.36L5.33 27l5.81-1.42a10.6 10.6 0 0 0 4.88 1.18h.01c5.89 0 10.68-4.78 10.68-10.66 0-2.85-1.11-5.53-3.12-7.54a10.62 10.62 0 0 0-7.57-3.13z" />
        </svg>
      </span>
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">WhatsApp</span>
    </a>
  );
}
