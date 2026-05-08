"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const recommended = [
  {
    id: 1,
    name: "南清园景区",
    type: "运营商推荐",
    desc: "三清山南部核心景区，集奇峰、奇石、奇松、云海于一体，是必游之地。",
    rating: 4.9,
    reviews: 12845,
    gradient: "from-emerald-700 to-teal-500",
    emoji: "🏔️",
    badge: "🏅 精华推荐",
  },
  {
    id: 2,
    name: "西海岸景区",
    type: "运营商推荐",
    desc: "观赏壮观云海的最佳位置，日出时金光照耀，云涛翻涌，是摄影的天堂圣地。",
    rating: 4.8,
    reviews: 8923,
    gradient: "from-blue-700 to-cyan-500",
    emoji: "🌊",
    badge: "📷 摄影圣地",
  },
  {
    id: 3,
    name: "阳光海岸景区",
    type: "运营商推荐",
    desc: "东南面开阔观景台，阳光充沛，视野开阔，是感受三清山壮阔气势的绝佳地点。",
    rating: 4.7,
    reviews: 6234,
    gradient: "from-orange-700 to-amber-500",
    emoji: "🌅",
    badge: "☀️ 日出首选",
  },
];

const pointRecommended = [
  { name: "东方女神峰", tag: "地标必打", emoji: "🏔️" },
  { name: "玉帝亭", tag: "制高点", emoji: "⛩️" },
  { name: "巨蟒出山", tag: "奇石绝景", emoji: "🐉" },
  { name: "猴王献宝", tag: "趣味奇石", emoji: "🐒" },
  { name: "司春女神", tag: "神话传说", emoji: "🧚" },
  { name: "三清宫", tag: "道教圣地", emoji: "🏛️" },
];

export default function RecommendSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="recommend" ref={ref} className="py-12 md:py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag">精选推荐</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            景区推荐
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            运营商精心推荐，带您领略三清山最精华的景区与景点
          </p>
        </motion.div>

        {/* Scenic area cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {recommended.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:-translate-y-3 cursor-pointer"
            >
              {/* Image area */}
              <div
                className={`h-44 bg-gradient-to-br ${item.gradient} relative flex items-center justify-center overflow-hidden`}
              >
                <motion.div
                  className="text-7xl"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ duration: 0.4 }}
                >
                  {item.emoji}
                </motion.div>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full font-medium">
                  {item.badge}
                </div>
                <div className="absolute top-3 right-3 bg-black/30 text-white text-xs px-3 py-1 rounded-full">
                  {item.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-gray-800 font-bold text-lg mb-2 group-hover:text-[#1a6b3c] transition-colors">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{item.desc}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((_, j) => (
                        <Star key={j} size={12} className={j < 4 ? "text-yellow-400" : "text-gray-200"} fill={j < 4 ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-gray-700 font-bold text-sm">{item.rating}</span>
                    <span className="text-gray-400 text-xs">({(item.reviews / 1000).toFixed(1)}k评价)</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#1a6b3c] text-sm font-semibold group-hover:gap-2 transition-all">
                    详情 <ArrowRight size={13} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Point recommendations */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Star size={18} className="text-[#c8a84b]" fill="currentColor" />
            热门景点推荐
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pointRecommended.map((point, i) => (
              <motion.div
                key={point.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.07 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="group bg-white border border-gray-100 rounded-2xl p-4 text-center cursor-pointer hover:shadow-lg hover:border-[#1a6b3c]/20 transition-all duration-300"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{point.emoji}</div>
                <div className="text-gray-800 font-semibold text-sm mb-1">{point.name}</div>
                <div className="text-[#1a6b3c] text-xs bg-[#1a6b3c]/8 px-2 py-0.5 rounded-full">{point.tag}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
