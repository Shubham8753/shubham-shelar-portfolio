import React from 'react';

interface SkillCategory {
  title: string;
  skills: string[];
}

const Skills: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'AI & ML',
      skills: ['Google Gemini', 'Generative AI', 'AI Product Integration'],
    },
    {
      title: 'Frontend',
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Express', 'Golang'],
    },
    {
      title: 'Database',
      skills: ['MongoDB', 'Mongoose', 'Redis'],
    },
    {
      title: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Figma'],
    },
    {
      title: 'Animation',
      skills: ['GSAP', 'Framer Motion', 'Three.js', 'React Three Fiber', 'Lenis'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-8 md:py-32">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16">
          Technical Arsenal
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-2xl font-light mb-6">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 pb-3 border-b border-stone-200"
                  >
                    <div className="w-2 h-2 bg-stone-950 rounded-full" />
                    <span className="text-lg text-stone-700">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
