export default function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-8 bg-stroke" />
        <p className="text-xs uppercase tracking-[0.3em] text-muted">
          {eyebrow}
        </p>
      </div>
      <h2 className="mt-4 text-4xl text-text-primary md:text-5xl">{children}</h2>
    </>
  );
}
