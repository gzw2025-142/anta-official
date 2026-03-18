/**
 * VANTA 官网首页
 * 
 * 首页结构：
 * 1. Hero 首屏
 * 2. 能力展示区
 * 3. Why work with me
 * 4. 项目案例区
 * 5. 合作流程区
 * 6. About 区
 * 7. CTA 联系区
 */

import HeroSection from '@/sections/hero-section';
import ServicesSection from '@/sections/services-section';
import WhySection from '@/sections/why-section';
import CasesSection from '@/sections/cases-section';
import ProcessSection from '@/sections/process-section';
import AboutSection from '@/sections/about-section';
import CTASection from '@/sections/cta-section';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* 1. Hero 首屏 - 深色 */}
      <HeroSection />
      
      {/* 2. 能力展示区 - 浅色 */}
      <section id="services">
        <ServicesSection />
      </section>
      
      {/* 3. Why work with me - 深色 */}
      <section id="why">
        <WhySection />
      </section>
      
      {/* 4. 项目案例区 - 浅色 */}
      <section id="cases">
        <CasesSection />
      </section>
      
      {/* 5. 合作流程区 - 深色 */}
      <section id="process">
        <ProcessSection />
      </section>
      
      {/* 6. About 区 - 浅色 */}
      <section id="about">
        <AboutSection />
      </section>
      
      {/* 7. CTA 联系区 - 深色 */}
      <section id="contact">
        <CTASection />
      </section>
    </main>
  );
}
