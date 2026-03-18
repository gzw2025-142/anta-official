/**
 * CTA 联系区 Section
 * 
 * 深色背景，行动号召与联系方式
 * 应用设计令牌系统：排版层级、间距系统、黑白灰视觉
 */

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CTASection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copiedType, setCopiedType] = useState<string | null>(null);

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

  // 弹窗动画
  const modalBackdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: 20 },
  };

  // 打开弹窗
  const handleContactClick = () => {
    setIsModalOpen(true);
  };

  // 关闭弹窗
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  // 复制功能
  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedType(type);
      setTimeout(() => {
        setCopiedType(null);
      }, 2000);
    });
  };

  // 发送邮件
  const handleSendEmail = () => {
    window.location.href = 'mailto:3873476388@qq.com?subject=合作咨询';
  };

  // 联系方式数据
  const contactMethods = [
    {
      type: 'email',
      icon: '📧',
      label: '邮箱',
      value: '3873476388@qq.com',
      action: () => handleCopy('3873476388@qq.com', 'email'),
      hint: '点击复制邮箱地址',
    },
    {
      type: 'wechat',
      icon: '📱',
      label: '微信',
      value: 'LGAZJ676',
      action: () => handleCopy('LGAZJ676', 'wechat'),
      hint: '点击复制微信号',
    },
    {
      type: 'qq',
      icon: '💬',
      label: 'QQ',
      value: '3873476388',
      action: () => handleCopy('3873476388', 'qq'),
      hint: '点击复制 QQ 号',
    },
    {
      type: 'email',
      icon: '✉️',
      label: '发送邮件',
      value: '直接发送邮件',
      action: handleSendEmail,
      hint: '点击后将打开您的邮件客户端',
    },
  ];

  return (
    <section className="py-32 bg-black text-white px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
          {/* 标题 - H2 层级 */}
          <motion.h2
            className="text-4xl md:text-6xl lg:text-7xl font-medium mb-12 tracking-tight"
            variants={itemVariants}
          >
            有项目想聊？
          </motion.h2>
          
          {/* 副标题 - Body 层级，加粗 */}
          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-16 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            无论是官网、小程序还是 App，都可以聊聊。
          </motion.p>
          
          {/* CTA 按钮 - 统一按钮样式 */}
          <motion.div className="flex flex-col sm:flex-row gap-6 justify-center mb-20" variants={itemVariants}>
            <motion.button
              className="px-9 py-4.5 bg-white text-black font-medium hover:bg-gray-100 transition-colors duration-300 shadow-xl shadow-white/15"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleContactClick}
            >
              联系合作
            </motion.button>
            <motion.button
              className="px-9 py-4.5 border border-white/50 text-white font-medium hover:bg-white/5 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = 'mailto:3873476388@qq.com?subject=预约沟通'}
            >
              预约沟通
            </motion.button>
          </motion.div>
          
          {/* 联系方式 - 统一样式 */}
          <motion.div className="text-gray-500" variants={itemVariants}>
            <motion.p className="mb-4 text-sm" variants={itemVariants}>
              或通过以下方式联系：
            </motion.p>
            <motion.p className="text-base mb-2" variants={itemVariants}>
              邮箱：3873476388@qq.com
            </motion.p>
            <motion.p className="text-base mb-2" variants={itemVariants}>
              微信：LGAZJ676
            </motion.p>
            <motion.p className="text-base" variants={itemVariants}>
              QQ：3873476388
            </motion.p>
          </motion.div>
        </motion.div>
      </div>

      {/* 联系方式弹窗 */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            {/* 遮罩层 */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
              variants={modalBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3 }}
              onClick={handleCloseModal}
            />
            
            {/* 弹窗内容 */}
            <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
              <motion.div
                className="bg-white text-black rounded-lg shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* 弹窗头部 */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <h3 className="text-xl font-semibold">联系方式</h3>
                  <button
                    onClick={handleCloseModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="关闭弹窗"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                {/* 联系方式列表 */}
                <div className="p-6 space-y-6">
                  {contactMethods.map((method) => (
                    <div key={method.type + method.label} className="space-y-2">
                      <div
                        className="flex items-center gap-3 cursor-pointer group"
                        onClick={method.action}
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <div className="flex-1">
                          <p className="text-sm text-gray-500">{method.label}</p>
                          <p className="text-base font-medium">{method.value}</p>
                        </div>
                        {copiedType === method.type && (
                          <motion.span
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-xs text-green-600 font-medium"
                          >
                            已复制
                          </motion.span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 pl-11">{method.hint}</p>
                    </div>
                  ))}
                </div>

                {/* 弹窗底部 */}
                <div className="p-6 pt-0 text-center">
                  <p className="text-xs text-gray-400">
                    期待与您合作，共同打造优质数字产品
                  </p>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
