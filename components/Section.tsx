export default function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-14 border-t border-line py-20">
      <h2 id={`${id}-h`} className="mb-10 text-3xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
