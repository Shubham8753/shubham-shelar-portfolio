const items = ['400+ LeetCode Problems', 'Algo University Fellowship', 'Myntra WeForShe HackerRamp 2026 — Top 100 Team', 'Internshala Student Partner', 'GFG GeekStreak', 'CodeChef Silver Badge', 'NxtWave Leadership Certificate', 'Mega GEN AI Workshop'];

export default function Achievements() {
  return (
    <section id="achievements" className="bg-white px-8 py-20 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <h2 className="text-5xl font-light md:text-6xl">Achievements</h2>
        <ul>
          {items.map((a) => (
            <li key={a} className="border-t border-stone-200 py-4 text-xl font-light last:border-b">{a}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
