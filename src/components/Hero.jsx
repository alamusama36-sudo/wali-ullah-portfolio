import { motion, useReducedMotion } from "framer-motion";
import {
  LuGraduationCap,
  LuHardHat,
  LuCalculator,
  LuCalendarClock,
  LuMapPin,
  LuArrowUpRight,
} from "react-icons/lu";
import { profile } from "../data.js";

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const focus = [
  { icon: LuHardHat, label: "Site engineering" },
  { icon: LuCalendarClock, label: "Project scheduling" },
  { icon: LuCalculator, label: "Quantity & cost estimation" },
];

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="top" className="relative overflow-x-clip text-white">
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-500/25 blur-3xl"
        animate={reduce ? {} : { x: [0, -30, 0], y: [0, 24, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
        animate={reduce ? {} : { x: [0, 28, 0], y: [0, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="relative mx-auto grid max-w-[88rem] items-center gap-14 px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:px-12 lg:pb-24">
        <div>
          <motion.div
            custom={0}
            initial="hidden"
            animate="show"
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-white/10 px-4 py-1.5 text-sm font-medium text-sky-200"
          >
            <LuGraduationCap size={16} aria-hidden="true" />
            BSc Civil Engineer · Grade A
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-6 font-display text-[2.05rem] font-extrabold leading-[1.05] tracking-tight text-white sm:whitespace-nowrap sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            Engr.{" "}
            <span className="bg-gradient-to-r from-sky-300 to-blue-400 bg-clip-text text-transparent">
              Wali Ullah
            </span>
          </motion.h1>

          <motion.h2
            custom={1.5}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-4 font-display text-xl font-medium text-white/85 sm:text-2xl"
          >
            Associate Civil Engineer · UET Peshawar (Bannu Campus)
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-5 max-w-xl text-lg leading-relaxed text-white/70"
          >
            {profile.objective}
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-7 flex flex-wrap gap-2.5"
          >
            {focus.map((f) => (
              <span
                key={f.label}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white"
              >
                <f.icon size={16} className="text-sky-300" aria-hidden="true" />
                {f.label}
              </span>
            ))}
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate="show"
            variants={fade}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 font-medium text-[#0A1220] transition-colors hover:bg-sky-100"
            >
              Get in touch
              <LuArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-3.5 font-medium text-white transition-colors hover:border-sky-300 hover:text-sky-200"
            >
              View experience
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-64 sm:w-80"
        >
          <motion.div
            aria-hidden="true"
            animate={reduce ? {} : { scale: [1, 1.07, 1], opacity: [0.45, 0.75, 0.45] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sky-400/35 via-blue-500/25 to-cyan-300/35 blur-xl"
          />
          <motion.div
            aria-hidden="true"
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute -inset-2.5 rounded-[1.5rem] border border-dashed border-sky-300/45"
          />
          <motion.div
            animate={
              reduce
                ? {}
                : {
                    y: [0, -8, 0, -4, 0],
                    rotateZ: [0, 1.3, 0, -1.3, 0],
                  }
            }
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.04, y: -4, rotateZ: 0 }}
            className="group relative overflow-hidden rounded-2xl border-4 border-white/90 bg-slate-100 shadow-lift"
          >
            <img
              src="/wali.jpg"
              alt="Portrait of Engr. Wali Ullah"
              className="aspect-square w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
          </motion.div>
          <motion.div
            animate={reduce ? {} : { y: [0, 3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink shadow-card"
          >
            <LuMapPin size={16} className="text-amber-deep" aria-hidden="true" />
            Shangla · Karachi, Pakistan
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
