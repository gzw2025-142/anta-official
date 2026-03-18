/**
 * 合作流程区 Section
 * 
 * 深色背景，展示 3-5 个合作步骤
 * 应用设计令牌系统：排版层级、间距系统、黑白灰视觉
 */

'use client';

import { motion } from 'framer-motion';

export default function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: '需求沟通',
      description: '深入了解您的需求与目标。明确功能范围与交付标准。',
    },
    {
      number: '02',
      title: '方案设计',
      description: '提供技术方案与视觉方向。确认细节与排期。',
    },
    {
      number: '03',
      title: '开发实现',
      description: '按阶段交付，保持透明沟通。及时响应调整需求。',
    },
    {
      number: '04',
      title: '测试上线',
      description: '完整测试，修复问题。协助部署，确保顺利上线。',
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
    <section className="py-16 md:py-32 bg-black text-white px-4">
      <div className="max-w-6xl mx-auto">
        {/* 标题 - H2 层级 */}
        <motion.h2
          className="text-3xl md:text-6xl lg:text-7xl font-medium mb-12 md:mb-32 text-center tracking-tight"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          合作流程
        </motion.h2>
        
        {/* 流程步骤 - 统一步骤样式 */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, index) => (
            <motion.div key={index} className="p-8 md:p-10" variants={itemVariants}>
              {/* 步骤编号 - 使用更淡的灰色，克制 */}
              <motion.div
                className="text-5xl md:text-6xl font-medium text-gray-800 mb-6 tracking-tighter"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              >
                {step.number}
              </motion.div>
              
              {/* 步骤标题 - H4 层级 */}
              <h3 className="text-2xl md:text-3xl font-medium mb-6 tracking-tight">
                {step.title}
              </h3>
              
              {/* 步骤描述 - Body 层级 */}
              <p className="text-base text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
