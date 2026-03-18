/**
 * 项目案例区 Section
 * 
 * 浅色背景，展示精选案例
 * 支持左右方向键切换（桌面端）
 */

'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CasesSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const cases = [
    {
      name: 'ZENITH 品牌官网',
      category: '品牌官网',
      description: '高端极简主义品牌官网。黑白灰视觉体系，沉浸式浏览体验，精致的微交互设计。',
      color: '#1a1a1a',
    },
    {
      name: '优选生活小程序',
      category: '小程序',
      description: '现代电商平台小程序。清晰的信息架构，流畅的购物体验，月活用户 10 万+。',
      color: '#2d2d2d',
    },
    {
      name: 'MindFlow App',
      category: 'App',
      description: '效率工具类移动应用。极简设计哲学，直观的手势操作，App Store 首页推荐。',
      color: '#1f1f1f',
    },
  ];

  // 键盘事件监听
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isActive) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex(prev => (prev - 1 + cases.length) % cases.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex(prev => (prev + 1) % cases.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, cases.length]);

  // 检测焦点进入/离开案例区
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // 当案例区进入视口时激活键盘监听
        setIsActive(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // 动画变体
  const slideVariants = {
  hidden: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 100 : -100,
    scale: 0.94,
    rotate: direction > 0 ? -0.8 : 0.8,
  }),
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    rotate: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -100 : 100,
    scale: 0.94,
    rotate: direction > 0 ? 0.8 : -0.8,
    filter: 'blur(8px)',
    transition: {
      duration: 0.5,
    },
  }),
};

  const currentCase = cases[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 bg-gray-50 text-black px-4 relative"
    >
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <h2 className="text-3xl md:text-5xl font-bold mb-16 md:mb-24 text-center">
          项目案例
        </h2>

        {/* 案例展示区 - 单例切换 */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait" custom={0}>
            <motion.div
              key={currentIndex}
              custom={0}
              variants={slideVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              {/* 案例图片 - SVG 生成 */}
              <motion.div
                className="aspect-square bg-white rounded-lg shadow-lg overflow-hidden relative group cursor-default"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                style={{ backgroundColor: currentIndex === 0 ? '#f5f5f5' : currentIndex === 1 ? '#fafafa' : '#f0f0f0' }}
              >
                <svg
                  viewBox="0 0 800 800"
                  className="w-full h-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  {/* 背景 */}
                  <rect width="800" height="800" fill={currentIndex === 0 ? '#f5f5f5' : currentIndex === 1 ? '#fafafa' : '#f0f0f0'} />
                  
                  {currentIndex === 0 && (
                    <>
                      {/* 品牌官网 - 桌面端界面 */}
                      {/* 顶部导航 */}
                      <rect x="0" y="0" width="800" height="80" fill="#ffffff" />
                      <rect x="40" y="30" width="120" height="20" fill="#1a1a1a" rx="2" />
                      <rect x="600" y="30" width="160" height="20" fill="#e0e0e0" rx="2" />
                      
                      {/* 主视觉区 */}
                      <rect x="0" y="80" width="800" height="500" fill="#1a1a1a" />
                      <rect x="200" y="200" width="400" height="60" fill="#ffffff" rx="4" />
                      <rect x="250" y="280" width="300" height="20" fill="#666666" rx="2" />
                      <rect x="320" y="340" width="160" height="40" fill="#ffffff" rx="4" />
                      
                      {/* 底部内容 */}
                      <rect x="0" y="580" width="800" height="220" fill="#ffffff" />
                      <rect x="80" y="620" width="200" height="120" fill="#f0f0f0" rx="4" />
                      <rect x="300" y="620" width="200" height="120" fill="#f0f0f0" rx="4" />
                      <rect x="520" y="620" width="200" height="120" fill="#f0f0f0" rx="4" />
                    </>
                  )}
                  
                  {currentIndex === 1 && (
                    <>
                      {/* 小程序 - 移动端界面 */}
                      {/* 手机外框 */}
                      <rect x="250" y="50" width="300" height="700" fill="#2d2d2d" rx="20" />
                      <rect x="260" y="60" width="280" height="680" fill="#ffffff" rx="16" />
                      
                      {/* 状态栏 */}
                      <rect x="260" y="60" width="280" height="44" fill="#ffffff" />
                      <rect x="380" y="70" width="40" height="6" fill="#2d2d2d" rx="3" />
                      
                      {/* 搜索栏 */}
                      <rect x="280" y="120" width="240" height="40" fill="#f5f5f5" rx="8" />
                      <rect x="300" y="130" width="100" height="20" fill="#e0e0e0" rx="2" />
                      
                      {/* Banner */}
                      <rect x="280" y="180" width="240" height="120" fill="#2d2d2d" rx="8" />
                      <rect x="300" y="220" width="120" height="40" fill="#ffffff" rx="4" />
                      
                      {/* 商品网格 */}
                      <rect x="280" y="320" width="110" height="140" fill="#fafafa" rx="4" />
                      <rect x="300" y="340" width="70" height="70" fill="#e0e0e0" rx="2" />
                      <rect x="300" y="420" width="60" height="12" fill="#d0d0d0" rx="2" />
                      
                      <rect x="410" y="320" width="110" height="140" fill="#fafafa" rx="4" />
                      <rect x="430" y="340" width="70" height="70" fill="#e0e0e0" rx="2" />
                      <rect x="430" y="420" width="60" height="12" fill="#d0d0d0" rx="2" />
                      
                      <rect x="280" y="480" width="110" height="140" fill="#fafafa" rx="4" />
                      <rect x="300" y="500" width="70" height="70" fill="#e0e0e0" rx="2" />
                      <rect x="300" y="580" width="60" height="12" fill="#d0d0d0" rx="2" />
                      
                      <rect x="410" y="480" width="110" height="140" fill="#fafafa" rx="4" />
                      <rect x="430" y="500" width="70" height="70" fill="#e0e0e0" rx="2" />
                      <rect x="430" y="580" width="60" height="12" fill="#d0d0d0" rx="2" />
                      
                      {/* 底部导航 */}
                      <rect x="260" y="700" width="280" height="40" fill="#ffffff" />
                      <rect x="300" y="710" width="40" height="20" fill="#2d2d2d" rx="2" />
                      <rect x="380" y="710" width="40" height="20" fill="#e0e0e0" rx="2" />
                      <rect x="460" y="710" width="40" height="20" fill="#e0e0e0" rx="2" />
                    </>
                  )}
                  
                  {currentIndex === 2 && (
                    <>
                      {/* App - 移动端界面 */}
                      {/* 手机外框 */}
                      <rect x="250" y="50" width="300" height="700" fill="#1f1f1f" rx="20" />
                      <rect x="260" y="60" width="280" height="680" fill="#ffffff" rx="16" />
                      
                      {/* 状态栏 */}
                      <rect x="260" y="60" width="280" height="44" fill="#ffffff" />
                      <rect x="380" y="70" width="40" height="6" fill="#1f1f1f" rx="3" />
                      
                      {/* 顶部标题 */}
                      <rect x="280" y="120" width="240" height="40" fill="#ffffff" />
                      <rect x="340" y="130" width="120" height="20" fill="#1f1f1f" rx="2" />
                      
                      {/* 内容卡片 1 */}
                      <rect x="280" y="180" width="240" height="100" fill="#f5f5f5" rx="8" />
                      <rect x="300" y="200" width="200" height="60" fill="#e0e0e0" rx="4" />
                      
                      {/* 内容卡片 2 */}
                      <rect x="280" y="300" width="240" height="100" fill="#f5f5f5" rx="8" />
                      <rect x="300" y="320" width="200" height="60" fill="#e0e0e0" rx="4" />
                      
                      {/* 内容卡片 3 */}
                      <rect x="280" y="420" width="240" height="100" fill="#f5f5f5" rx="8" />
                      <rect x="300" y="440" width="200" height="60" fill="#e0e0e0" rx="4" />
                      
                      {/* 浮动操作按钮 */}
                      <circle cx="500" cy="680" r="30" fill="#1f1f1f" />
                      <path d="M 500 665 L 500 695 M 485 680 L 515 680" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                      
                      {/* 底部导航 */}
                      <rect x="260" y="700" width="280" height="40" fill="#ffffff" />
                      <rect x="300" y="710" width="40" height="20" fill="#1f1f1f" rx="2" />
                      <rect x="380" y="710" width="40" height="20" fill="#e0e0e0" rx="2" />
                      <rect x="460" y="710" width="40" height="20" fill="#e0e0e0" rx="2" />
                    </>
                  )}
                </svg>
                
                {/* Hover 遮罩提示 */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white px-4">
                    <p className="text-lg font-medium mb-2">项目详情页</p>
                    <p className="text-sm text-gray-400">敬请期待</p>
                  </div>
                </div>
              </motion.div>

              {/* 案例信息 */}
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                <motion.p
                  className="text-xs tracking-wide text-gray-500 uppercase"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                >
                  {currentCase.category}
                </motion.p>
                <motion.h3
                  className="text-2xl md:text-3xl font-semibold text-gray-900"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  {currentCase.name}
                </motion.h3>
                <motion.p
                  className="text-gray-600 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45, duration: 0.4 }}
                >
                  {currentCase.description}
                </motion.p>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* 极克制的切换提示（仅 hover 显示） */}
          <div className="absolute bottom-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <p className="text-xs text-gray-500 flex items-center gap-2">
              <span className="hidden md:inline">← →</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
