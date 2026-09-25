interface Testimonial { quote: string; name: string; role: string }
// Add real testimonials here. The section stays hidden while this list is empty.
const testimonials: Testimonial[] = [];

export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" className="bg-white px-8 py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name}>
            <blockquote className="text-2xl font-light leading-snug">{t.quote}</blockquote>
            <figcaption className="mt-6 text-sm text-stone-600">{t.name}, {t.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
