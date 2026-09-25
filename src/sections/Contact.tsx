import React, { useState } from 'react';
import { Mail, Linkedin, Github, Instagram } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', projectType: '', message: '' });
  };

  const socialLinks = [
    { icon: Mail, href: 'mailto:shubhamshelar8753v@gmail.com', label: 'Email' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  ];

  return (
    <section id="contact" className="py-20 px-8 md:py-32">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-light mb-6">
            Have an idea? Let's build it.
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl">
            Whether you're looking for a premium portfolio, business website or custom digital product, let's create something people remember.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm uppercase tracking-wider mb-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-stone-950 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-stone-950 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="projectType" className="block text-sm uppercase tracking-wider mb-2">
                Project Type
              </label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-stone-950 focus:outline-none transition-colors"
                required
              >
                <option value="">Select a project type</option>
                <option value="portfolio">Portfolio Website</option>
                <option value="business">Business Website</option>
                <option value="interactive">Interactive Experience</option>
                <option value="landing">Landing Page</option>
                <option value="ai-app">AI-Powered App</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm uppercase tracking-wider mb-2">
                Tell me about your project
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-sm focus:border-stone-950 focus:outline-none transition-colors resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-stone-950 text-stone-50 uppercase tracking-wider font-medium rounded-sm hover:bg-stone-800 transition-colors"
            >
              Let's Build
            </button>
          </form>

          {/* Contact Info & Social */}
          <div className="flex flex-col justify-between">
            <div className="space-y-8 mb-12">
              <div>
                <p className="text-sm uppercase tracking-wider text-stone-600 mb-2">Email</p>
                <a
                  href="mailto:shubhamshelar8753v@gmail.com"
                  className="text-2xl font-light hover:text-stone-600 transition-colors"
                >
                  shubhamshelar8753v@gmail.com
                </a>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wider text-stone-600 mb-2">Based In</p>
                <p className="text-2xl font-light">India</p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-wider text-stone-600 mb-2">Availability</p>
                <p className="text-2xl font-light">Available for projects</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-3 bg-stone-100 rounded-lg hover:bg-stone-950 hover:text-stone-50 transition-colors"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
