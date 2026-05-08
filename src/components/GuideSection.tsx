"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Hotel, Bus, Utensils, ShoppingBag, Music, Navigation, ArrowRight, Star } from "lucide-react";

export default function GuideSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeTab, setActiveTab] = useState("hotel");
  const { t } = useTranslation();

  const categories = [
    { id: "hotel", label: t("guide.categories.hotel"), icon: Hotel, color: "from-blue-500 to-blue-700" },
    { id: "route", label: t("guide.categories.route"), icon: Navigation, color: "from-green-500 to-green-700" },
    { id: "transport", label: t("guide.categories.transport"), icon: Bus, color: "from-orange-500 to-orange-700" },
    { id: "food", label: t("guide.categories.food"), icon: Utensils, color: "from-red-500 to-red-700" },
    { id: "shopping", label: t("guide.categories.shopping"), icon: ShoppingBag, color: "from-purple-500 to-purple-700" },
    { id: "entertainment", label: t("guide.categories.entertainment"), icon: Music, color: "from-cyan-500 to-cyan-700" },
  ];

  const guideData: Record<string, Array<{ title: string; desc: string; rating: number; price?: string }>> = {
    hotel: [
      { title: t("guide.items.hotel1.title"), desc: t("guide.items.hotel1.desc"), rating: 4.8, price: t("guide.items.hotel1.price") },
      { title: t("guide.items.hotel2.title"), desc: t("guide.items.hotel2.desc"), rating: 4.7, price: t("guide.items.hotel2.price") },
      { title: t("guide.items.hotel3.title"), desc: t("guide.items.hotel3.desc"), rating: 4.6, price: t("guide.items.hotel3.price") },
    ],
    route: [
      { title: t("guide.items.route1.title"), desc: t("guide.items.route1.desc"), rating: 4.9 },
      { title: t("guide.items.route2.title"), desc: t("guide.items.route2.desc"), rating: 4.8 },
      { title: t("guide.items.route3.title"), desc: t("guide.items.route3.desc"), rating: 4.7 },
    ],
    transport: [
      { title: t("guide.items.transport1.title"), desc: t("guide.items.transport1.desc"), rating: 4.6 },
      { title: t("guide.items.transport2.title"), desc: t("guide.items.transport2.desc"), rating: 4.8, price: t("guide.items.transport2.price") },
      { title: t("guide.items.transport3.title"), desc: t("guide.items.transport3.desc"), rating: 4.5, price: t("guide.items.transport3.price") },
    ],
    food: [
      { title: t("guide.items.food1.title"), desc: t("guide.items.food1.desc"), rating: 4.8 },
      { title: t("guide.items.food2.title"), desc: t("guide.items.food2.desc"), rating: 4.7 },
      { title: t("guide.items.food3.title"), desc: t("guide.items.food3.desc"), rating: 4.5 },
    ],
    shopping: [
      { title: t("guide.items.shopping1.title"), desc: t("guide.items.shopping1.desc"), rating: 4.9, price: t("guide.items.shopping1.price") },
      { title: t("guide.items.shopping2.title"), desc: t("guide.items.shopping2.desc"), rating: 4.6 },
      { title: t("guide.items.shopping3.title"), desc: t("guide.items.shopping3.desc"), rating: 4.7 },
    ],
    entertainment: [
      { title: t("guide.items.entertainment1.title"), desc: t("guide.items.entertainment1.desc"), rating: 4.9, price: t("guide.items.entertainment1.price") },
      { title: t("guide.items.entertainment2.title"), desc: t("guide.items.entertainment2.desc"), rating: 4.7 },
      { title: t("guide.items.entertainment3.title"), desc: t("guide.items.entertainment3.desc"), rating: 4.6 },
    ],
  };

  const activeData = guideData[activeTab] || [];

  return (
    <section id="guide" ref={ref} className="py-12 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-tag">{t("sections.guideTag")}</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">{t("sections.guideTitle")}</h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            {t("sections.guideDesc")}
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap gap-3 justify-center mb-10"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === cat.id
                    ? `bg-gradient-to-r ${cat.color} text-white shadow-lg scale-105`
                    : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200 hover:border-gray-300"
                }`}
              >
                <Icon size={15} />
                {cat.label}
              </button>
            );
          })}
        </motion.div>

        {/* Content Cards */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {activeData.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group cursor-pointer hover:-translate-y-2"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      size={13}
                      className={j < Math.floor(item.rating) ? "text-yellow-400" : "text-gray-200"}
                      fill={j < Math.floor(item.rating) ? "currentColor" : "none"}
                    />
                  ))}
                  <span className="text-gray-400 text-xs ml-1">{item.rating}</span>
                </div>
                {item.price && (
                  <span className="text-[#1a6b3c] font-bold text-sm">{item.price}</span>
                )}
              </div>

              <h3 className="text-gray-800 font-bold text-lg mb-2 group-hover:text-[#1a6b3c] transition-colors">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">{item.desc}</p>

              <div className="flex items-center text-[#1a6b3c] text-sm font-semibold group-hover:gap-2 transition-all">
                {t("guide.viewDetails")}
                <ArrowRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
