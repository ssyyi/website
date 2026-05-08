"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function SpecialSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const topics = [
    "seasonal",
    "festival", 
    "marketing",
    "education",
    "photography",
    "wellness"
  ];

  return (
    <section id="special" ref={ref} className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag flex items-center gap-1.5 mx-auto w-fit">
            <Sparkles size={13} />
            {t("special.tag")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            {t("special.title")}
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            {t("special.desc")}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topicKey, i) => {
            const topic = t(`special.items.${topicKey}`, { returnObjects: true }) as {
              title: string;
              desc: string;
              tag: string;
              highlight: string;
              emoji: string;
            };
            return (
              <motion.div
                key={topicKey}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="topic-card group h-64 rounded-3xl cursor-pointer overflow-hidden"
              >
                {/* Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${
                    topicKey === "seasonal" ? "from-green-800 to-emerald-600" :
                    topicKey === "festival" ? "from-red-800 to-orange-600" :
                    topicKey === "marketing" ? "from-purple-800 to-violet-600" :
                    topicKey === "education" ? "from-blue-800 to-sky-600" :
                    topicKey === "photography" ? "from-slate-800 to-zinc-600" :
                    "from-teal-800 to-cyan-600"
                  } transition-transform duration-700 group-hover:scale-110`}
                />

                {/* Decorative */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -right-4 -top-4 w-32 h-32 rounded-full bg-white/10" />
                  <div className="absolute -left-4 -bottom-4 w-24 h-24 rounded-full bg-white/5" />
                </div>

                {/* Emoji */}
                <div className="absolute top-5 right-5 text-4xl opacity-50 group-hover:opacity-80 group-hover:scale-110 transition-all duration-300">
                  {topic.emoji.split("").slice(0, 2).join("")}
                </div>

                {/* Top tag */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-xs bg-white/20 backdrop-blur-sm text-white border border-white/20 px-3 py-1 rounded-full">
                    {topic.tag}
                  </span>
                </div>

                {/* Content overlay */}
                <div className="topic-card-content">
                  <h3 className="text-white text-xl font-bold mb-1">{topic.title}</h3>
                  <p className="text-white/70 text-sm mb-2 line-clamp-1">{topic.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#c8a84b] text-xs font-medium">{topic.highlight}</span>
                    <div className="flex items-center gap-1 text-white text-xs border border-white/30 rounded-full px-3 py-1 group-hover:bg-white/20 transition-colors">
                      {t("special.view")} <ArrowRight size={12} />
                    </div>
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
