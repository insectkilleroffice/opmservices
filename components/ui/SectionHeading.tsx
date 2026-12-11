type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  onDark?: boolean;
  center?: boolean;
};

export function SectionHeading({ eyebrow, title, text, onDark, center }: Props) {
  return (
    <div data-reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`text-sm font-bold uppercase tracking-[0.18em] ${onDark ? "text-aqua" : "text-brand"}`}>
        {eyebrow}
      </p>
      <h2 className={`mt-3 font-display text-4xl leading-[1.08] text-balance sm:text-5xl ${onDark ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-lg text-pretty ${onDark ? "text-white/80" : "text-muted"}`}>{text}</p>}
    </div>
  );
}
