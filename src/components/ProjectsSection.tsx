'use client';

import { useEffect, useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link: string;
  github: string;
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
      title: 'Futuristic Portfolio',
      description: 'A futuristic personal portfolio website built with Next.js and Tailwind CSS, featuring responsive design and smooth animations.',
      image: '/api/placeholder/400/300',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
      category: 'web',
      link: '#',
      github: '#'
    },
    {
      id: 2,
      title: 'AI Task Management System',
      description: 'An AI-powered task management system with natural language processing, automatic categorization, and smart reminders.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
      category: 'ai',
      link: '#',
      github: '#'
    },
    {
      id: 3,
      title: 'Virtual Reality Experience Platform',
      description: 'A VR/AR experience platform where users can create and share virtual reality content, supporting multiple VR devices.',
      image: '/api/placeholder/400/300',
      technologies: ['Unity', 'C#', 'WebXR', 'Three.js'],
      category: 'vr',
      link: '#',
      github: '#'
    },
    {
      id: 4,
      title: 'Blockchain Digital Art Marketplace',
      description: 'A blockchain-based digital art NFT marketplace supporting artist creation, trading, and showcasing of digital artworks.',
      image: '/api/placeholder/400/300',
      technologies: ['Solidity', 'React', 'Web3.js', 'IPFS'],
      category: 'blockchain',
      link: '#',
      github: '#'
    },
    {
      id: 5,
      title: 'Smart Home Control Center',
      description: 'A smart home control center application supporting unified management and automated control of various smart devices.',
      image: '/api/placeholder/400/300',
      technologies: ['React Native', 'IoT', 'MQTT', 'Node.js'],
      category: 'iot',
      link: '#',
      github: '#'
    },
    {
      id: 6,
      title: 'Data Visualization Dashboard',
      description: 'A real-time data visualization dashboard supporting multiple chart types and live data updates.',
      image: '/api/placeholder/400/300',
      technologies: ['D3.js', 'React', 'WebSocket', 'Express'],
      category: 'data',
      link: '#',
      github: '#'
    }
  ];

  const categories = [
    { id: 'all', name: 'All', color: 'accent-green' },
    { id: 'web', name: 'Web Development', color: 'primary-purple' },
    { id: 'ai', name: 'Artificial Intelligence', color: 'accent-gold' },
    { id: 'vr', name: 'Virtual Reality', color: 'primary-purple' },
    { id: 'blockchain', name: 'Blockchain', color: 'accent-green' },
    { id: 'iot', name: 'Internet of Things', color: 'accent-gold' },
    { id: 'data', name: 'Data Visualization', color: 'primary-purple' }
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
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text text-transparent">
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
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="bg-gradient-to-br from-space-dark to-space-darker rounded-xl border border-accent-green/20 hover:glow transition-all duration-300 transform hover:scale-105 overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* 项目图片 */}
              <div className="relative h-48 bg-gradient-to-br from-primary-purple/20 to-accent-green/20 flex items-center justify-center">
                <div className="text-6xl opacity-20">🚀</div>
                <div className="absolute inset-0 bg-gradient-to-t from-space-dark/50 to-transparent"></div>
              </div>

              {/* 项目内容 */}
              <div className="p-6">
                <h3 className="text-xl font-cyber font-bold text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* 技术标签 */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-accent-green/10 text-accent-green text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 项目链接 */}
                <div className="flex space-x-3">
                  <a
                    href={project.link}
                    className="flex-1 bg-gradient-to-r from-accent-green to-primary-purple text-white text-center py-2 rounded-lg hover:glow transition-all duration-300"
                  >
                    View Demo
                  </a>
                  <a
                    href={project.github}
                    className="px-4 py-2 border border-accent-green text-accent-green rounded-lg hover:bg-accent-green hover:text-white transition-all duration-300"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 查看更多按钮 */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <a
            href="#"
            className="inline-flex items-center space-x-2 px-8 py-4 border-2 border-accent-green text-accent-green rounded-lg hover:bg-accent-green hover:text-white transition-all duration-300"
          >
            <span>View More Projects</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
} 