/**
 * About 区 Section
 * 
 * 浅色背景，个人简介与理念
 * 应用设计令牌系统：排版层级、间距系统、黑白灰视觉
 */

'use client';

import { motion } from 'framer-motion';

export default function AboutSection() {
  // 容器动画变体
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

  // 元素动画变体
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 28,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section className="py-32 bg-white text-black px-4">
      <div className="max-w-4xl mx-auto">
        {/* 标题 - H2 层级 */}
        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-medium mb-32 text-center tracking-tight"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          About
        </motion.h2>
        
        {/* 简介内容 - 统一段落样式 */}
        <motion.div className="space-y-12" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          <motion.p className="text-xl text-gray-700 leading-relaxed" variants={itemVariants}>
            独立开发者，专注于高端定制开发服务。
          </motion.p>
          
          <motion.p className="text-xl text-gray-700 leading-relaxed" variants={itemVariants}>
            相信好的数字产品应该兼顾视觉、交互、性能与商业表达。不只是实现功能，更要传递品牌价值。
          </motion.p>
          
          <motion.p className="text-xl text-gray-700 leading-relaxed" variants={itemVariants}>
            拒绝模板化，拒绝廉价感。每一个项目都当作自己的作品来完成。
          </motion.p>
          
          {/* 技能标签 - 统一标签样式 */}
          <motion.div className="flex flex-wrap gap-3 pt-12" variants={containerVariants}>
            <motion.span className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm tracking-wide" variants={itemVariants}>
              Next.js
            </motion.span>
            <motion.span className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm tracking-wide" variants={itemVariants}>
              React
            </motion.span>
            <motion.span className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm tracking-wide" variants={itemVariants}>
              TypeScript
            </motion.span>
            <motion.span className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm tracking-wide" variants={itemVariants}>
              Tailwind CSS
            </motion.span>
            <motion.span className="px-5 py-2.5 bg-gray-100 text-gray-700 text-sm tracking-wide" variants={itemVariants}>
              小程序
            </motion.span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
