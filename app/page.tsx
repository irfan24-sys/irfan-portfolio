
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import emailjs from "@emailjs/browser";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "motion/react";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MoveUpRight,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  Layers3,
  Send,
  Terminal,
  X,
} from "lucide-react";


// DATA


const skills = [
  {
    category: "FRONTEND",
    icon: Code2,
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "BACKEND",
    icon: Terminal,
    items: ["Node.js", "Express.js", "REST APIs", "Authentication", "CRUD Operations"],
  },
  {
    category: "DATABASE",
    icon: Layers3,
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    category: "TOOLS & AI",
    icon: Sparkles,
    items: ["Git", "GitHub", "Postman", "Docker", "n8n", "Ollama"],
  },
];

const projects = [
  {
    number: "01",
    name: "PRODUCT HUB",
    category: "E-COMMERCE APPLICATION",
    description:
      "A full-stack e-commerce platform featuring product management, user authentication, shopping cart functionality, REST APIs and MongoDB integration.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Next.js"],
    color: "#A50018",
    websiteUrl: "https://product-app-sand-pi.vercel.app/",
  },
  {
    number: "02",
    name: "HIRENEST",
    category: "JOB PORTAL PLATFORM",
    description:
      "A modern job portal connecting job seekers and employers with job listings, applications, employer verification, dashboards and interview scheduling.",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"],
    color: "#D4AF37",
    websiteUrl: "https://hire-nest-frontend-phi.vercel.app",
  },
  {
    number: "03",
    name: "HANDY HUB",
    category: "SERVICE PROVIDER PLATFORM",
    description:
      "A platform designed to connect customers with local professionals such as electricians, plumbers and carpenters.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    color: "#A50018",
    websiteUrl: "https://handy-hub-frontend.vercel.app/", // Add Handy Hub website URL
  },
];

const experiences = [
  {
    number: "01",
    role: "MERN STACK DEVELOPER INTERN",
    company: "Limenzy Technologies",
    period: "SEPTEMBER 2026 — PRESENT",
    description:
      "Working on full-stack web application development, building responsive interfaces, REST APIs, database integration and modern application features.",
    technologies: ["React", "Next.js", "Node.js", "MongoDB", "Express.js"],
  },
  {
    number: "02",
    role: "FULL STACK DEVELOPMENT INTERN",
    company: "Thaniya Technologies",
    period: "JUNE 2024 — AUGUST 2024",
    description:
      "Gained practical experience in frontend and backend development, implementing web application features, debugging and testing.",
    technologies: ["HTML", "CSS", "JavaScript", "Web Development"],
  },
];


// REVEAL ANIMATION

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reducedMotion ? 0 : 0.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


// MAGNETIC BUTTON

function MagneticButton({
  children,
  href,
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 180, damping: 15 });
  const springY = useSpring(y, { stiffness: 180, damping: 15 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();

    x.set((e.clientX - rect.left - rect.width / 2) * 0.18);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.18);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      href={href}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}


// CUSTOM CURSOR

