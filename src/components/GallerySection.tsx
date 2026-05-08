"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";

// Gallery items with CSS gradient backgrounds as placeholders
const galleryItems = [
  { id: 1, title: "东方女神峰", desc: "晨曦中的千年奇峰", tag: "地标", size: "large", gradient: "from-emerald-800 to-emerald-600", emoji: "🏔️" },
  { id: 2, title: "云海日出", desc: "如画的云端奇景", tag: "云海", size: "small", gradient: "from-orange-800 to-amber-600", emoji: "🌅" },
  { id: 3, title: "三清宫", desc: "千年道教圣地", tag: "人文", size: "small", gradient: "from-amber-900 to-yellow-700", emoji: "🏛️" },
  { id: 4, title: "南清园奇石", desc: "鬼斧神工的石柱林", tag: "奇石", size: "small", gradient: "from-purple-900 to-indigo-700", emoji: "🗻" },
  { id: 5, title: "云雾飘渺", desc: "仙境般的云雾景象", tag: "云海", size: "large", gradient: "from-blue-900 to-cyan-700", emoji: "🌫️" },
  { id: 6, title: "秋季红叶", desc: "漫山层林尽染", tag: "四季", size: "small", gradient: "from-red-900 to-orange-700", emoji: "🍂" },
  { id: 7, title: "奇松傲雪", desc: "冬日雪霁奇松迎客", tag: "四季", size: "small", gradient: "from-slate-800 to-blue-700", emoji: "❄️" },
  { id: 8, title: "万寿园夕阳", desc: "斜阳映照古建筑群", tag: "人文", size: "small", gradient: "from-rose-900 to-pink-700", emoji: "🌇" },
  { id: 9, title: "花岗岩石柱", desc: "世界遗产绝景", tag: "地标", size: "medium", gradient: "from-stone-800 to-stone-600", emoji: "🪨" },
];

const tags = ["全部", "地标", "云海", "人文", "奇石", "四季"];

export default function GallerySection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTag, setActiveTag] = useState("全部");
  const [selected, setSelected] = useState<typeof galleryItems[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filtered = activeTag === "全部" ? galleryItems : galleryItems.filter((i) => i.tag === activeTag);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % filtered.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const currentItem = filtered[currentIndex];

  return (
    <section id="gallery" ref={ref} className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="section-tag">{t("sections.galleryTag")}</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            {t("sections.galleryTitle", "精美图库")}
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">{t("sections.galleryDesc")}</p>
        </motion.div>

        {/* Filter Tags */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => {
                setActiveTag(tag);
                setCurrentIndex(0);
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTag === tag
                  ? "bg-[#1a6b3c] text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative max-w-4xl mx-auto"
        >
          <div className="relative overflow-hidden rounded-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeTag}-${currentIndex}`}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="relative aspect-[16/9] cursor-pointer group"
                onClick={() => setSelected(currentItem)}
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${currentItem.gradient} rounded-3xl flex items-center justify-center transition-transform duration-500 group-hover:scale-105`}
                >
                  <div className="text-center">
                    <div className="text-8xl md:text-9xl mb-4">{currentItem.emoji}</div>
                    <div className="text-white/60 text-xl px-4">{currentItem.title}</div>
                  </div>
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl" />

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <h4 className="text-white font-bold text-xl">{currentItem.title}</h4>
                  <p className="text-white/70 text-sm">{currentItem.desc}</p>
                </div>

                {/* Zoom icon */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <ZoomIn size={18} className="text-gray-700" />
                </div>

                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="text-sm bg-black/40 text-white px-3 py-1 rounded-full backdrop-blur-sm">
                    {currentItem.tag}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 hover:text-gray-900"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 text-gray-700 hover:text-gray-900"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {filtered.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-[#1a6b3c] scale-125"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`w-full rounded-3xl bg-gradient-to-br ${selected.gradient} flex items-center justify-center`}
                style={{ aspectRatio: "4/3" }}
              >
                <div className="text-center">
                  <div className="text-8xl md:text-9xl mb-4">{selected.emoji}</div>
                  <div className="text-white text-xl font-bold">{selected.title}</div>
                  <div className="text-white/60 text-sm mt-1">{selected.desc}</div>
                </div>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 rounded-b-3xl">
                <h3 className="text-white font-bold text-xl">{selected.title}</h3>
                <p className="text-white/70 text-sm">{selected.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
