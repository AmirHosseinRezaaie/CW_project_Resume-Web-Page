'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownLeft, ArrowLeft, ArrowUpLeft, Github, Instagram, Linkedin, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { contactLinks } from '@/lib/data';

const navItems = [
  { href: '/', label: 'خانه' },
  { href: '/about/', label: 'درباره من' },
  { href: '/projects/', label: 'نمونه‌کارها' },
  { href: '/contact/', label: 'ارتباط' },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const menuVisible = menuOpen;

  return (
    <>
      <a className="skip-link" href="#main">رفتن به محتوای اصلی</a>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header-inner container">
          <Link className="brand" href="/" aria-label="صفحه اصلی امیرحسین رضایی">
            <span className="brand-mark">AR<span>.</span></span>
            <span className="brand-name">امیرحسین رضایی<small>مهندس نرم‌افزار</small></span>
          </Link>
          <nav className="desktop-nav" aria-label="ناوبری اصلی">
            {navItems.map((item) => <Link key={item.href} href={item.href} className={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href)) ? 'active' : ''}>{item.label}</Link>)}
          </nav>
          <Link href="/contact/" className="header-cta">بیایید گفتگو کنیم <ArrowUpLeft size={16} /></Link>
          <button className="menu-toggle" aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'} aria-expanded={menuVisible} onClick={() => setMenuOpen(!menuVisible)}>{menuVisible ? <X /> : <Menu />}</button>
        </div>
        <AnimatePresence>
          {menuVisible && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .24, ease: 'easeInOut' }} aria-label="ناوبری موبایل">{navItems.map((item) => <Link key={item.href} href={item.href} className={pathname === item.href ? 'active' : ''} onClick={() => setMenuOpen(false)}>{item.label}<ArrowDownLeft size={17} /></Link>)}</motion.nav>}
        </AnimatePresence>
      </header>
      <main id="main">{children}</main>
      <footer className="site-footer">
        <div className="footer-top container">
          <div className="footer-copy"><span className="eyebrow">ارتباط و همکاری</span><h2>ایده‌ای دارید؟<br /><span>بیایید بسازیمش.</span></h2><Link className="footer-mail" href="mailto:ah.rezaaie@gmail.com">ah.rezaaie@gmail.com <ArrowUpLeft size={18} /></Link></div>
          <div className="footer-social"><p>از راه‌های زیر می‌توانید سریع با من در ارتباط باشید:</p>{contactLinks.map((item) => <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="social-item"><span className="social-symbol"><Image src={item.image} alt="" width={20} height={20} /></span><span><strong>{item.label}</strong><small>{item.handle}</small></span><ArrowUpLeft size={17} /></a>)}<div className="footer-networks"><a href="https://github.com/AmirHosseinRezaaie" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a></div></div>
        </div>
        <div className="footer-bottom container"><span>© ۱۴۰۵ امیرحسین رضایی. تمامی حقوق محفوظ است.</span><span>طراحی و توسعه با دقت و علاقه</span><Link href="#main">بازگشت به بالا <ArrowLeft size={14} /></Link></div>
      </footer>
    </>
  );
}