function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, {
    stiffness: 500,
    damping: 40,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 500,
    damping: 40,
  });

  useEffect(() => {
    if (reducedMotion) return;

    const move = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      setHovered(!!target.closest("a, button, [data-cursor]"));
    };

    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [mouseX, mouseY, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      <motion.div
        animate={{
          width: hovered ? 35 : 9,
          height: hovered ? 35 : 9,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="rounded-full bg-[#A50018] mix-blend-multiply"
      />
    </motion.div>
  );
}

// ROTATING ORBIT

function OrbitAnimation() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute left-1/2 top-[43%] z-0 aspect-square w-[min(85vw,660px)] -translate-x-1/2 -translate-y-1/2">
      <motion.div
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 rounded-full border border-[#D4AF37]/35"
      />

      <motion.div
        animate={reducedMotion ? undefined : { rotate: -360 }}
        transition={{
          duration: 55,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-[5%] rounded-full border border-dashed border-[#A50018]/20"
      />

      <motion.div
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-[11%] rounded-full border border-[#D4AF37]/20"
      />

      <span className="absolute left-[14%] top-[30%] h-2 w-2 rounded-full bg-[#A50018]" />
      <span className="absolute right-[17%] top-[48%] h-2 w-2 rounded-full bg-[#D4AF37]" />
      <span className="absolute bottom-[17%] left-[50%] h-2 w-2 rounded-full bg-[#A50018]" />
    </div>
  );
}


// FLOATING INFORMATION CARD


function FloatingCard({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8 }}
      className={`rounded-2xl border border-[#D4AF37]/30 bg-[#FFFDF7]/90 p-4 shadow-[0_12px_40px_rgba(40,30,20,0.08)] backdrop-blur-md ${className}`}
    >
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// HERO SECTION

function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 80,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 80,
    damping: 20,
  });

  const nameX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const nameY = useTransform(smoothY, [-1, 1], [-12, 12]);

  const characterX = useTransform(smoothX, [-1, 1], [14, -14]);
  const characterY = useTransform(smoothY, [-1, 1], [12, -12]);

  const orbitX = useTransform(smoothX, [-1, 1], [-9, 9]);
  const orbitY = useTransform(smoothY, [-1, 1], [-9, 9]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const characterScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 0.72]
  );

  const characterScrollY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 100]
  );

  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set((e.clientX - rect.left - rect.width / 2) / (rect.width / 2));
    mouseY.set((e.clientY - rect.top - rect.height / 2) / (rect.height / 2));
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const firstName = "MUHAMMED";
  const lastName = "IRFAN";

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="relative flex min-h-[850px] h-screen max-h-[1100px] w-full flex-col overflow-hidden bg-[#F7F4EC] pt-[76px] md:min-h-[760px]"
    >
      {/* BACKGROUND GRID */}

      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E6E0D5 1px, transparent 1px), linear-gradient(to bottom, #E6E0D5 1px, transparent 1px)",
          backgroundSize: "75px 75px",
        }}
      />

      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute left-1/2 top-[40%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/[0.06] blur-[100px]" />

      {/* ORBIT */}

      <motion.div
        style={{ x: orbitX, y: orbitY }}
        className="absolute left-1/2 top-[43%] z-0 w-full -translate-x-1/2 -translate-y-1/2"
      >
        <OrbitAnimation />
      </motion.div>

      {/* SIDE LABELS */}

      <div className="absolute left-6 top-[42%] z-20 hidden font-mono text-[10px] leading-5 text-[#777269] xl:block">
        <p>DEV // 2026</p>
        <p>FULL STACK</p>
        <p>CREATIVE CODE</p>
      </div>

      <div className="absolute right-6 top-[42%] z-20 hidden text-right font-mono text-[10px] leading-5 text-[#777269] xl:block">
        <p>FPS: 60</p>
        <p>INTERACTIVE</p>
        <p>EXPERIENCE</p>
      </div>

      {/* TOP BADGES */}

      <div className="absolute left-[12%] top-[20%] z-40 hidden md:block">
        <FloatingCard delay={0.4} className="!rounded-full !px-5 !py-2">
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-wider text-[#292522]">
            <span className="h-2 w-2 rounded-full bg-[#A50018]" />
            PORTFOLIO 2026
          </div>
        </FloatingCard>
      </div>

      <div className="absolute right-[14%] top-[17%] z-40 hidden md:block">
        <FloatingCard delay={0.6} className="!rounded-full !px-5 !py-2">
          <div className="flex items-center gap-2 font-mono text-[10px] font-bold text-[#292522]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-600" />
            AVAILABLE FOR OPPORTUNITIES
          </div>
        </FloatingCard>
      </div>

      {/* MAIN CONTENT */}

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 items-center justify-center">

        {/* LEFT FLOATING CARD */}

        <div className="absolute left-[7%] top-[57%] z-40 hidden w-[205px] -translate-y-1/2 lg:block">
          <FloatingCard delay={0.8}>
            <div className="flex flex-wrap gap-2">
              {["MERN STACK", "CREATIVE DEVELOPER", "INTERACTIVE WEB"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#E6DFD0] bg-[#F7F4EC] px-3 py-1.5 text-[9px] font-bold text-[#403B34]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="my-3 h-px bg-[#E8E1D4]" />

            <p className="mb-2 font-mono text-[9px] text-[#9A9285]">
              RECENT PROJECT
            </p>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-12 items-center justify-center rounded-lg bg-[#201D1C] text-white">
                <Code2 size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#25211D]">HIRENEST</p>
                <p className="text-[8px] text-[#8D8579]">PROJECT ARCHIVE 02</p>
              </div>
              <ArrowUpRight size={14} className="ml-auto text-[#A50018]" />
            </div>
          </FloatingCard>
        </div>

        {/* RIGHT FLOATING CARD */}

        <div className="absolute right-[7%] top-[62%] z-40 hidden w-[200px] -translate-y-1/2 lg:block">
          <FloatingCard delay={1}>
            <p className="mb-3 font-mono text-[9px] font-bold text-[#8D8579]">
              TECHNOLOGY STACK
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                ["NEXT.JS", "#171717"],
                ["REACT", "#61DAFB"],
                ["NODE.JS", "#339933"],
                ["MONGODB", "#47A248"],
                ["TYPESCRIPT", "#3178C6"],
              ].map(([name, color]) => (
                <span
                  key={name}
                  className="flex items-center gap-1.5 rounded-full border border-[#E8E1D4] bg-white px-2.5 py-1.5 text-[9px] font-bold text-[#39342D]"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: color }}
                  />
                  {name}
                </span>
              ))}
            </div>
          </FloatingCard>
        </div>

        {/* OVERSIZED NAME */}

        <motion.div
          style={{ x: nameX, y: nameY }}
          className="absolute left-0 top-[39%] z-20 w-full -translate-y-1/2 px-2 text-center sm:px-5"
        >
          <div className="flex flex-col items-center">
            <h1
              aria-label="Muhammed Irfan"
              className="font-serif text-[clamp(3.2rem,10.5vw,10.5rem)] font-black leading-[0.85] tracking-[-0.075em] text-[#A50018] sm:whitespace-nowrap"
            >
              {firstName.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={
                    reducedMotion ? false : { opacity: 0, y: 80 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reducedMotion ? 0 : 0.3 + index * 0.07,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -14, color: "#D4AF37" }
                  }
                  className="inline-block cursor-default"
                >
                  {letter}
                </motion.span>
              ))}
            </h1>

            <h2 className="mt-3 font-serif text-[clamp(3.4rem,9.5vw,9.5rem)] font-black leading-[0.85] tracking-[-0.07em] text-[#171514] sm:whitespace-nowrap">
              {lastName.split("").map((letter, index) => (
                <motion.span
                  key={index}
                  initial={
                    reducedMotion ? false : { opacity: 0, y: 80 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: reducedMotion ? 0 : 0.85 + index * 0.08,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -14, color: "#A50018" }
                  }
                  className="inline-block cursor-default"
                >
                  {letter}
                </motion.span>
              ))}
            </h2>
          </div>
        </motion.div>

        {/* CHARACTER IMAGE */}

        <motion.div
          style={
            reducedMotion
              ? undefined
              : {
                  x: characterX,
                  y: characterScrollY,
                  scale: characterScale,
                }
          }
          initial={reducedMotion ? false : { opacity: 0, y: 65 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute bottom-[3%] left-1/2 z-30 flex h-[68%] w-full -translate-x-1/2 items-end justify-center md:h-[79%]"
        >
          <Image
            src="/irfan.webp"
            alt="Muhammed Irfan cartoon character"
            width={756}
            height={1536}
            priority
            sizes="(max-width: 768px) 75vw, 420px"
            className="h-full w-auto max-w-[78vw] object-contain object-bottom drop-shadow-[0_20px_25px_rgba(30,20,10,0.13)]"
          />
        </motion.div>

        {/* SMALL EXPLORE BADGE */}

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.7 }}
          className="absolute right-[12%] top-[36%] z-40 hidden md:block"
        >
          <motion.a
            href="#projects"
            whileHover={{ rotate: -12, scale: 1.1 }}
            className="flex h-[105px] w-[105px] items-center justify-center rounded-full border border-[#A50018]/40 bg-[#A50018] text-center text-white shadow-[0_10px_30px_rgba(165,0,24,0.2)]"
          >
            <div>
              <Sparkles size={20} className="mx-auto mb-2" />
              <p className="font-mono text-[9px] leading-4">
                CLICK TO EXPLORE
                <br />
                MY WORK
              </p>
            </div>
          </motion.a>
        </motion.div>
      </div>

      {/* BOTTOM CONTENT */}

      <div className="relative z-40 mx-auto mb-5 flex w-full max-w-[1500px] flex-col items-center justify-between gap-4 px-6 sm:mb-8 md:flex-row">

        <MagneticButton
          href="#about"
          className="group flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#FFFDF7]/90 px-5 py-3 text-[10px] font-bold text-[#292522] shadow-md transition-colors hover:bg-[#A50018] hover:text-white"
        >
          <ArrowDown size={15} />
          SCROLL TO DISCOVER
          <ArrowDown size={14} />
        </MagneticButton>

        <div className="flex items-center gap-1 rounded-full border border-[#D4AF37]/40 bg-[#FFFDF7]/90 p-1.5 shadow-md">
          <span className="px-3 font-mono text-[9px] text-[#8C8478]">
            EXPLORE
          </span>

          <a
  href="https://www.linkedin.com/in/muhammed-irfan-24gmailcom/"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-2 rounded-full px-3 py-2 text-[10px] font-bold transition hover:bg-[#F1E9DC]"
>
  <Globe size={14} />
  LINKEDIN
</a>

          <a
            href="mailto:irfanayanikkad24@gmail.com"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-[10px] font-bold transition hover:bg-[#F1E9DC]"
          >
            <Mail size={14} /> EMAIL
          </a>
        </div>

        <MagneticButton
          href="#contact"
          className="group flex items-center gap-3 rounded-full border border-[#D4AF37]/40 bg-[#FFFDF7]/90 px-5 py-3 text-[10px] font-bold text-[#292522] shadow-md transition-colors hover:bg-[#A50018] hover:text-white"
        >
          <span className="h-2 w-2 rounded-full bg-[#A50018] group-hover:bg-white" />
          LET&apos;S WORK TOGETHER
          <ArrowUpRight size={14} />
        </MagneticButton>
      </div>
    </section>
  );
}


