/**
 * Why work with me Section
 * 
 * 深色背景，展示核心优势与差异化价值
 * 应用设计令牌系统：排版层级、间距系统、黑白灰视觉
 */

'use client';

import { motion } from 'framer-motion';

export default function WhySection() {
  const reasons = [
    {
      title: '品牌思维',
      description: '不只是写代码，更关注品牌表达与商业价值。让网站成为您的商业资产。',
    },
    {
      title: '极简克制',
      description: '拒绝廉价科技感与过度炫技。用高级的极简主义，传递专业形象。',
    },
    {
      title: '全程沟通',
      description: '从需求到上线，保持透明沟通。快速响应，灵活调整。',
    },
    {
      title: '交付即上线',
      description: '交付的不只是代码，是可立即上线的完整产品。包含部署与基础 SEO。',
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
    <section className="py-32 bg-black text-white px-4">
      <div className="max-w-6xl mx-auto">
        {/* 标题 - H2 层级 */}
        <motion.h2
          className="text-4xl md:text-6xl lg:text-7xl font-medium mb-32 text-center tracking-tight"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Why work with me
        </motion.h2>
        
        {/* 优势列表 - 统一卡片样式 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {reasons.map((reason, index) => (
            <motion.div key={index} className="p-8 md:p-10" variants={itemVariants}>
              {/* 优势标题 - H4 层级 */}
              <h3 className="text-2xl md:text-3xl font-medium mb-6 text-gray-100 tracking-tight">
                {reason.title}
              </h3>
              {/* 优势描述 - Body 层级 */}
              <p className="text-base text-gray-400 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
