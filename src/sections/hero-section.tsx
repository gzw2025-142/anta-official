/**
 * Hero 首屏 Section
 * 
 * 深色背景 + 抽象视觉 + 进入动画
 * 品牌广告封面级别
 * 核心信息优先
 */

'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  // 动画变体
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  // 按钮点击处理
  const handleViewCases = () => {
    const casesSection = document.querySelector('#cases');
    if (casesSection) {
      casesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
      {/* 抽象背景视觉 - 4 层光晕 + 噪点（更干净） */}
      <div className="absolute inset-0">
        {/* 1. 中央主光晕（收敛透明度） */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-white/[0.045] to-transparent rounded-full blur-3xl" />
        
        {/* 2. 左上角微光 */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-white/[0.025] to-transparent rounded-full blur-2xl" />
        
        {/* 3. 右下角微光 */}
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-gradient-to-tl from-white/[0.025] to-transparent rounded-full blur-2xl" />
        
        {/* 4. 底部中央极淡光晕 */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-gradient-to-t from-white/[0.015] to-transparent rounded-full blur-3xl" />
        
        {/* 5. 细微噪点纹理 */}
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* 内容区域 */}
      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center px-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* 品牌名 - 进一步收敛 */}
        <motion.h1
          className="text-5xl md:text-6xl lg:text-7xl font-medium mb-8 tracking-tighter text-gray-200"
          variants={itemVariants}
        >
          VANTA
        </motion.h1>

        {/* 核心 Slogan - 第一视觉焦点 */}
        <motion.p
          className="text-4xl md:text-6xl lg:text-7xl font-semibold mb-8 text-white leading-snug"
          variants={itemVariants}
        >
          把想法，做成可上线的产品。
        </motion.p>

        {/* 副标题 - 收窄宽度 */}
        <motion.p
          className="text-base md:text-lg text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed"
          variants={itemVariants}
        >
          定制官网、小程序与 App 开发。兼顾视觉、交互、性能与商业表达。
        </motion.p>

        {/* CTA 按钮 - 微调尺寸 */}
        <motion.div
          className="flex flex-col sm:flex-row gap-5 sm:gap-6 justify-center"
          variants={itemVariants}
        >
          <motion.button
            className="group px-8 py-4 bg-white text-black font-medium hover:bg-gray-100 transition-colors duration-300 shadow-xl shadow-white/15"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleViewCases}
          >
            查看案例
          </motion.button>
          <motion.button
            className="group px-8 py-4 border border-white/50 text-white font-medium hover:bg-white/5 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleContact}
          >
            联系定制
          </motion.button>
        </motion.div>
      </motion.div>

      {/* 底部滚动提示（可选） */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1 h-2 bg-white/40 rounded-full"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  );
}
