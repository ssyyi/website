"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Award, Globe, Leaf, Users } from "lucide-react";

const honors = [
  { icon: Award, label: "国家5A级旅游景区", color: "text-yellow-500" },
  { icon: Globe, label: "世界自然遗产地", color: "text-blue-500" },
  { icon: Leaf, label: "国家级风景名胜区", color: "text-green-500" },
  { icon: Users, label: "国家森林公园", color: "text-emerald-500" },
];

const introItems = [
  {
    title: "三清山概况",
    desc: "了解三清山的地理位置、景区范围、历史沿革，全方位认识这片仙境之地。",
    emoji: "🗺️",
    color: "from-emerald-500 to-teal-600",
    href: "#intro",
  },
  {
    title: "景区资讯",
    desc: "查看景区最新公告、旅游动态、活动信息，及时掌握出行资讯。",
    emoji: "📰",
    color: "from-blue-500 to-blue-700",
    href: "#news",
  },
  {
    title: "景区景点",
    desc: "探索三清山各大核心景区和热门景点，规划您的专属游览线路。",
    emoji: "🏔️",
    color: "from-purple-500 to-purple-700",
    href: "#spots",
  },
  {
    title: "图片欣赏",
    desc: "欣赏四季变幻的美景图库，用视觉提前感受三清山的震撼之美。",
    emoji: "🖼️",
    color: "from-pink-500 to-rose-600",
    href: "#gallery",
  },
  {
    title: "视频欣赏",
    desc: "观看官方宣传视频，领略三清山的壮丽景色与深厚文化底蕴。",
    emoji: "🎬",
    color: "from-orange-500 to-amber-600",
    href: "#video",
  },
];

export default function AboutSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-16 md:py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#1a6b3c]/5 to-transparent rounded-full -translate-y-48 translate-x-48" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-[#c8a84b]/5 to-transparent rounded-full translate-y-32 -translate-x-32" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-tag">{t("sections.aboutTag")}</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            {t("sections.aboutTitle")} <span className="text-[#1a6b3c]">三清山</span>
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto leading-relaxed">
            {t("sections.aboutDesc")}
          </p>
        </motion.div>

        {/* Main layout: text + cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-4 leading-snug">
              一座融道法自然与<br />
              <span className="gradient-text-green">天地奇观</span>于一体的仙山
            </h3>
            <p className="text-gray-600 leading-relaxed mb-5">
              三清山因玉京、玉虚、玉华三峰高耸，宛如道教玉清、上清、太清三位最高神祇列坐山巅而得名。
              主峰玉京峰海拔1819.9米，是赣东北最高峰。
            </p>
            <p className="text-gray-500 leading-relaxed mb-6 text-sm">
              景区面积756平方公里，核心景区面积230平方公里。拥有2373种高等植物、1728种野生动物，
              以及1000余处形态各异的花岗岩造型石，是举世公认的"自然博物馆"。
            </p>

            {/* Honor badges */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {honors.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={h.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-2.5 bg-gray-50 rounded-xl px-4 py-3 border border-gray-100"
                  >
                    <Icon size={18} className={h.color} />
                    <span className="text-gray-700 text-xs font-medium">{h.label}</span>
                  </motion.div>
                );
              })}
            </div>

            <a href="#spots" className="btn-primary inline-flex items-center gap-2">
              探索景区 <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Right: Visual cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="grid grid-cols-6 grid-rows-5 gap-3 h-[420px]"
          >
            {/* Large center */}
            <div className="col-span-4 row-span-3 bg-gradient-to-br from-[#0a2e1a] to-[#1a6b3c] rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-4 left-4 w-20 h-20 rounded-full border-2 border-white/40" />
                <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full border-2 border-white/30" />
              </div>
              <div className="text-center relative z-10">
                <div className="text-6xl mb-3 group-hover:scale-110 transition-transform duration-500">🏔️</div>
                <div className="text-white font-bold">玉虚峰</div>
                <div className="text-white/60 text-xs">主峰 · 1819.9m</div>
              </div>
              <div className="absolute bottom-3 right-3 bg-white/20 text-white text-[10px] px-2 py-1 rounded-full">精华</div>
            </div>

            {/* Top right */}
            <div className="col-span-2 row-span-2 bg-gradient-to-br from-blue-800 to-blue-600 rounded-2xl flex items-center justify-center group cursor-pointer overflow-hidden">
              <div className="text-center">
                <div className="text-4xl mb-1 group-hover:scale-110 transition-transform duration-500">🌊</div>
                <div className="text-white text-xs font-semibold">云海</div>
              </div>
            </div>

            {/* Small top right */}
            <div className="col-span-2 row-span-1 bg-gradient-to-br from-amber-700 to-yellow-600 rounded-2xl flex items-center justify-center gap-2 cursor-pointer">
              <span className="text-2xl">⛩️</span>
              <span className="text-white text-xs font-medium">三清宫</span>
            </div>

            {/* Bottom left */}
            <div className="col-span-2 row-span-2 bg-gradient-to-br from-purple-800 to-violet-600 rounded-2xl flex items-center justify-center group cursor-pointer">
              <div className="text-center">
                <div className="text-4xl mb-1 group-hover:scale-110 transition-transform duration-500">🌅</div>
                <div className="text-white text-xs font-semibold">日出奇观</div>
              </div>
            </div>

            {/* Bottom center */}
            <div className="col-span-2 row-span-2 bg-gradient-to-br from-rose-800 to-pink-600 rounded-2xl flex items-center justify-center group cursor-pointer">
              <div className="text-center">
                <div className="text-4xl mb-1 group-hover:scale-110 transition-transform duration-500">🧚</div>
                <div className="text-white text-xs font-semibold">东方女神</div>
              </div>
            </div>

            {/* Bottom right */}
            <div className="col-span-2 row-span-2 bg-gradient-to-br from-emerald-800 to-teal-600 rounded-2xl flex items-center justify-center group cursor-pointer">
              <div className="text-center">
                <div className="text-4xl mb-1 group-hover:scale-110 transition-transform duration-500">🌿</div>
                <div className="text-white text-xs font-semibold">生态绿野</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick nav cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
        >
          {introItems.map((item, i) => (
            <motion.a
              key={item.title}
              href={item.href}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + i * 0.08 }}
              className="group bg-white border border-gray-100 rounded-2xl p-5 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-md`}
              >
                <span className="text-xl">{item.emoji}</span>
              </div>
              <h4 className="text-gray-800 font-bold text-sm mb-1">{item.title}</h4>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{item.desc}</p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
