import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data/portfolio";

function Services() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-white via-gray-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-100/20 via-transparent to-transparent dark:from-emerald-900/10"></div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400 bg-clip-text text-transparent">
              Services I Offer
            </span>
          </h2>
          <p className="text-gray-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Professional solutions tailored to your digital needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-white to-gray-50 dark:from-slate-900 dark:to-slate-800 rounded-2xl p-8 border border-gray-200/50 dark:border-slate-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 dark:hover:shadow-cyan-500/5 h-full overflow-hidden">
                {/* Decorative gradient corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-cyan-500/10 to-emerald-500/10 dark:from-cyan-500/5 dark:to-emerald-500/5 rounded-bl-full"></div>

                {/* Image preview */}
                <div className="mb-6 rounded-lg overflow-hidden border border-gray-200 dark:border-slate-700 group-hover:border-cyan-500/50 transition-colors duration-300">
                  <div className="aspect-video bg-gray-100 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
                    <img
                      src={service.imgUrl}
                      alt={service.altText}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 bg-gradient-to-r from-emerald-600 to-purple-600 dark:from-emerald-400 dark:to-purple-400"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {service.name}
                </h3>

                <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Hire button */}
                {service.hireUrl && (
                  <a
                    href={service.hireUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-medium hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors group-hover:gap-3 duration-300"
                  >
                    Hire for this service
                    <ArrowUpRight
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-500 dark:to-emerald-500 rounded-2xl p-1">
            <div className="bg-white dark:bg-slate-900 rounded-xl p-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                Need a custom solution?
              </h3>
              <p className="text-gray-600 dark:text-slate-400 mb-6 max-w-2xl mx-auto">
                I specialize in creating custom digital solutions that perfectly
                match your unique requirements.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-500 dark:to-emerald-500 text-white font-medium rounded-lg hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] hover:scale-105 transition-all duration-300"
              >
                Let's Discuss Your Project
                <ArrowUpRight size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
