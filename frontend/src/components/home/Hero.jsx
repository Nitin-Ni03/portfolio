import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Mail, Phone, ArrowDown, ChevronRight, Palette, Code2, Sparkles } from "lucide-react";
import { Github, Linkedin } from "../common/BrandIcons";
import ThreeDCard from "../common/ThreeDCard";
import { personalInfo } from "../data/Data";
import splitCharacterImg from "../../assets/split-character.jpg";

const ROLES = [
  "Visual & UI Designer",
  "Full Stack Developer",
  "Video & Motion Editor",
  "AI-Powered Creator",
];

const Hero = () => {
  const [roleText, setRoleText] = useState("");
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeHalf, setActiveHalf] = useState("both"); // "both" | "design" | "dev"

  useEffect(() => {
    const currentFullText = ROLES[currentRoleIndex];

    if (!isDeleting && roleText === currentFullText) {
      const pauseTimer = setTimeout(() => setIsDeleting(true), 1500);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting && roleText === "") {
      const nextTimer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 150);
      return () => clearTimeout(nextTimer);
    }

    const delay = isDeleting ? 40 : 100;
    const stepTimer = setTimeout(() => {
      setRoleText((prev) =>
        isDeleting
          ? currentFullText.substring(0, prev.length - 1)
          : currentFullText.substring(0, prev.length + 1)
      );
    }, delay);

    return () => clearTimeout(stepTimer);
  }, [roleText, isDeleting, currentRoleIndex]);

  const handleScrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  // Stagger animations variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background glow filters */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-glow-orange blur-3xl pulse-glow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-glow-purple blur-3xl pulse-glow -z-10" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Text Area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 flex flex-col justify-center text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900/60 border border-slate-800 backdrop-blur-sm w-fit mb-6">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">
              Design &bull; Development &bull; AI Workflow
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.1]"
          >
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-500 to-violet-600 text-glow-orange">{personalInfo.name}</span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-300 mb-6 h-10 flex items-center"
          >
            I am a&nbsp;
            <span className="text-orange-500 border-r-2 border-orange-500 pr-1 animate-pulse">
              {roleText}
            </span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mb-6 leading-relaxed font-light"
          >
            {personalInfo.summary}
          </motion.p>

          {/* Creative + Dev + AI Stack Pills */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-500/10 border border-orange-500/30 text-orange-300">
              <Palette className="w-3.5 h-3.5 text-orange-400" />
              Affinity &bull; Canva &bull; DaVinci Resolve
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 border border-violet-500/30 text-violet-300">
              <Code2 className="w-3.5 h-3.5 text-violet-400" />
              React &bull; Java &bull; Spring Boot
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/10 border border-sky-500/30 text-sky-300">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              Claude &bull; ChatGPT
            </span>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-10">
            <button
              onClick={handleScrollToProjects}
              className="flex items-center space-x-2 px-7 py-3.5 rounded-full font-bold bg-gradient-to-r from-orange-500 to-violet-600 text-white hover:shadow-lg hover:shadow-orange-500/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>View Projects</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={handleScrollToContact}
              className="flex items-center space-x-2 px-7 py-3.5 rounded-full font-bold bg-slate-900/80 hover:bg-slate-900 text-white border border-slate-800 hover:border-slate-700 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Social Icons & Contact Info */}
          <motion.div variants={itemVariants} className="flex items-center space-x-6">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-full bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
              className="p-3 rounded-full bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 transition-all duration-300 hover:-translate-y-1"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Split Design + Development Male Character Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 60, damping: 15, delay: 0.4 }}
          className="lg:col-span-6 flex justify-center perspective-1000 w-full"
        >
          <ThreeDCard className="w-full max-w-[460px] overflow-hidden rounded-3xl" maxTilt={12}>
            <div className="relative bg-[#030712] rounded-3xl overflow-hidden select-none">
              {/* Top Dual-Mode Header */}
              <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setActiveHalf(activeHalf === "design" ? "both" : "design")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md border transition-all cursor-pointer ${
                    activeHalf === "design"
                      ? "bg-orange-500/25 border-orange-400 text-orange-200 shadow-lg shadow-orange-500/20"
                      : "bg-slate-950/70 border-orange-500/30 text-orange-300 hover:border-orange-400"
                  }`}
                >
                  <Palette className="w-3.5 h-3.5 text-orange-400" />
                  <span>Design</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveHalf("both")}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest backdrop-blur-md border transition-all cursor-pointer ${
                    activeHalf === "both"
                      ? "bg-white/10 border-white/25 text-white"
                      : "bg-slate-950/70 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  50 / 50
                </button>

                <button
                  type="button"
                  onClick={() => setActiveHalf(activeHalf === "dev" ? "both" : "dev")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider backdrop-blur-md border transition-all cursor-pointer ${
                    activeHalf === "dev"
                      ? "bg-violet-500/25 border-violet-400 text-violet-200 shadow-lg shadow-violet-500/20"
                      : "bg-slate-950/70 border-violet-500/30 text-violet-300 hover:border-violet-400"
                  }`}
                >
                  <span>Development</span>
                  <Code2 className="w-3.5 h-3.5 text-violet-400" />
                </button>
              </div>

              {/* Character Artwork Container */}
              <div className="relative aspect-square w-full overflow-hidden">
                <img
                  src={splitCharacterImg}
                  alt="Male creator split vertically: left half representing visual design and right half representing software development"
                  className="w-full h-full object-cover transition-transform duration-500"
                />

                {/* Interactive Left / Right Half Dimming & Hover Zones */}
                <div
                  onMouseEnter={() => setActiveHalf("design")}
                  onMouseLeave={() => setActiveHalf("both")}
                  className={`absolute inset-y-0 left-0 w-1/2 z-10 transition-all duration-300 ${
                    activeHalf === "dev" ? "bg-slate-950/65 backdrop-blur-[1px]" : "bg-transparent"
                  }`}
                />
                <div
                  onMouseEnter={() => setActiveHalf("dev")}
                  onMouseLeave={() => setActiveHalf("both")}
                  className={`absolute inset-y-0 right-0 w-1/2 z-10 transition-all duration-300 ${
                    activeHalf === "design" ? "bg-slate-950/65 backdrop-blur-[1px]" : "bg-transparent"
                  }`}
                />

                {/* Center Vertical Split Glow */}
                <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-white/50 to-transparent z-10" />

                {/* Bottom Gradient Fade */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent z-10" />
              </div>

              {/* Bottom Tool & Identity Bar */}
              <div className="relative z-20 px-5 pb-5 pt-2 bg-[#030712]/90 border-t border-slate-800/70">
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div
                    className={`p-2.5 rounded-xl border transition-all duration-300 ${
                      activeHalf === "dev"
                        ? "bg-slate-950/40 border-slate-800/50 opacity-50"
                        : "bg-orange-500/10 border-orange-500/25"
                    }`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-orange-400 mb-1">
                      Creative Suite
                    </p>
                    <p className="text-xs text-slate-200 font-medium leading-snug">
                      Affinity &bull; Canva &bull; DaVinci
                    </p>
                  </div>

                  <div
                    className={`p-2.5 rounded-xl border transition-all duration-300 ${
                      activeHalf === "design"
                        ? "bg-slate-950/40 border-slate-800/50 opacity-50"
                        : "bg-violet-500/10 border-violet-500/25"
                    }`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-violet-400 mb-1">
                      Code &amp; AI Stack
                    </p>
                    <p className="text-xs text-slate-200 font-medium leading-snug">
                      React &bull; Java &bull; Claude &bull; GPT
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ThreeDCard>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1.5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity duration-300" onClick={handleScrollToProjects}>
        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-orange-500" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
