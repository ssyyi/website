"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Newspaper, ArrowRight, Calendar, Eye } from "lucide-react";

const news = [
  {
    id: 1,
    category: "景区公告",
    title: "三清山景区2026年春季旅游旺季开放时间公告",
    desc: "为迎接春季旅游旺季，景区将于4月1日起延长开放时间至18:30，并增设夜间精品游览路线。",
    date: "2026-04-25",
    views: 3842,
    hot: true,
  },
  {
    id: 2,
    category: "旅游资讯",
    title: "三清山荣获2026年度最美生态旅游目的地称号",
    desc: "国家文化和旅游部公布2026年度生态旅游评选结果，三清山以综合评分第一名荣获殊荣。",
    date: "2026-04-20",
    views: 2156,
    hot: true,
  },
  {
    id: 3,
    category: "活动预告",
    title: "三清山第十二届观云海文化节即将开幕",
    desc: "一年一度的观云海文化节将于5月1日盛大开幕，届时将举办摄影大赛、道教文化展、特色美食节等丰富活动。",
    date: "2026-04-18",
    views: 4721,
    hot: false,
  },
  {
    id: 4,
    category: "设施更新",
    title: "三清山索道二期扩容工程正式竣工投运",
    desc: "历时18个月建设的索道二期工程正式投入运营，日运载能力提升至8000人次，大幅缓解旺季游客压力。",
    date: "2026-04-15",
    views: 1823,
    hot: false,
  },
  {
    id: 5,
    category: "文化活动",
    title: "三清山道教文化研究院揭牌成立",
    desc: "由上饶市政府与中国道教协会联合成立的三清山道教文化研究院正式揭牌，将致力于道教文化传承与研究。",
    date: "2026-04-10",
    views: 1234,
    hot: false,
  },
];

const categoryColors: Record<string, string> = {
  景区公告: "bg-red-500/20 text-red-400 border-red-500/30",
  旅游资讯: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  活动预告: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  文化活动: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  设施更新: "bg-green-500/20 text-green-400 border-green-500/30",
};

export default function NewsSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const mainNews = news[0];
  const sideNews = news.slice(1);

  return (
    <section id="news" ref={ref} className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag">{t("sections.newsTag")}</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            {t("sections.newsTitle")}
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            {t("sections.newsDesc")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Main News */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="group relative bg-gradient-to-br from-[#0a2e1a] to-[#1a6b3c] rounded-3xl overflow-hidden h-full min-h-[380px] cursor-pointer hover:shadow-2xl transition-shadow duration-500">
              {/* BG pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-10 right-10 w-40 h-40 rounded-full border-2 border-white" />
                <div className="absolute top-20 right-20 w-24 h-24 rounded-full border-2 border-white" />
                <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full border-2 border-white/50" />
              </div>

              {/* Hot badge */}
              {mainNews.hot && (
                <div className="absolute top-6 right-6 bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full animate-pulse">
                  🔥 热点
                </div>
              )}

              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className={`inline-block text-xs border px-3 py-1 rounded-full mb-3 ${categoryColors[mainNews.category]}`}>
                  {mainNews.category}
                </span>
                <h3 className="text-white text-xl md:text-2xl font-bold mb-3 leading-snug group-hover:text-[#c8a84b] transition-colors">
                  {mainNews.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-5 line-clamp-2">
                  {mainNews.desc}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-white/50 text-xs">
                    <span className="flex items-center gap-1"><Calendar size={12} /> {mainNews.date}</span>
                    <span className="flex items-center gap-1"><Eye size={12} /> {mainNews.views.toLocaleString()}</span>
                  </div>
                  <button className="flex items-center gap-1.5 text-[#c8a84b] text-sm font-semibold group-hover:gap-3 transition-all">
                    阅读全文 <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Decorative mountain */}
              <div className="absolute top-8 left-8">
                <Newspaper size={80} className="text-white/5" />
              </div>
            </div>
          </motion.div>

          {/* Side News */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {sideNews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className="group bg-white rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 cursor-pointer hover:-translate-y-1"
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a6b3c]/10 to-[#2d9e5e]/10 flex items-center justify-center mt-0.5">
                    <span className="text-[#1a6b3c] font-bold text-sm">
                      {String(item.id).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className={`inline-block text-xs border px-2.5 py-0.5 rounded-full mb-1.5 ${categoryColors[item.category]}`}>
                      {item.category}
                    </span>
                    <h4 className="text-gray-800 text-sm font-semibold leading-snug mb-1.5 line-clamp-2 group-hover:text-[#1a6b3c] transition-colors">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-3 text-gray-400 text-xs">
                      <span className="flex items-center gap-1"><Calendar size={10} /> {item.date}</span>
                      <span className="flex items-center gap-1"><Eye size={10} /> {item.views}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* View All */}
            <motion.a
              href="#news"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.9 }}
              className="flex items-center justify-center gap-2 py-3 rounded-2xl border-2 border-dashed border-[#1a6b3c]/30 text-[#1a6b3c] text-sm font-semibold hover:bg-[#1a6b3c]/5 transition-colors group"
            >
              查看全部资讯
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
