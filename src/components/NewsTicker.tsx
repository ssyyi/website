"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function NewsTicker() {
  const { t } = useTranslation();
  const [isPaused, setIsPaused] = useState(false);
  const tickerItems = t("ticker.items", { returnObjects: true }) as string[];
  const combined = [...tickerItems, ...tickerItems];

  return (
    <div className="news-ticker h-10 flex items-center overflow-hidden sticky top-[calc(4rem+40px)] z-40 hidden md:flex">
      <div className="flex-shrink-0 flex items-center gap-2 px-4 bg-[#c8a84b] h-full text-[#0a2e1a] font-bold text-xs">
        <Megaphone size={13} />
        <span>{t("ticker.label")}</span>
      </div>

      <div
        className="flex-1 overflow-hidden relative cursor-pointer"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <motion.div
          className="flex items-center gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ animationPlayState: isPaused ? "paused" : "running" }}
        >
          {combined.map((item, i) => (
            <span key={i} className="text-white/90 text-xs font-medium flex-shrink-0">
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="flex-shrink-0 px-3 text-white/60 text-xs hover:text-white cursor-pointer">
        {t("ticker.more")}
      </div>
    </div>
  );
}
