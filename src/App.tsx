import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Zap,
  Briefcase,
  FileText,
  Search,
  Mail,
  Layout,
  Users,
  BookOpen,
  Code2,
  Trophy,
  MessageSquare,
  FolderKanban,
  Terminal,
  Cpu,
  Cloud,
  Shield,
  Database,
  ChevronRight,
  Star,
  Play,
  Menu,
  X,
  CheckCircle2,
  Rocket,
  TrendingUp,
  Target,
  GraduationCap,
  Heart,
} from "lucide-react";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.419-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}
import { cn } from "@/utils/cn";

// ─── Reusable Components ─────────────────────────────────────────────

const SectionBadge = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div
    className={cn(
      "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-wider",
      className
    )}
  >
    {children}
  </div>
);

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            let start = 0;
            const duration = 1500;
            const stepTime = Math.max(Math.floor(duration / value), 16);
            const timer = setInterval(() => {
              start += Math.ceil(value / (duration / stepTime));
              if (start >= value) {
                setCount(value);
                clearInterval(timer);
              } else {
                setCount(start);
              }
            }, stepTime);
          }
        });
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
};

const Button = ({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "outline" | "ghost" }) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-brand-600 to-violet-600 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:scale-[1.02]",
    secondary:
      "bg-slate-900 text-white shadow-lg shadow-slate-900/20 hover:shadow-slate-900/30 hover:scale-[1.02]",
    outline:
      "border-2 border-slate-200 bg-white/50 text-slate-700 hover:border-brand-300 hover:bg-white hover:text-brand-700",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  };
  return (
    <button
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 active:scale-95",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

// ─── Data ────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "AI Toolkit", href: "#tools" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Resources", href: "#resources" },
  { label: "Community", href: "#community" },
  { label: "Stories", href: "#testimonials" },
];

const STATS = [
  { value: 100000, suffix: "+", label: "Engineers", icon: Users },
  { value: 8, suffix: "", label: "Free AI Tools", icon: Sparkles },
  { value: 35, suffix: "+", label: "Interview Topics", icon: BookOpen },
  { value: 25, suffix: "+", label: "Company Guides", icon: Briefcase },
];

const TOOLS = [
  {
    icon: Target,
    title: "Job Ready Score",
    description: "Brutally honest AI score on your resume, LinkedIn & GitHub — with a personalised 90-day action plan.",
    tag: "New",
    color: "from-rose-500 to-orange-500",
    bg: "bg-rose-50",
  },
  {
    icon: Trophy,
    title: "Mock Interview",
    description: "AI-generated MCQ tests across 35+ topics — DSA, CS fundamentals, aptitude & more.",
    tag: "Most Popular",
    color: "from-amber-500 to-yellow-500",
    bg: "bg-amber-50",
  },
  {
    icon: FileText,
    title: "AI Resume Studio",
    description: "Score, edit & AI-improve your resume in one flow — download as PDF or DOC.",
    tag: "AI Powered",
    color: "from-brand-500 to-cyan-500",
    bg: "bg-brand-50",
  },
  {
    icon: LinkedinIcon,
    title: "LinkedIn Optimizer",
    description: "AI suggestions to improve headline, summary & skills so recruiters find you first.",
    tag: "AI Powered",
    color: "from-blue-600 to-brand-500",
    bg: "bg-blue-50",
  },
  {
    icon: Search,
    title: "AI Job Finder",
    description: "Searches 5+ live job boards, scores every job by fit, and tells you whether to apply.",
    tag: "New",
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
  },
  {
    icon: Mail,
    title: "Cover Letter AI",
    description: "Paste resume & JD — AI writes an ATS-optimised cover letter with keywords in seconds.",
    tag: "New",
    color: "from-violet-500 to-purple-500",
    bg: "bg-violet-50",
  },
  {
    icon: Layout,
    title: "Job Tracker",
    description: "Track every application in one Kanban board — status updates, interview prep links & more.",
    tag: "Free",
    color: "from-pink-500 to-rose-500",
    bg: "bg-pink-50",
  },
  {
    icon: GithubIcon,
    title: "GitHub Optimizer",
    description: "Full AI review of any GitHub profile — score, README feedback, repo analysis & quick-win plan.",
    tag: "New",
    color: "from-slate-700 to-slate-900",
    bg: "bg-slate-100",
  },
];

