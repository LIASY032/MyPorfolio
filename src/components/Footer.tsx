'use client';

export default function Footer() {
  return (
    <footer className="bg-space-darker border-t border-accent-green/20 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Logo和描述 */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-accent-green to-primary-purple rounded-lg flex items-center justify-center">
                <span className="text-white font-cyber text-sm font-bold">S</span>
              </div>
              <span className="text-white font-cyber text-xl font-bold">
                Shiwei Liang
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Passionate about creating futuristic digital experiences, seamlessly blending technology and art
              to craft impressive user interfaces and interactive experiences.
            </p>
          </div>

          {/* 快速链接 */}
          <div className="space-y-4">
            <h3 className="text-white font-cyber font-bold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* 联系信息 */}
          <div className="space-y-4">
            <h3 className="text-white font-cyber font-bold text-lg">Contact Info</h3>
            <div className="space-y-2">
              <p className="text-gray-400 text-sm">
                📧 shiwei.liang@example.com
              </p>
              <p className="text-gray-400 text-sm">
                📱 +86 138-0000-0000
              </p>
              <p className="text-gray-400 text-sm">
                📍 Beijing, China
              </p>
            </div>
          </div>
        </div>

        {/* 分隔线 */}
        <div className="border-t border-accent-green/20 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Shiwei Liang. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-accent-green transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>

        {/* 装饰性元素 */}
        <div className="relative mt-8">
          <div className="absolute top-0 left-1/4 w-1 h-1 bg-accent-green rounded-full animate-pulse-glow"></div>
          <div className="absolute top-0 right-1/4 w-1 h-1 bg-primary-purple rounded-full animate-pulse-glow" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-0 left-1/2 w-1 h-1 bg-accent-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
        </div>
      </div>
    </footer>
  );
} 