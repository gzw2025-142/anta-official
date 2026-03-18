/**
 * 顶部导航组件
 * 
 * 极简结构，智能背景切换
 * 根据滚动位置自动调整样式
 */

'use client';

import { useState, useEffect } from 'react';

type ScrollState = 'hero' | 'light' | 'dark';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollState, setScrollState] = useState<ScrollState>('hero');

  const navItems = [
    { name: 'Work', href: '#cases' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  // 监听滚动，检测当前 section
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = window.innerHeight;

      // 简单检测：根据滚动位置判断
      if (scrollY < heroHeight * 0.5) {
        // 在 Hero 段
        setScrollState('hero');
      } else if (scrollY < heroHeight * 1.5) {
        // 在 Services 段（浅色）
        setScrollState('light');
      } else if (scrollY < heroHeight * 2.5) {
        // 在 Why 段（深色）
        setScrollState('dark');
      } else if (scrollY < heroHeight * 3.5) {
        // 在 Cases 段（浅色）
        setScrollState('light');
      } else if (scrollY < heroHeight * 4.5) {
        // 在 Process 段（深色）
        setScrollState('dark');
      } else if (scrollY < heroHeight * 5.5) {
        // 在 About 段（浅色）
        setScrollState('light');
      } else {
        // CTA 段（深色）
        setScrollState('dark');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // 初始化
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 根据状态计算样式
  const isHero = scrollState === 'hero';
  const isLight = scrollState === 'light';
  const isDark = scrollState === 'dark';

  // 导航背景
  const navBg = isHero
    ? 'bg-transparent'
    : isLight
    ? 'bg-white/80 backdrop-blur-md'
    : 'bg-black/70 backdrop-blur-md';

  // 无边框设计，完全依靠背景色和毛玻璃效果

  // Logo 颜色
  const logoColor = isLight ? 'text-gray-900 hover:text-black' : 'text-white hover:text-gray-200';

  // 导航项颜色
  const navItemColor = isLight
    ? 'text-gray-600 hover:text-gray-900'
    : 'text-gray-400 hover:text-white';

  // 移动端菜单按钮颜色
  const menuButtonColor = isLight ? 'text-gray-900 hover:text-gray-700' : 'text-white hover:text-gray-300';

  // 移动端菜单边框
  const mobileMenuBorder = isLight ? 'border-gray-200/50' : 'border-white/10';

  // 移动端菜单项颜色
  const mobileMenuItemColor = isLight
    ? 'text-gray-600 hover:text-gray-900'
    : 'text-gray-400 hover:text-white';

  // 导航点击处理
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false); // 移动端关闭菜单
    }
  };

  // 菜单打开时锁定 body 滚动
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className={`text-xl font-semibold tracking-tight transition-colors duration-300 ${logoColor}`}>
              VANTA
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center space-x-10">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`text-xs tracking-wide transition-all duration-300 ${navItemColor}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 transition-colors duration-200 ${menuButtonColor}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation - 遮罩层 + 菜单内容 */}
        {isMenuOpen && (
          <>
            {/* 遮罩层 - 半透明黑色背景 */}
            <div
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            
            {/* 菜单内容 - 白色背景、阴影 */}
            <div className={`fixed top-20 right-0 bg-white shadow-xl z-50 w-64 md:hidden border-t ${mobileMenuBorder}`}>
              <ul className="py-4">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className={`block px-6 py-3 text-sm transition-colors duration-200 ${mobileMenuItemColor}`}
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
