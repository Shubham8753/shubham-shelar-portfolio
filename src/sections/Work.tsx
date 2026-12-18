import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
}

const Work: React.FC = () => {
  const projects: Project[] = [
    {
      id: '1',
      title: 'Myntra Bharat AI',
      category: 'AI Fashion Experience',
      description: 'An AI-powered fashion recommendation and styling platform leveraging Google Gemini for personalized product recommendations.',
      technologies: ['React', 'TypeScript', 'Golang', 'Gemini', 'Redis', 'GORM'],
      image: `${import.meta.env.BASE_URL}assets/project-1.svg`,
    },
    {
      id: '2',
      title: 'KaabilAI',
      category: 'Career Navigation',
      description: 'AI career guidance platform with ATS analysis, semantic matching, skill-gap analysis and personalized learning roadmaps.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Generative AI'],
      image: `${import.meta.env.BASE_URL}assets/project-2.svg`,
    },
    {
      id: '3',
      title: 'Hashira ATS',
      category: 'Resume Analysis',
      description: 'Advanced ATS system for resume/JD analysis, missing skills identification, and project recommendations.',
      technologies: ['React', 'Express', 'MongoDB', 'AI Integration'],
      image: `${import.meta.env.BASE_URL}assets/project-3.svg`,
    },
    {
      id: '4',
      title: 'Premium Client Websites',
      category: 'Web Design & Development',
      description: 'Selected high-impact client projects featuring custom design, full-stack development and interactive experiences.',
      technologies: ['React', 'TypeScript', 'GSAP', 'Tailwind CSS'],
      image: `${import.meta.env.BASE_URL}assets/project-4.svg`,
    },
  ];

  return (
    <section id="work" className="py-20 px-8 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-light mb-16">
          Selected Work
        </h2>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group grid md:grid-cols-2 gap-8 items-center pb-12 border-b border-stone-200 last:border-b-0"
            >
              {/* Image */}
              <div
                data-cursor="explore"
                className={`relative overflow-hidden rounded-lg bg-stone-100 aspect-video ${
                  index % 2 === 1 ? 'md:order-2' : ''
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                <p className="text-sm uppercase tracking-wider text-stone-600 mb-2">
                  {project.category}
                </p>
                <h3 className="text-4xl font-light mb-4">{project.title}</h3>
                <p className="text-lg text-stone-600 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-stone-100 text-stone-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="#"
                  data-cursor="view"
                  className="inline-flex items-center gap-2 text-stone-950 font-medium group/link hover:gap-3 transition-all"
                >
                  View Project
                  <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
