import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { getSocialIcon, googleFormIds } from "../data/portfolio";
import { useEffect, useRef, useState } from "react";
import { PersonalInfo } from "../types";

interface ContactProps {
  data: PersonalInfo;
}

export default function Contact({ data }: ContactProps) {
  const [formStatus, setFormStatus] = useState<{
    message: string;
    type: "success" | "error" | null;
  }>({
    message: "",
    type: null,
  });

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const formData = new FormData(form);

    // console.log({ formData: Object.fromEntries(formData) });
    const formsToValidate = Object.fromEntries(formData);

    const emailRegex =
      // eslint-disable-next-line no-useless-escape
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/i;

    if (
      !formsToValidate[googleFormIds["name"]] ||
      !formsToValidate[googleFormIds["email"]] ||
      !formsToValidate[googleFormIds["message"]] ||
      !emailRegex.test(formsToValidate[googleFormIds["email"]].toString())
    ) {
      setFormStatus({
        message: "Please fill out valid all fields",
        type: "error",
      });
      return;
    }

    try {
      await fetch(
        `https://docs.google.com/forms/d/e/${googleFormIds.formId}/formResponse`,
        {
          method: "POST",
          body: formData,
          mode: "no-cors",
        }
      );
      setFormStatus({
        message: "Your Message was sent Successfully",
        type: "success",
      });
      form.reset();
    } catch {
      setFormStatus({
        message: "Please fill out the form with valid form data",
        type: "error",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-20 bg-gradient-to-br from-white via-gray-50 to-white dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-cyan-100/30 via-transparent to-transparent dark:from-cyan-900/10"></div>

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
              Get In Touch
            </span>
          </h2>
          <p className="text-gray-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's work together to create something
            amazing
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-600 to-emerald-600 dark:from-cyan-500 dark:to-emerald-500 flex items-center justify-center shadow-lg">
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold mb-1">
                    Email
                  </h3>
                  <a
                    href={`mailto:${data.email}`}
                    className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 transition-colors"
                  >
                    {data.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-600 to-emerald-600 dark:from-cyan-500 dark:to-emerald-500 flex items-center justify-center shadow-lg">
                  <MapPin size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white font-semibold mb-1">
                    Location
                  </h3>
                  <p className="text-gray-600 dark:text-slate-400">
                    {data.location}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-gray-900 dark:text-white font-semibold mb-4">
                Connect with me
              </h3>
              <div className="flex gap-4">
                {data?.socialLinks &&
                  data.socialLinks.length &&
                  data.socialLinks.map((link) => {
                    const Icon = getSocialIcon(link.icon);
                    return (
                      <motion.a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="w-12 h-12 rounded-lg bg-gray-100/70 dark:bg-slate-800/50 border border-cyan-500/20 dark:border-cyan-500/30 backdrop-blur-sm flex items-center justify-center text-cyan-600 dark:text-cyan-400 transition-all duration-300 hover:border-cyan-600 dark:hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:bg-gray-200 dark:hover:bg-slate-800"
                      >
                        <Icon size={20} />
                      </motion.a>
                    );
                  })}
              </div>
            </div>

            <div className="bg-gray-50/70 dark:bg-slate-800/30 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 dark:border-slate-700/50">
              <p className="text-gray-700 dark:text-slate-300 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision. Feel free to reach out
                through the contact form or connect with me on social media.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white/70 dark:bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-slate-700/50 space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 dark:text-slate-300 font-medium mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name={googleFormIds.name}
                  required
                  className="w-full px-4 py-3 bg-white/80 dark:bg-slate-900/50 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500 focus:ring-1 focus:ring-cyan-600 dark:focus:ring-cyan-500 transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 dark:text-slate-300 font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name={googleFormIds.email}
                  required
                  className="w-full px-4 py-3 bg-white/80 dark:bg-slate-900/50 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500 focus:ring-1 focus:ring-cyan-600 dark:focus:ring-cyan-500 transition-all"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-gray-700 dark:text-slate-300 font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name={googleFormIds.message}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-white/80 dark:bg-slate-900/50 border border-gray-300 dark:border-slate-700 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-600 dark:focus:border-cyan-500 focus:ring-1 focus:ring-cyan-600 dark:focus:ring-cyan-500 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              {formStatus.message && (
                <div
                  className={`p-4 rounded-lg ${
                    formStatus.type === "success"
                      ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200"
                      : "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200"
                  }`}
                >
                  {formStatus.message}
                </div>
              )}
              <button
                type="submit"
                className="w-full group relative px-8 py-4 bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-500 dark:to-emerald-500 rounded-lg font-medium text-white overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:scale-[1.02]"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Send size={20} />
                  Send Message
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-cyan-600 dark:from-emerald-500 dark:to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