const ROADMAP_STEPS = [
  {
    step: "01",
    title: "Assess",
    desc: "Get your Job Ready Score and identify your exact gaps.",
    icon: Target,
  },
  {
    step: "02",
    title: "Prepare",
    desc: "Follow curated roadmaps, mock tests and company guides.",
    icon: BookOpen,
  },
  {
    step: "03",
    title: "Polish",
    desc: "Optimise resume, LinkedIn, GitHub and cover letters with AI.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Apply",
    desc: "Find the right jobs and track every application till offer.",
    icon: Briefcase,
  },
];

const RESOURCES = [
  {
    icon: Map,
    title: "Roadmaps",
    desc: "DSA, System Design, React, Backend, DevOps, ML & AI.",
    color: "bg-emerald-500",
  },
  {
    icon: MessageSquare,
    title: "Interview Questions",
    desc: "Curated Q&A for OOPs, JS, Python, React, DBMS, OS, SQL & more.",
    color: "bg-brand-500",
  },
  {
    icon: FolderKanban,
    title: "Company PYQs",
    desc: "Previous year questions from TCS, Wipro, Infosys, Amazon, Microsoft & more.",
    color: "bg-violet-500",
  },
  {
    icon: Trophy,
    title: "100 Days DSA",
    desc: "Community DSA contest series — compete, learn and win prizes.",
    color: "bg-amber-500",
  },
  {
    icon: Users,
    title: "Interview Experiences",
    desc: "Real experiences from engineers placed at top companies.",
    color: "bg-rose-500",
  },
  {
    icon: Briefcase,
    title: "Placement Kit",
    desc: "Cold email templates, resume guide, cover letters & FYP ideas.",
    color: "bg-cyan-500",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I just wanted to thank you for your material. It really helped me land a job at TCS. I'm very thankful for it.",
    name: "Jinal Mehta",
    role: "B.Tech, DJ Sanghvi College of Engineering",
    batch: "2025",
    result: "Landed a job at TCS",
  },
  {
    quote:
      "I want to express my deepest gratitude to the Let's Code community. The abundance of technical resources here is astounding.",
    name: "Kuldeep Panwar",
    role: "CSE, Indore Institute of Science and Technology",
    batch: "2025",
    result: "Accelerated learning journey",
  },
  {
    quote:
      "Your contributions have a positive impact on our education and career development, providing essential knowledge that has truly enriched our learning experience.",
    name: "Megha Chhapre",
    role: "B.Tech, Medicaps University Indore",
    batch: "2024",
    result: "Career development support",
  },
];

const COMMUNITIES = [
  { name: "DSA Masters", icon: Code2, members: "45k+" },
  { name: "Full Stack Hub", icon: Terminal, members: "28k+" },
  { name: "Cloud Computing", icon: Cloud, members: "18k+" },
  { name: "Open Source", icon: GithubIcon, members: "22k+" },
  { name: "AI/ML Engineers", icon: Cpu, members: "15k+" },
  { name: "Data Science", icon: Database, members: "12k+" },
  { name: "Cyber Security", icon: Shield, members: "10k+" },
  { name: "QA Community", icon: CheckCircle2, members: "8k+" },
];

const PARTNERS = [
  "CodeCrafts",
  "TopMate",
  "Notion",
  "Unstop",
  "MongoDB",
  "AWS Startup",
  "ByteByteGo",
  "Incommon.ai",
];

