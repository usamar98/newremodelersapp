type SectionHeadingProps = {
  align?: "left" | "center";
  tone?: "light" | "dark";
  label: string;
  title: string;
  children?: React.ReactNode;
};

export function SectionHeading({
  align = "left",
  tone = "light",
  label,
  title,
  children
}: SectionHeadingProps) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl text-left"
      }
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
        {label}
      </p>
      <h2
        className={`display-type text-4xl font-semibold leading-tight md:text-5xl ${
          tone === "dark" ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {children ? (
        <div className="mt-5 text-base leading-8 text-charcoal/70 md:text-lg">
          {children}
        </div>
      ) : null}
    </div>
  );
}
