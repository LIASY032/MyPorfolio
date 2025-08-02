'use client';

import { useEffect, useState } from 'react';

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('contact');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 这里可以添加表单提交逻辑
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'shiwei.liang@example.com',
      link: 'mailto:shiwei.liang@example.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+86 138-0000-0000',
      link: 'tel:+8613800000000'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Beijing, China',
      link: '#'
    },
    {
      icon: '💼',
      title: 'LinkedIn',
      value: 'linkedin.com/in/shiweiliang',
      link: 'https://linkedin.com/in/shiweiliang'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl md:text-5xl font-cyber font-bold mb-6 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <span className="bg-gradient-to-r from-accent-green to-primary-purple bg-clip-text text-transparent">
              Get In Touch
            </span>
          </h2>
          <div className={`w-24 h-1 bg-gradient-to-r from-accent-green to-primary-purple mx-auto transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
          }`}></div>
          <p className={`text-gray-400 text-lg mt-6 transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            Let's create amazing digital experiences together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* 联系信息 */}
          <div className={`space-y-8 transition-all duration-1000 delay-700 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}>
            <div>
              <h3 className="text-2xl font-cyber font-bold text-white mb-6">
                Let's Start a Conversation
              </h3>
              <p className="text-gray-400 leading-relaxed">
                I'm always open to new projects and collaboration opportunities.
                Whether you want to discuss a project, ask technical questions, or just say hello,
                I'd love to hear from you.
              </p>
            </div>

            {/* 联系信息卡片 */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={info.title}
                  href={info.link}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-r from-space-dark to-space-darker rounded-lg border border-accent-green/20 hover:glow transition-all duration-300 transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-2xl">{info.icon}</div>
                  <div>
                    <h4 className="text-white font-semibold">{info.title}</h4>
                    <p className="text-gray-400 text-sm">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* 社交媒体 */}
            <div>
              <h4 className="text-xl font-cyber font-bold text-white mb-4">
                Follow Me
              </h4>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-gradient-to-r from-accent-green to-primary-purple rounded-lg flex items-center justify-center hover:glow transition-all duration-300"
                >
                  <span className="text-white font-bold">G</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-gradient-to-r from-primary-purple to-accent-gold rounded-lg flex items-center justify-center hover:glow transition-all duration-300"
                >
                  <span className="text-white font-bold">L</span>
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-gradient-to-r from-accent-gold to-accent-green rounded-lg flex items-center justify-center hover:glow transition-all duration-300"
                >
                  <span className="text-white font-bold">T</span>
                </a>
              </div>
            </div>
          </div>

          {/* 联系表单 */}
          <div className={`transition-all duration-1000 delay-1000 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
          }`}>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-space-dark border border-accent-green/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-green focus:glow transition-all duration-300"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-space-dark border border-accent-green/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-green focus:glow transition-all duration-300"
                    placeholder="Your email"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-space-dark border border-accent-green/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-green focus:glow transition-all duration-300"
                  placeholder="Message subject"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={6}
                  className="w-full px-4 py-3 bg-space-dark border border-accent-green/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent-green focus:glow transition-all duration-300 resize-none"
                  placeholder="Please describe your project or question in detail..."
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-accent-green to-primary-purple text-white font-semibold py-3 px-6 rounded-lg hover:glow transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
} 