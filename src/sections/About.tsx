import React from 'react';

const About: React.FC = () => {
  const stats = [
    { label: 'LeetCode Problems', value: '400+' },
    { label: 'CGPA', value: '8.71' },
    { label: 'Community Members', value: '40K+' },
    { label: 'Client Projects', value: '20+' },
  ];

  return (
    <section id="about" className="py-20 px-8 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-12">
          More than a developer
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <p className="text-lg text-stone-600 leading-relaxed mb-6">
              I&apos;m Shubham Shelar, an AI Engineer building AI-powered products and the interfaces around them, combining engineering, design and interaction.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Generative AI, full-stack development, interactive web experiences, UI/UX and creative development, all in one practice.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl md:text-5xl font-light mb-2">
                  {stat.value}
                </p>
                <p className="text-sm uppercase tracking-wider text-stone-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee */}
        <div className="py-12 border-t border-b border-stone-200 overflow-hidden">
          <div className="flex gap-12 animate-marquee">
            {[
              'FULL-STACK DEVELOPMENT',
              'AI ENGINEERING',
              'AI PRODUCTS',
              'GENERATIVE AI',
              'INTERACTIVE EXPERIENCES',
            ].map((item, index) => (
              <span
                key={index}
                className="text-sm uppercase tracking-widest text-stone-600 whitespace-nowrap"
              >
                {item}
              </span>
            ))}
            {[
              'FULL-STACK DEVELOPMENT',
              'AI ENGINEERING',
              'AI PRODUCTS',
              'GENERATIVE AI',
              'INTERACTIVE EXPERIENCES',
            ].map((item, index) => (
              <span
                key={`repeat-${index}`}
                className="text-sm uppercase tracking-widest text-stone-600 whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
