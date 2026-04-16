import { Heart } from "lucide-react";
import { getSocialIcon } from "../data/portfolio";
import { PersonalInfo } from "../types";

interface FooterProps {
  data: PersonalInfo;
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className="relative py-12 bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-emerald-600 dark:from-cyan-400 dark:to-emerald-400 bg-clip-text text-transparent mb-2">
              {data.name}
            </h3>
            <p className="text-gray-600 dark:text-slate-400 text-sm">
              {data.role}
            </p>
          </div>

          <div className="flex gap-4">
            {data?.socialLinks &&
              data.socialLinks.length &&
              data.socialLinks.map((link: any) => {
                const Icon = getSocialIcon(link.icon);
                return (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-800/50 border border-gray-300 dark:border-slate-700 flex items-center justify-center text-gray-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-slate-800 text-center">
          <p className="text-gray-500 dark:text-slate-500 text-sm flex items-center justify-center gap-2">
            Made with{" "}
            <Heart
              size={16}
              className="text-cyan-600 dark:text-cyan-500 fill-cyan-600 dark:fill-cyan-500"
            />{" "}
            by {data.name} © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
