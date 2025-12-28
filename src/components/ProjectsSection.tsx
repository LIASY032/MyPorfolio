'use client';

import { useEffect, useState } from 'react';
import UnicornCard from './UnicornCard';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link: string;
  github?: string;
}

export default function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('projects');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const projects: Project[] = [
    {
      id: 1,
      title: 'Classics for a Cause',
      description: 'A premier discount club platform offering shopping rewards, exclusive discounts, and cashback deals. Implemented full stack features including blog page and backoffice system.',
      image: '/api/placeholder/400/300',
      technologies: ['Spring Boot', 'Java', 'React', 'Next.js', 'Vite', 'SEO'],
      category: 'web',
      link: 'https://classicsforacause.com.au',
      // github: '#' // Private commercial project
    },
    {
      id: 2,
      title: 'Golden Matrix Group',
      description: 'Official website for a global iGaming leader (Nasdaq: GMGI). Delivered 90% of the site built with Next.js and Vite as project lead.',
      image: '/api/placeholder/400/300',
      technologies: ['Next.js', 'Vite', 'React', 'Tailwind CSS'],
      category: 'web',
      link: 'https://goldenmatrix.com',
    },
    {
      id: 3,
      title: 'GM-AG System',
      description: 'Configurable and scalable iGaming platform. Delivered Backoffice and API services, and managed external client integrations.',
      image: '/api/placeholder/400/300',
      technologies: ['Spring Boot', 'Java', 'React', 'Next.js', 'Vue', 'Vite'],
      category: 'platform',
      link: '#', // Internal system likely
    },
    {
      id: 4,
      title: 'Game Data Automation',
      description: 'Automated game data collection and verification system. Uses Python, Playwright, and Selenium for extraction and OCR for CAPTCHA handling.',
      image: '/api/placeholder/400/300',
      technologies: ['Python', 'Playwright', 'Selenium', 'OpenCV', 'Tesseract'],
      category: 'automation',
      link: '#', // Internal tool
    }
  ];

  const categories = [
    { id: 'all', name: 'All', color: 'accent-green' },
    { id: 'web', name: 'Web Development', color: 'primary-purple' },
    { id: 'platform', name: 'Platform', color: 'accent-gold' },
    { id: 'automation', name: 'Automation', color: 'accent-green' },
  ];

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text ">
              Featured Projects
            </span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-accent-green to-primary-purple mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
        </div>

        {/* 分类过滤器 */}
        <div className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full border-2 transition-all duration-300 ${
                activeCategory === category.id
                  ? `border-${category.color} bg-${category.color} text-white`
                  : `border-${category.color} text-${category.color} hover:bg-${category.color} hover:text-white`
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* 项目网格 */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-2 gap-8 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {filteredProjects.map((project, index) => (
            <div key={project.id} style={{ animationDelay: `${index * 100}ms` }}>
              <UnicornCard
                className="w-full h-full"
                title={project.title}
                code={project.category.toUpperCase()}
              >
                <div className="flex flex-col h-full">
                  <p className="text-gray-700 leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-cyan-50 text-cyan-700 text-xs rounded border border-cyan-200">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3 mt-auto">
                    {project.link !== '#' ? (
                       <a
                       href={project.link}
                       target="_blank"
                       rel="noopener noreferrer"
                       className="flex-1 bg-cyan-500/90 hover:bg-cyan-600 text-white text-center py-2 rounded-lg transition-all duration-300"
                     >
                       Visit Site
                     </a>
                    ) : (
                      <span className="flex-1 bg-gray-300 text-gray-500 text-center py-2 rounded-lg cursor-not-allowed">
                        Internal System
                      </span>
                    )}
                   
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 border border-cyan-400 text-cyan-700 rounded-lg hover:bg-cyan-50 transition-all duration-300"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </UnicornCard>
            </div>
          ))}
        </div>

        {/* 查看更多按钮 */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <a
            href="https://github.com/LIASY032"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-8 py-4 border-2 border-accent-green text-accent-green rounded-lg hover:bg-accent-green hover:text-white transition-all duration-300"
          >
            <span>View More on GitHub</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
