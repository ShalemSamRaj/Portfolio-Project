import { motion } from "framer-motion";
import { Download, Briefcase } from "lucide-react";
import { getSocialIcon } from "../data/portfolio";
import { PersonalInfo } from "../types";

interface HeroProps {
  data: PersonalInfo;
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-gray-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Light mode gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-100/40 via-transparent to-transparent dark:from-cyan-900/20"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent dark:from-emerald-900/20"></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block"
            >
              <div className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 border border-cyan-500/20 dark:border-cyan-500/30 backdrop-blur-sm">
                <span className="text-sm font-medium bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400 bg-clip-text text-transparent">
                  {data.role}
                </span>
              </div>
            </motion.div>

            <div className="space-y-3">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-2xl md:text-3xl text-gray-700 dark:text-slate-300 font-light"
              >
                Hello, I'm
              </motion.h2>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-600 via-emerald-600 to-cyan-600 dark:from-cyan-400 dark:via-emerald-400 dark:to-cyan-400 bg-clip-text text-transparent leading-tight"
              >
                {data.name}
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-lg text-gray-600 dark:text-slate-400 leading-relaxed max-w-xl"
            >
              {data.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              {data.resume && (
                <a
                  href={data.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-500 dark:to-emerald-500 rounded-lg font-medium text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Download size={20} />
                    Download CV
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-500 dark:to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              )}

              <a
                href={`mailto:${data.email}`}
                className="group relative px-8 py-4 rounded-lg font-medium text-cyan-600 dark:text-cyan-400 border-2 border-cyan-500/20 dark:border-cyan-500/30 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-cyan-600 dark:hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Briefcase size={20} />
                  Hire Me
                </span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex gap-4 pt-4"
            >
              {data?.socialLinks &&
                data.socialLinks.length > 0 &&
                data.socialLinks.map((link, index) => {
                  const Icon = getSocialIcon(link.icon);
                  return (
                    <motion.a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                      whileHover={{ scale: 1.15, rotate: 5 }}
                      className="w-12 h-12 rounded-full bg-gray-100/70 dark:bg-slate-800/50 border border-cyan-500/20 dark:border-cyan-500/30 backdrop-blur-sm flex items-center justify-center text-cyan-600 dark:text-cyan-400 transition-all duration-300 hover:border-cyan-600 dark:hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:bg-gray-200 dark:hover:bg-slate-800"
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-emerald-500 to-cyan-500 opacity-10 dark:opacity-20 blur-2xl"
              ></motion.div>

              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg 60deg, rgba(6, 182, 212, 0.4) 60deg 120deg, transparent 120deg 180deg, rgba(16, 185, 129, 0.4) 180deg 240deg, transparent 240deg)",
                }}
              ></motion.div>

              <div className="absolute inset-8 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-slate-800 dark:to-slate-900 shadow-2xl flex items-center justify-center overflow-hidden border-4 border-cyan-500/10 dark:border-cyan-500/20">
                <img
                  src={data.avatar}
                  alt={data.name}
                  className="w-full h-full object-cover bg-gradient-to-r from-emerald-600 to-indigo-600 dark:from-emerald-400 dark:to-indigo-400 scale-110"
                />
              </div>

              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-200/50 to-teal-200/50 dark:from-cyan-500/20 dark:to-emerald-500/20 blur-xl"
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
