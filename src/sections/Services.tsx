import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface Service {
  title: string;
  description: string;
  technologies: string[];
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Premium Portfolio Websites',
      description: 'Custom-built portfolios that showcase your work with immersive interactions and premium design.',
      technologies: ['React', 'TypeScript', 'GSAP', 'Three.js'],
    },
    {
      title: 'Business Websites',
      description: 'Professional business websites optimized for conversion, performance and brand impact.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    },
    {
      title: 'Interactive Websites',
      description: 'Engaging web experiences featuring scroll animations, 3D effects and creative micro-interactions.',
      technologies: ['React', 'GSAP', 'Framer Motion', 'Three.js'],
    },
    {
      title: 'Landing Pages',
      description: 'High-converting landing pages designed and built for maximum impact and measurable results.',
      technologies: ['React', 'Tailwind CSS', 'Vercel'],
    },
    {
      title: 'AI-Powered Web Applications',
      description: 'Full-stack applications integrating AI and generative models for intelligent user experiences.',
      technologies: ['React', 'Node.js', 'Python', 'Gemini API'],
    },
    {
      title: 'Custom Full-Stack Development',
      description: 'End-to-end development services for complex web applications and digital products.',
      technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB'],
    },
  ];

  return (
    <section id="services" className="py-20 px-8 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-light mb-6">
            Let's build something worth remembering
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl">
            I specialize in creating digital experiences that combine technical excellence with thoughtful design.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="p-8 border border-stone-200 rounded-lg hover:border-stone-400 hover:bg-stone-50 transition-all duration-300 group cursor-pointer"
            >
              <h3 className="text-2xl font-light mb-4">{service.title}</h3>
              <p className="text-stone-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs uppercase tracking-wider text-stone-500"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-stone-950 font-medium group-hover:gap-3 transition-all"
              >
                Learn More
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
