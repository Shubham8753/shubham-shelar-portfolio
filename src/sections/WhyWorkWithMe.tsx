const points = ['Design + Development', 'Built around your brand', 'Responsive by default', 'Performance focused', 'Interactive when it matters', 'Made to create a strong first impression'];

export default function WhyWorkWithMe() {
  return (
    <section id="why" className="px-8 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-5xl font-light md:text-6xl">Why work with me</h2>
        <ul>
          {points.map((p) => (
            <li key={p} className="border-t border-stone-200 py-6 text-2xl font-light last:border-b md:text-4xl">{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
