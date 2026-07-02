import logoAsset from "@/assets/moreno-logo.png.asset.json";

type Props = {
  variant?: "default" | "light";
  className?: string;
};

export function Logo({ variant = "default", className = "" }: Props) {
  const isLight = variant === "light";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${
          isLight ? "bg-cream" : "bg-cream"
        } shadow-soft`}
      >
        <img src={logoAsset.url} alt="" className="h-8 w-8 object-contain" aria-hidden />
      </div>
      <div className="flex min-w-0 flex-col leading-none">
        <span
          className={`font-display text-lg tracking-tight ${
            isLight ? "text-cream" : "text-ink"
          }`}
        >
          Moreno Uniformes
        </span>
        <span
          className={`text-eyebrow mt-1 ${
            isLight ? "text-cream/70" : "text-muted-foreground"
          }`}
        >
          el mundo del UNIFORME
        </span>
      </div>
    </div>
  );
}
