"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Star, Clock, ArrowRight, Mountain } from "lucide-react";
import { useTranslation } from "react-i18next";

const levelColors: Record<string, string> = {
  精华: "bg-yellow-500 text-yellow-900",
  推荐: "bg-green-500 text-white",
  文化: "bg-purple-500 text-white",
};

export default function SpotsSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<number | null>(null);

  const spots = t("sections.spots", { returnObjects: true }) as any[];

  return (
    <section id="spots" ref={ref} className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag">{t("sections.spotsTag")}</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            {t("sections.spotsTitle")}
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            {t("sections.spotsDesc", "精选三清山六大核心景观，每一处都令人叹为观止")}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {spots.map((spot, i) => (
            <motion.div
              key={spot.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative rounded-3xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHovered(spot.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Card background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${spot.color} transition-transform duration-700 group-hover:scale-105`}
              />

              {/* Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full border-4 border-white" />
                <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full border-2 border-white" />
                <Mountain className="absolute bottom-6 right-6 opacity-30" size={80} />
              </div>

              {/* Content */}
              <div className="relative p-7 h-full min-h-[280px] flex flex-col justify-between">
                {/* Top */}
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${levelColors[spot.level] || 'bg-white/20 text-white'}`}>
                        {spot.level}
                      </span>
                    </div>
                    <div className="text-4xl">{spot.icon}</div>
                  </div>

                  <h3 className="text-white text-2xl font-bold mb-1">{spot.name}</h3>
                  <p className="text-white/50 text-xs mb-3 tracking-wider">{spot.eng.toUpperCase()}</p>

                  <span className="inline-block text-xs bg-white/15 text-white/80 px-3 py-1 rounded-full mb-3">
                    {spot.tag}
                  </span>

                  <p className={`text-white/75 text-sm leading-relaxed transition-all duration-500 ${
                    hovered === spot.id ? "opacity-100 max-h-40" : "opacity-0 max-h-0 overflow-hidden"
                  }`}>
                    {spot.desc}
                  </p>
                </div>

                {/* Bottom */}
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-4 text-white/60 text-xs">
                    <span className="flex items-center gap-1">
                      <Star size={11} className="text-yellow-400" fill="currentColor" />
                      {spot.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {spot.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={11} />
                      三清山
                    </span>
                  </div>
                  <motion.div
                    animate={{ x: hovered === spot.id ? 0 : -10, opacity: hovered === spot.id ? 1 : 0 }}
                    className="text-white text-xs flex items-center gap-1 font-semibold"
                  >
                    详情 <ArrowRight size={13} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <a href="#spots" className="btn-primary inline-flex items-center gap-2">
            <MapPin size={16} />
            查看全部景点
          </a>
        </motion.div>
      </div>
    </section>
  );
}
