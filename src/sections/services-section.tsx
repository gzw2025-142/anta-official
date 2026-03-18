/**
 * 能力展示区 Section
 * 
 * 浅色背景，展示 4 个服务项
 * 应用设计令牌系统：排版层级、间距系统、黑白灰视觉
 */

'use client';

import { motion } from 'framer-motion';

export default function ServicesSection() {
  const services = [
    {
      title: '网页开发',
      description: '高端品牌官网、产品官网、营销页面。注重视觉表达与用户体验。',
    },
    {
      title: '微信小程序开发',
      description: '功能完整、体验流畅的小程序。从 0 到 1，快速上线。',
    },
    {
      title: 'App 开发',
      description: '跨平台移动应用开发。兼顾性能与开发效率。',
    },
    {
      title: '定制合作',
      description: '根据您的需求，提供个性化解决方案。灵活合作，全程沟通。',
    },
  ];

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
    <section className="py-16 md:py-32 bg-white text-black px-4">
      <div className="max-w-6xl mx-auto">
        {/* 标题 - H2 层级 */}
        <motion.h2
          className="text-3xl md:text-6xl lg:text-7xl font-medium mb-12 md:mb-32 text-center tracking-tight"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          能力展示
        </motion.h2>
        
        {/* 服务列表 - 统一卡片样式 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service, index) => (
            <motion.div key={index} className="p-8 md:p-10" variants={itemVariants}>
              {/* 服务标题 - H4 层级 */}
              <h3 className="text-2xl md:text-3xl font-medium mb-6 tracking-tight">
                {service.title}
              </h3>
              {/* 服务描述 - Body 层级 */}
              <p className="text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