// ABOUT SECTION


function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#171514] px-6 py-28 text-[#F7F4EC] md:px-14 md:py-36"
    >
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#A50018]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1250px]">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.3em] text-[#D4AF37]">
            01 / ABOUT ME
          </p>

          <h2 className="max-w-4xl font-serif text-5xl font-black leading-[1.05] tracking-tight md:text-8xl">
            A LITTLE ABOUT
            <span className="text-[#A50018]"> ME.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2 md:items-end">
          <Reveal delay={0.15}>
            <p className="text-lg leading-9 text-[#D0C9BD] md:text-xl">
              I&apos;m Muhammed Irfan, a Computer Science graduate and
              Full Stack Developer who enjoys creating modern,
              responsive and practical digital experiences.
              I work with the MERN stack and modern frontend
              technologies to turn ideas into useful applications.
            </p>

            <p className="mt-6 text-base leading-8 text-[#A8A095]">
              I enjoy learning new technologies, solving problems,
              developing real-world projects and continuously
              improving my technical skills.
            </p>

            <Link
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 border-b border-[#D4AF37] pb-2 text-sm font-bold text-[#D4AF37] transition hover:gap-5"
            >
              LET&apos;S CONNECT <ArrowUpRight size={16} />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1">
            {[
              ["01", "FULL STACK DEVELOPMENT"],
              ["02", "PROBLEM SOLVING"],
              ["03", "CONTINUOUS LEARNING"],
            ].map(([number, title], index) => (
              <Reveal key={number} delay={index * 0.12}>
                <div className="flex items-center gap-5 border-b border-white/15 py-6">
                  <span className="font-mono text-sm text-[#A50018]">
                    {number}
                  </span>
                  <h3 className="text-sm font-bold tracking-wider">
                    {title}
                  </h3>
                  <ArrowUpRight className="ml-auto text-[#D4AF37]" size={18} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


// SKILLS SECTION


function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#F7F4EC] px-6 py-28 md:px-14 md:py-36"
    >
      <div className="mx-auto max-w-[1250px]">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.3em] text-[#A50018]">
            02 / TECHNOLOGIES
          </p>

          <h2 className="font-serif text-5xl font-black tracking-tight text-[#171514] md:text-8xl">
            MY TECH <span className="text-[#A50018]">STACK.</span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#777066]">
            Technologies and tools I use to design, build and
            develop modern web applications.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <Reveal key={skill.category} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -7 }}
                  className="group h-full rounded-2xl border border-[#E5DDCE] bg-[#FFFDF7] p-7 shadow-[0_8px_25px_rgba(30,20,10,0.03)] transition-shadow hover:shadow-[0_18px_45px_rgba(165,0,24,0.08)] md:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A50018]/10 text-[#A50018]">
                      <Icon size={23} />
                    </div>

                    <span className="font-mono text-xs text-[#B2A998]">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mb-6 mt-7 text-sm font-black tracking-[0.15em] text-[#24201D]">
                    {skill.category}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#E6DFD2] bg-[#F7F4EC] px-3 py-2 text-xs font-medium text-[#504A41] transition-colors hover:border-[#A50018] hover:text-[#A50018]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


// PROJECTS SECTION


function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#EDE7DA] px-6 py-28 md:px-14 md:py-36"
    >
      <div className="mx-auto max-w-[1250px]">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.3em] text-[#A50018]">
            03 / SELECTED WORK
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="font-serif text-5xl font-black leading-tight tracking-tight text-[#171514] md:text-8xl">
              THINGS I&apos;VE
              <br />
              <span className="text-[#A50018]">BUILT.</span>
            </h2>

            <p className="max-w-xs text-sm leading-7 text-[#777066]">
              A collection of projects that represent my learning,
              creativity and experience in full-stack development.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-7">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.1}>
              <motion.article
                whileHover={{ y: -5 }}
                style={{ transformPerspective: 1000 }}
                className="group grid overflow-hidden rounded-2xl border border-[#DCD3C3] bg-[#FFFDF7] shadow-sm md:grid-cols-[0.9fr_1.1fr]"
              >
                {/* PROJECT VISUAL */}

                <div
                  className="relative flex min-h-[260px] items-center justify-center overflow-hidden p-8 md:min-h-[340px]"
                  style={{ backgroundColor: project.color }}
                >
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.15 }}
                    transition={{ duration: 0.5 }}
                    className="absolute h-64 w-64 rounded-full border border-white/20"
                  />

                  <div className="absolute h-48 w-48 rounded-full border border-white/20" />

                  <div className="relative z-10 text-center text-white">
                    <p className="font-mono text-xs tracking-[0.3em] opacity-70">
                      PROJECT {project.number}
                    </p>

                    <h3 className="mt-5 font-serif text-4xl font-black tracking-tight md:text-5xl">
                      {project.name}
                    </h3>

                    <p className="mt-4 text-[10px] font-bold tracking-[0.2em] opacity-70">
                      {project.category}
                    </p>

                    <Code2 className="mx-auto mt-7 opacity-70" size={35} />
                  </div>
                </div>

                {/* PROJECT DETAILS */}

                <div className="flex flex-col justify-between p-7 md:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#A50018]">
                        PROJECT / {project.number}
                      </span>
                      <ArrowUpRight
                        size={22}
                        className="text-[#A50018] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </div>

                    <h3 className="mt-7 font-serif text-3xl font-black text-[#211D19] md:text-4xl">
                      {project.name}
                    </h3>

                    <p className="mt-5 max-w-lg text-sm leading-8 text-[#777066]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-9">
                    <p className="mb-4 font-mono text-[10px] font-bold tracking-[0.2em] text-[#A50018]">
                      TECHNOLOGIES USED
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-[#E4DCCF] px-3 py-2 text-[10px] font-semibold text-[#504A41]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-full bg-[#A50018] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#790013]"
                      >
                        DISCUSS PROJECT <ArrowUpRight size={15} />
                      </a>

                     {project.websiteUrl && (
  <a
    href={project.websiteUrl}
    target="_blank"
    rel="noopener noreferrer"
    onClick={(e) => {
      e.stopPropagation();
    }}
    className="inline-flex items-center gap-2 rounded-full border border-[#D8CEBD] px-5 py-3 text-xs font-bold text-[#292522] transition hover:border-[#A50018] hover:text-[#A50018]"
  >
    <Globe size={15} />
    VISIT LIVE WEBSITE
    <ArrowUpRight size={14} />
  </a>
)}
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}


// EXPERIENCE SECTION


function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#171514] px-6 py-28 text-[#F7F4EC] md:px-14 md:py-36"
    >
      <div className="mx-auto max-w-[1250px]">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.3em] text-[#D4AF37]">
            04 / CAREER JOURNEY
          </p>

          <h2 className="font-serif text-5xl font-black leading-tight md:text-8xl">
            MY PROFESSIONAL
            <span className="text-[#A50018]"> JOURNEY.</span>
          </h2>
        </Reveal>

        <div className="relative mt-20 space-y-12">
          <div className="absolute bottom-0 left-[19px] top-0 w-px bg-[#D4AF37]/30" />

          {experiences.map((experience, index) => (
            <Reveal key={experience.number} delay={index * 0.15}>
              <div className="relative grid gap-6 pl-12 md:grid-cols-[0.35fr_1fr] md:gap-14">
                <span className="absolute left-[12px] top-1 h-4 w-4 rounded-full border-[3px] border-[#171514] bg-[#A50018] ring-2 ring-[#D4AF37]/50" />

                <div>
                  <p className="font-mono text-xs tracking-wider text-[#D4AF37]">
                    {experience.period}
                  </p>
                  <p className="mt-4 font-mono text-xs text-[#82796E]">
                    EXPERIENCE / {experience.number}
                  </p>
                </div>

                <div className="border-b border-white/15 pb-12">
                  <h3 className="font-serif text-2xl font-bold md:text-4xl">
                    {experience.role}
                  </h3>

                  <p className="mt-3 text-lg font-semibold text-[#A50018]">
                    {experience.company}
                  </p>

                  <p className="mt-6 max-w-2xl text-sm leading-8 text-[#BDB5A9]">
                    {experience.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-white/15 px-3 py-2 text-[10px] text-[#D8D0C4]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* EDUCATION */}

        <Reveal>
          <div className="mt-28 border-t border-white/15 pt-16">
            <div className="flex items-center gap-3 text-[#D4AF37]">
              <GraduationCap size={24} />
              <p className="font-mono text-xs tracking-[0.25em]">
                EDUCATION
              </p>
            </div>

            <div className="mt-9 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-serif text-2xl font-bold">
                  B.E. Computer Science
                </h3>
                <p className="mt-3 text-sm text-[#BDB5A9]">
                  Srinivas Institute of Technology, Mangalore
                </p>
                <p className="mt-2 font-mono text-xs text-[#D4AF37]">
                  2022 — 2026
                </p>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold">
                  CCNA Certifications
                </h3>
                <p className="mt-3 text-sm text-[#BDB5A9]">
                  Switching, Routing and Wireless Essentials
                </p>
                <p className="mt-2 font-mono text-xs text-[#D4AF37]">
                  CISCO
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}


// CONTACT SECTION



function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.currentTarget;
  const formData = new FormData(form);

  const templateParams = {
    from_name: String(formData.get("name") || ""),
    from_email: String(formData.get("email") || ""),
    subject: String(formData.get("subject") || ""),
    message: String(formData.get("message") || ""),
  };

  try {
    setStatus("sending");

    
const serviceId = "service_8a09dxg";
const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

console.log("EmailJS configuration:", {
  serviceId,
  templateId,
  publicKeyExists: !!publicKey,
});

if (!templateId || !publicKey) {
  throw new Error("EmailJS credentials are missing. Check .env.local");
}

await emailjs.send(
  serviceId,
  templateId,
  templateParams,
  {
    publicKey: publicKey.trim(),
  }
);


    setStatus("success");
    form.reset();

  } catch (error) {
    console.error("EmailJS Error:", error);
    setStatus("error");
  }
};


  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#A50018] px-6 py-28 text-white md:px-14 md:py-36"
    >
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
      <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

      <div className="relative mx-auto grid max-w-[1250px] gap-16 md:grid-cols-2">
        <Reveal>
          <p className="mb-5 font-mono text-xs tracking-[0.3em] text-[#F1D58B]">
            05 / GET IN TOUCH
          </p>

          <h2 className="font-serif text-5xl font-black leading-[1.05] md:text-7xl">
            Let&apos;s BUILD
            <br />
            SOMETHING
            <br />
            GREAT.
          </h2>

          <p className="mt-8 max-w-md text-base leading-8 text-white/75">
            Have an idea, an opportunity or a project in mind?
            Let&apos;s connect and create something meaningful together.
          </p>

          <div className="mt-12 space-y-5">
            <a
              href="mailto:irfanayanikkad24@gmail.com"
              className="flex items-center gap-4 text-sm transition hover:translate-x-2"
            >
              <Mail size={19} className="text-[#F1D58B]" />
              irfanayanikkad24@gmail.com
            </a>

            <div className="flex items-center gap-4 text-sm">
              <MapPin size={19} className="text-[#F1D58B]" />
              Kerala, India
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/20 bg-[#790013]/50 p-7 backdrop-blur-md md:p-9"
          >
            <h3 className="mb-8 font-serif text-3xl font-bold">
              Send a message.
            </h3>

            <div className="space-y-5">
              {[
                { label: "YOUR NAME", name: "name", type: "text" },
                { label: "YOUR EMAIL", name: "email", type: "email" },
                { label: "SUBJECT", name: "subject", type: "text" },
              ].map((field) => (
                <label key={field.name} className="block">
                  <span className="mb-2 block font-mono text-[10px] tracking-wider text-white/65">
                    {field.label}
                  </span>

                  <input
                    required
                    name={field.name}
                    type={field.type}
                    className="w-full border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#F1D58B]"
                  />
                </label>
              ))}

              <label className="block">
                <span className="mb-2 block font-mono text-[10px] tracking-wider text-white/65">
                  YOUR MESSAGE
                </span>

                <textarea
                  required
                  name="message"
                  rows={4}
                  className="w-full resize-none border-b border-white/30 bg-transparent py-3 text-sm text-white outline-none transition focus:border-[#F1D58B]"
                />
              </label>

              {status === "success" && (
                <p className="text-sm text-white-300">
                  ✓ Message sent successfully! I`ll get back to you soon.
                </p>
              )}

              {status === "error" && (
                <p className="text-sm text-white-200">
                  Something went wrong. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="group mt-5 flex w-full items-center justify-between rounded-full bg-[#F7F4EC] px-6 py-4 text-xs font-black tracking-wider text-[#A50018] transition hover:bg-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending"
                  ? "SENDING MESSAGE..."
                  : status === "success"
                  ? "SEND ANOTHER MESSAGE"
                  : "SEND MESSAGE"}

                <Send
                  size={17}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}


// FOOTER


function Footer() {
  return (
    <footer className="bg-[#11100F] px-6 py-9 text-white md:px-14">
      <div className="mx-auto flex max-w-[1250px] flex-col items-center justify-between gap-5 md:flex-row">
        <div>
          <h3 className="font-serif text-2xl font-black text-[#A50018]">
            IRFAN.
          </h3>
          <p className="mt-1 font-mono text-[10px] text-[#9D958A]">
            FULL STACK DEVELOPER
          </p>
        </div>

        <p className="text-center text-[10px] text-[#9D958A]">
          DESIGNED & BUILT WITH PASSION BY MUHAMMED IRFAN.
        </p>

        <a
          href="#home"
          className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] transition hover:-translate-y-1"
        >
          BACK TO TOP <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="mx-auto mt-8 max-w-[1250px] border-t border-white/10 pt-5 text-center font-mono text-[9px] text-[#777066]">
        ©  MUHAMMED IRFAN. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}


// MAIN PAGE


export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#F7F4EC]">
      <CustomCursor />

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Contact />

      <Footer />
    </main>
  );
}
