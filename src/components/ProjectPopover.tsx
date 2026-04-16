import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Github } from "lucide-react";
import { Project } from "../types";

interface ProjectPopoverProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectPopover({
  project,
  isOpen,
  onClose,
}: ProjectPopoverProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Popover */}
          <div className="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/10 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors z-10"
              >
                <X size={20} className="text-gray-700 dark:text-gray-300" />
              </button>

              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-emerald-600 to-indigo-600" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/40 to-transparent dark:from-slate-900/80 dark:via-slate-900/40 to-transparent" />

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 text-white text-sm font-bold">
                    Featured Project
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h2>
                  <p className="text-gray-600 dark:text-slate-400">
                    {project.detailedDescription || project.description}
                  </p>
                </div>

                {/* Stats Grid */}
                {project.stats && project.stats.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {project.stats.map((stat, index) => (
                      <div
                        key={index}
                        className="bg-gradient-to-br from-cyan-50 to-emerald-50 dark:from-slate-800/50 dark:to-slate-800/30 rounded-xl p-4 border border-cyan-100/50 dark:border-slate-700/50"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <p className="text-sm text-gray-600 dark:text-slate-400">
                            {stat.label}
                          </p>
                        </div>
                        <p className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400 bg-clip-text text-transparent">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Challenges & Solutions */}
                  <div className="space-y-6">
                    {project.challenges && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500" />
                          Challenges
                        </h3>
                        <ul className="space-y-2">
                          {project.challenges.map((challenge, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                              <span className="text-gray-600 dark:text-slate-400">
                                {challenge}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.solutions && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                          Solutions
                        </h3>
                        <ul className="space-y-2">
                          {project.solutions.map((solution, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-2 flex-shrink-0" />
                              <span className="text-gray-600 dark:text-slate-400">
                                {solution}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Results & Key Features */}
                  <div className="space-y-6">
                    {project.results && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          Results
                        </h3>
                        <ul className="space-y-2">
                          {project.results.map((result, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                              <span className="text-gray-600 dark:text-slate-400">
                                {result}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {project.keyFeatures && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-purple-500" />
                          Key Features
                        </h3>
                        <ul className="space-y-2">
                          {project.keyFeatures.map((feature, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-purple-400 mt-2 flex-shrink-0" />
                              <span className="text-gray-600 dark:text-slate-400">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Technologies & Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies &&
                      project?.technologies.length > 0 &&
                      project.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 rounded-full bg-gradient-to-r from-cyan-50 to-emerald-50 dark:from-slate-800/50 dark:to-slate-800/30 text-cyan-700 dark:text-cyan-400 font-medium border border-cyan-200/50 dark:border-slate-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200 dark:border-slate-800">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-medium hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300"
                    >
                      <ExternalLink size={18} />
                      View Live Demo
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-6 py-3 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-300 font-medium hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-300"
                    >
                      <Github size={18} />
                      View Code
                    </a>
                  )}
                  <button
                    onClick={onClose}
                    className="px-6 py-3 rounded-full border-2 border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-400 font-medium hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-300"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
