import StarsBackground from '@/components/StarsBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-space-dark">
      {/* 背景星星 */}
      <StarsBackground />
      
      {/* 导航栏 */}
      <Navbar />
      
      {/* 英雄区域 */}
      <HeroSection />
      
      {/* 关于我 */}
      <AboutSection />

      {/* 经验 */}
      <ExperienceSection />
      
      {/* 技能 */}
      <SkillsSection />
      
      {/* 项目 */}
      <ProjectsSection />
      
      {/* 联系 */}
      {/* <ContactSection /> */}
      
      {/* 页脚 */}
      <Footer />
    </main>
  );
}