// Map icon components for resources
function Map({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

// ─── Sections ────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5"
      )}
    >
      <nav
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-all duration-300",
          scrolled
            ? "glass rounded-2xl shadow-xl shadow-slate-900/5"
            : "bg-transparent"
        )}
      >
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-lg shadow-brand-500/25">
            <Code2 className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900">
            Let&apos;s<span className="gradient-text"> Code</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost">Log in</Button>
          <Button>
            Get Started Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        <button
          className="rounded-lg p-2 text-slate-700 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-4 mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {link.label}
                </a>
              ))}
              <hr className="my-2 border-slate-100" />
              <Button variant="ghost" className="w-full justify-start">
                Log in
              </Button>
              <Button className="w-full">Get Started Free</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
      <div className="absolute inset-0 -z-10 grid-bg opacity-70" />
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-brand-300/20 blur-[100px] animate-pulse-glow" />
        <div className="absolute -right-40 bottom-20 h-[600px] w-[600px] rounded-full bg-violet-300/20 blur-[120px] animate-pulse-glow" style={{ animationDelay: "1s" }} />
        <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </motion.div>

      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <SectionBadge className="mb-6 border-brand-200 bg-brand-50 text-brand-700">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted by 1,00,000+ Engineers
            </SectionBadge>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Everything You Need to{" "}
              <span className="gradient-text">Land Your Dream Tech Job</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
              8 free AI career tools, 1000+ interview resources, company prep
              guides, job tracker, and a community of 1 lakh+ engineers — all in
              one place.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button className="h-14 px-8 text-base">
                Check Job Ready Score
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" className="h-14 px-8 text-base">
                <Play className="h-5 w-5" />
                Start Mock Interview
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span>100% Free</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span>No Sign-up Required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span>AI-Powered</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative mx-auto w-full max-w-lg">
              {/* Decorative blobs */}
              <div className="absolute -left-10 -top-10 h-72 w-72 rounded-full bg-gradient-to-br from-brand-400/30 to-violet-400/30 blur-2xl" />
              <div className="absolute -bottom-10 -right-10 h-72 w-72 rounded-full bg-gradient-to-br from-cyan-400/30 to-brand-400/30 blur-2xl" />

              {/* Main Card */}
              <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white/80 p-6 shadow-2xl shadow-brand-900/10 backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-lg">
                      <Target className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Job Ready Score</p>
                      <p className="text-xs text-slate-500">AI Analysis Complete</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">
                    82/100
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    { label: "Resume ATS", value: 88, color: "bg-brand-500" },
                    { label: "LinkedIn Profile", value: 76, color: "bg-blue-500" },
                    { label: "GitHub Activity", value: 82, color: "bg-slate-700" },
                    { label: "Skill Match", value: 90, color: "bg-violet-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
                        <span>{item.label}</span>
                        <span>{item.value}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.value}%` }}
                          transition={{ duration: 1.2, delay: 0.8 }}
                          className={cn("h-full rounded-full", item.color)}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-gradient-to-r from-brand-50 to-violet-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                    90-Day Action Plan
                  </p>
                  <ul className="mt-3 space-y-2">
                    {[
                      "Optimise resume headline for target roles",
                      "Add 3 projects with measurable impact",
                      "Solve 150 DSA problems on roadmap",
                    ].map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Floating mini cards */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-12 top-24 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl shadow-brand-900/10 backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Applications</p>
                    <p className="text-sm font-bold text-slate-900">47 Tracked</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-8 bottom-32 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-xl shadow-brand-900/10 backdrop-blur-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Mock Tests</p>
                    <p className="text-sm font-bold text-slate-900">12 Completed</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/50 p-6 transition-all hover:border-brand-200 hover:bg-white hover:shadow-xl hover:shadow-brand-900/5"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <stat.icon className="h-6 w-6" />
              </div>
              <p className="text-3xl font-bold text-slate-900 sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section id="tools" className="relative overflow-hidden bg-white py-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.07),transparent_50%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionBadge className="mb-4 border-violet-200 bg-violet-50 text-violet-700">
            <Zap className="h-3.5 w-3.5" />
            AI-Powered · Always Free
          </SectionBadge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Prepare Smarter, <br className="hidden sm:block" />
            <span className="gradient-text">Get Hired Faster</span>
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Eight free tools built to crack placements — from resume review to
            mock interviews and job tracking.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map((tool, index) => (
            <motion.div
              key={tool.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:shadow-xl hover:shadow-brand-900/8"
            >
              <div
                className={cn(
                  "mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg transition-transform group-hover:scale-110",
                  tool.color
                )}
              >
                <tool.icon className="h-6 w-6" />
              </div>
              <span className="mb-2 w-fit rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                {tool.tag}
              </span>
              <h3 className="mb-2 text-lg font-bold text-slate-900">{tool.title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{tool.description}</p>
              <div className="mt-auto pt-5">
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 transition-colors group-hover:text-brand-700">
                  Try now
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" className="px-8">
            Open Full AI Toolkit
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" className="relative bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <SectionBadge className="mb-4 border-emerald-200 bg-emerald-50 text-emerald-700">
            <TrendingUp className="h-3.5 w-3.5" />
            Your Placement Roadmap
          </SectionBadge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            From Student to <span className="gradient-text-cyan">Employed</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Every stage of your placement journey — covered in one platform.
          </p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-300 via-violet-300 to-cyan-300 lg:block" />

          <div className="space-y-12 lg:space-y-24">
            {ROADMAP_STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative flex flex-col items-center gap-6 lg:flex-row",
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                <div className={cn("flex-1", index % 2 === 0 ? "lg:text-right" : "lg:text-left")}>
                  <div
                    className={cn(
                      "rounded-3xl border border-white bg-white p-8 shadow-lg shadow-slate-900/5 transition-all hover:shadow-xl",
                      index % 2 === 0 ? "lg:ml-auto lg:mr-12" : "lg:ml-12 lg:mr-auto"
                    )}
                    style={{ maxWidth: "420px" }}
                  >
                    <h3 className="text-xl font-bold text-slate-900">{step.title}</h3>
                    <p className="mt-2 text-slate-600">{step.desc}</p>
                  </div>
                </div>

                <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-xl shadow-brand-500/30">
                  <step.icon className="h-7 w-7" />
                </div>

                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Opportunities() {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-brand-100/50 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionBadge className="mb-4 border-amber-200 bg-amber-50 text-amber-700">
              <Rocket className="h-3.5 w-3.5" />
              Opportunities
            </SectionBadge>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Trusted by 10,000+ <br />
              <span className="gradient-text">Job Seekers</span>
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Get daily job updates, premium batch-wise alerts & startup
              opportunities across India.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Daily job alerts on WhatsApp, Telegram & LinkedIn",
                "Premium batch-wise placement notifications",
                "Curated startup jobs including 100% remote & unicorns",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <p className="text-slate-700">{item}</p>
                </div>
              ))}
            </div>

            <Button className="mt-8">
              Explore Jobs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: "Free Job Updates", desc: "Direct apply links, zero spam.", icon: Search, color: "bg-blue-500" },
              { title: "Startup Opportunities", desc: "Bangalore, Hyderabad, Pune & remote.", icon: Rocket, color: "bg-violet-500" },
              { title: "Batch Alerts", desc: "2024 & 2025 hiring notifications.", icon: Users, color: "bg-emerald-500" },
              { title: "Remote & Unicorns", desc: "Product companies & high-growth startups.", icon: Star, color: "bg-amber-500" },
            ].map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition-all hover:border-brand-200 hover:bg-white hover:shadow-lg"
              >
                <div className={cn("mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-white shadow-lg", card.color)}>
                  <card.icon className="h-5 w-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">{card.title}</h4>
                <p className="mt-1 text-sm text-slate-500">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section id="resources" className="relative bg-slate-900 py-24 text-white">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(99,102,241,0.15),transparent_60%)]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <SectionBadge className="mb-4 border-slate-700 bg-slate-800 text-slate-300">
            <BookOpen className="h-3.5 w-3.5" />
            1000+ Free Resources
          </SectionBadge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Everything You Need <br />
            <span className="gradient-text-cyan">to Prepare</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-400">
            From DSA roadmaps to company-specific PYQs — all curated, all free.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCES.map((resource, index) => (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-slate-800 bg-slate-800/50 p-6 backdrop-blur-sm transition-all hover:border-slate-700 hover:bg-slate-800"
            >
              <div
                className={cn(
                  "mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-lg transition-transform group-hover:scale-110",
                  resource.color
                )}
              >
                <resource.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold">{resource.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{resource.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-white py-24">
      <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-violet-100/50 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <SectionBadge className="mb-4 border-rose-200 bg-rose-50 text-rose-700">
            <Heart className="h-3.5 w-3.5" />
            Student Success Stories
          </SectionBadge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            What Our <span className="gradient-text">Community Says</span>
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-3xl border border-slate-100 bg-slate-50 p-8 shadow-sm transition-all hover:shadow-xl"
            >
              <div className="mb-6 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-base leading-relaxed text-slate-700">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-600 text-sm font-bold text-white">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.result}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Community() {
  return (
    <section id="community" className="relative bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <SectionBadge className="mb-4 border-cyan-200 bg-cyan-50 text-cyan-700">
            <Users className="h-3.5 w-3.5" />
            Free to join · 24/7 Support · Instant Access
          </SectionBadge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Join Our <span className="gradient-text-cyan">Tech Communities</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Connect with like-minded developers in your area of interest.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMUNITIES.map((community, index) => (
            <motion.a
              key={community.name}
              href="#"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:border-brand-200 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <community.icon className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{community.name}</h4>
                <p className="text-xs text-slate-500">{community.members} members</p>
              </div>
              <ArrowRight className="ml-auto h-4 w-4 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-brand-500" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-slate-400">
          Our Partners & Collaborators
        </p>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee gap-12">
            {[...PARTNERS, ...PARTNERS].map((partner, i) => (
              <div
                key={`${partner}-${i}`}
                className="flex h-16 items-center justify-center rounded-xl bg-slate-50 px-8 text-lg font-bold text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden bg-slate-900 py-24 text-white">
      <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <GraduationCap className="mx-auto h-16 w-16 text-brand-400" />
        <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Ready to Crack Your Dream Placement?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
          Join 1,00,000+ engineers using Let&apos;s Code for free AI tools,
          roadmaps, and a supportive community.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button className="h-14 px-10 text-base">
            Get Started for Free
            <ArrowRight className="h-5 w-5" />
          </Button>
          <Button variant="outline" className="h-14 border-slate-600 bg-transparent px-10 text-base text-white hover:bg-slate-800 hover:text-white">
            Join Community
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const links = [
    {
      title: "Platform",
      items: ["AI Toolkit", "Mock Interviews", "Job Tracker", "Resources"],
    },
    {
      title: "Resources",
      items: ["DSA Roadmap", "Company PYQs", "Interview Experiences", "Placement Kit"],
    },
    {
      title: "Community",
      items: ["WhatsApp", "Telegram", "LinkedIn", "Discord"],
    },
    {
      title: "Company",
      items: ["About Us", "Careers", "Partner with Us", "Contact"],
    },
  ];

  return (
    <footer className="bg-slate-950 py-16 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white">
                <Code2 className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold text-white">
                Let&apos;s<span className="text-brand-400"> Code</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed">
              Free placement prep platform trusted by 1,00,000+ engineers across
              India.
            </p>
          </div>

          {links.map((group) => (
            <div key={group.title}>
              <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm transition-colors hover:text-brand-400">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-900 pt-8 sm:flex-row">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Let&apos;s Code. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Twitter", "LinkedIn", "Instagram", "YouTube"].map((social) => (
              <a key={social} href="#" className="text-sm transition-colors hover:text-brand-400">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main App ────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Tools />
        <Roadmap />
        <Opportunities />
        <Resources />
        <Testimonials />
        <Community />
        <Partners />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
