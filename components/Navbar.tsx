
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";

import {
  Code2,
  Globe,
  Mail,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "PROJECTS", href: "#projects" },
  { name: "EXPERIENCE", href: "#experience" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/irfan24-sys",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammed-irfan-24gmailcom/",
    icon: Globe,
  },
  {
    label: "Email",
    href: "mailto:irfanayanikkad24@gmail.com",
    icon: Mail,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("HOME");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let currentSection = "HOME";

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section) {
          const rect = section.getBoundingClientRect();

          if (rect.top <= 180 && rect.bottom >= 180) {
            currentSection = link.name;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-[#D4AF37]/30 bg-[#F7F0DF]/95 shadow-[0_5px_25px_rgba(17,17,17,0.08)] backdrop-blur-xl"
          : "bg-[#F7F0DF]/95"
      }`}
    >
      <nav className="mx-auto flex h-[76px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-14">

        {/* BRAND */}
        <Link
          href="#home"
          onClick={closeMenu}
          className="group flex shrink-0 items-center gap-2"
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            className="font-serif text-[27px] font-black tracking-[-1.5px] text-[#A50018]"
          >
            IRFAN.
          </motion.span>

          <span className="hidden text-[12px] font-medium tracking-wide text-[#34302D] sm:block">
            - FULL STACK DEVELOPER
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex xl:gap-9">
          {navLinks.map((link, index) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Link
                href={link.href}
                className={`group relative block py-2 text-[11px] font-bold tracking-[0.08em] transition-colors duration-300 ${
                  activeSection === link.name
                    ? "text-[#A50018]"
                    : "text-[#34302D] hover:text-[#A50018]"
                }`}
              >
                {link.name}

                <motion.span
                  className="absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#A50018]"
                  initial={false}
                  animate={{
                    width:
                      activeSection === link.name ? "100%" : "0%",
                  }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* SOCIAL ICONS + CONTACT */}
        <div className="hidden items-center gap-6 lg:flex">

          <div className="flex items-center gap-5 border-l border-[#D4AF37]/40 pl-6">

            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={
                    social.label !== "Email" ? "_blank" : undefined
                  }
                  rel={
                    social.label !== "Email"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  aria-label={social.label}
                  title={social.label}
                  whileHover={{ y: -4, scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-[#292521] transition-colors duration-300 hover:text-[#A50018]"
                >
                  <Icon size={18} strokeWidth={2.2} />
                </motion.a>
              );
            })}

          </div>

          {/* CONTACT BUTTON */}
          <Link
            href="#contact"
            className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-[#A50018] px-6 py-[13px] text-[10px] font-bold tracking-[0.12em] text-white shadow-[0_5px_15px_rgba(165,0,24,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#790013] hover:shadow-[0_8px_25px_rgba(165,0,24,0.3)]"
          >
            <span className="relative z-10">CONTACT</span>

            <ArrowUpRight
              size={15}
              className="relative z-10 transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-white/60 text-[#A50018] transition-all duration-300 hover:bg-[#A50018] hover:text-white lg:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={menuOpen ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#D4AF37]/30 bg-[#F7F0DF] shadow-lg lg:hidden"
          >
            <div className="flex flex-col px-6 pb-7 pt-3">

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between border-b border-[#D4AF37]/20 py-4 text-[12px] font-bold tracking-[0.15em] transition-all duration-300 hover:pl-3 ${
                      activeSection === link.name
                        ? "text-[#A50018]"
                        : "text-[#34302D] hover:text-[#A50018]"
                    }`}
                  >
                    {link.name}
                    <ArrowUpRight size={15} />
                  </Link>
                </motion.div>
              ))}

              <Link
                href="#contact"
                onClick={closeMenu}
                className="mt-6 flex items-center justify-center gap-3 rounded-full bg-[#A50018] py-4 text-[11px] font-bold tracking-[0.15em] text-white transition-colors hover:bg-[#790013]"
              >
                LET`S CONNECT
                <ArrowUpRight size={16} />
              </Link>

              {/* MOBILE SOCIAL ICONS */}
              <div className="mt-7 flex items-center justify-center gap-9">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={
                        social.label !== "Email" ? "_blank" : undefined
                      }
                      rel={
                        social.label !== "Email"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={social.label}
                      whileHover={{ y: -4, scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      className="text-[#34302D] transition-colors hover:text-[#A50018]"
                    >
                      <Icon size={21} />
                    </motion.a>
                  );
                })}
              </div>

              <p className="mt-6 text-center font-mono text-[9px] tracking-widest text-[#8B8175]">
                CONNECT WITH IRFAN
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
