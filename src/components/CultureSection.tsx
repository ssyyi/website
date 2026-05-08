"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Scroll, Leaf, Users, Landmark, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

const cultures = [
  {
    id: 1,
    icon: Scroll,
    key: "myths",
    gradient: "from-indigo-600 to-purple-700",
    emoji: "📜",
  },
  {
    id: 2,
    icon: Leaf,
    key: "taoism",
    gradient: "from-emerald-600 to-teal-700",
    emoji: "☯️",
  },
  {
    id: 3,
    icon: Users,
    key: "folklore",
    gradient: "from-amber-600 to-orange-700",
    emoji: "🎭",
  },
  {
    id: 4,
    icon: Landmark,
    key: "history",
    gradient: "from-rose-600 to-red-700",
    emoji: "🏺",
  },
];

export default function CultureSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const statsBar = t("culture.stats", { returnObjects: true }) as Array<{ label: string; value: string }>;

  return (
    <section id="culture" ref={ref} className="py-12 md:py-16 bg-gradient-to-b from-gray-900 to-[#0a2e1a] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c8a84b] to-transparent opacity-50" />
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-[200px] leading-none select-none">道</div>
        <div className="absolute bottom-10 right-10 text-[150px] leading-none select-none text-right">山</div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block bg-white/10 border border-white/20 text-white/80 px-4 py-1.5 rounded-full text-sm font-medium mb-3 tracking-wide">
            {t("sections.cultureTag")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-3">
            {t("culture.titlePrefix")}
            <span className="gradient-text">{t("culture.titleAccent")}</span>
            {t("culture.titleSuffix")}
          </h2>
          <div className="w-14 h-0.5 bg-gradient-to-r from-[#c8a84b] to-transparent mx-auto" />
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            {t("culture.desc")}
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
        >
          {statsBar.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-colors"
            >
              <div className="text-3xl font-black text-[#c8a84b]">{stat.value}</div>
              <div className="text-white/50 text-sm mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Culture cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cultures.map((item, i) => {
            const Icon = item.icon;
            const cultureItem = t(`culture.items.${item.key}`, { returnObjects: true }) as {
              title: string;
              desc: string;
              details: string[];
            };
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
                className="group relative bg-white/5 border border-white/10 rounded-3xl p-7 hover:bg-white/10 hover:border-white/20 transition-all duration-400 cursor-pointer overflow-hidden"
              >
                {/* Background gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} />

                <div className="relative">
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                      <span className="text-2xl">{item.emoji}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white text-xl font-bold mb-2">{cultureItem.title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed mb-4">{cultureItem.desc}</p>
                    </div>
                  </div>

                  {/* Detail tags */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {cultureItem.details.map((detail) => (
                      <span
                        key={detail}
                        className="text-xs bg-white/8 text-white/60 border border-white/10 px-3 py-1 rounded-full hover:bg-white/15 hover:text-white/80 transition-colors"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center gap-2 text-[#c8a84b] text-sm font-medium group-hover:gap-3 transition-all">
                    {t("culture.explore")}
                    <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
