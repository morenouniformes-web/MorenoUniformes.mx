type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, description, align = "left" }: Props) {
  const alignCls = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <div className={`flex max-w-3xl flex-col gap-5 ${alignCls}`}>
      {eyebrow ? (
        <div className="flex items-center gap-3 text-eyebrow text-teal-deep">
          <span className="h-px w-8 bg-teal-deep/40" aria-hidden />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-display-md text-foreground">{title}</h2>
      {description ? (
        <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </div>
  );
}
