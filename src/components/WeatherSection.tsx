"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Cloud, Sun, Wind, Droplets, Thermometer, Eye as EyeIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function WeatherSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = currentTime.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  const dateStr = currentTime.toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric", weekday: "long" });

  const weather = t("sections.weather", { returnObjects: true }) as any;
  const weekForecast = weather.forecast as any[];

  return (
    <section id="weather" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a4b7a] via-[#1a6b3c] to-[#0a2e1a]" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-20 w-60 h-60 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-block bg-white/10 border border-white/20 text-white/80 px-4 py-1.5 rounded-full text-sm font-medium mb-3 tracking-wide">
            {weather.label}预报
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-3">景区{weather.label}</h2>
          <div className="w-14 h-0.5 bg-gradient-to-r from-[#c8a84b] to-transparent mx-auto" />
          <p className="text-white/60 mt-4">实时掌握三清山{weather.label}，合理安排您的行程</p>
        </motion.div>

        {/* Main Weather Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-10 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Current weather */}
            <div>
              <div className="flex items-start gap-6">
                <div>
                  <motion.div
                    className="text-8xl leading-none mb-2"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    🌤️
                  </motion.div>
                </div>
                <div>
                  <div className="text-white/60 text-sm mb-1">{dateStr}</div>
                  <div className="text-white font-bold text-7xl leading-none">
                    22<span className="text-4xl">°C</span>
                  </div>
                  <div className="text-white/80 text-xl mt-2">多云转晴</div>
                  <div className="text-white/50 text-sm mt-1">体感温度 20°C</div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                {[
                  { icon: <Wind size={16} />, label: "风力", value: "东风3级" },
                  { icon: <Droplets size={16} />, label: "湿度", value: "68%" },
                  { icon: <EyeIcon size={16} />, label: "能见度", value: "20 km" },
                  { icon: <Thermometer size={16} />, label: "气压", value: "1013 hPa" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2 bg-white/8 rounded-xl px-3 py-2">
                    <span className="text-[#c8a84b]">{item.icon}</span>
                    <div>
                      <div className="text-white/50 text-xs">{item.label}</div>
                      <div className="text-white text-sm font-medium">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location info */}
            <div>
              <div className="bg-white/8 rounded-2xl p-6 mb-4">
                <div className="text-white/60 text-xs mb-4 uppercase tracking-wider">三清山主峰实况</div>
                <div className="space-y-3">
                  {[
                    { label: "玉虚峰 (1817m)", temp: "15°C", status: "⛅ 云海出现" },
                    { label: "南清园 (1600m)", temp: "17°C", status: "🌤️ 晴朗" },
                    { label: "西海岸 (1500m)", temp: "18°C", status: "☀️ 适宜游览" },
                    { label: "索道站 (800m)", temp: "22°C", status: "🌤️ 出行良好" },
                  ].map((loc) => (
                    <div key={loc.label} className="flex items-center justify-between py-2 border-b border-white/8 last:border-0">
                      <span className="text-white/70 text-sm">{loc.label}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-white font-semibold text-sm">{loc.temp}</span>
                        <span className="text-white/60 text-xs">{loc.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Travel tip */}
              <div className="bg-[#c8a84b]/20 border border-[#c8a84b]/30 rounded-xl p-4">
                <div className="text-[#c8a84b] text-xs font-semibold mb-1">☀️ 今日出行建议</div>
                <p className="text-white/70 text-sm leading-relaxed">
                  今天天气状况良好，上午10点前和下午3点后是观云海的最佳时间。建议携带薄外套，峰顶温差较大。
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 7-day forecast */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-7 gap-3"
        >
          {weekForecast.map((day, i) => (
            <motion.div
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
              className={`relative bg-white/8 backdrop-blur-sm border rounded-2xl p-3 text-center transition-all duration-300 hover:bg-white/15 hover:scale-105 cursor-pointer ${
                i === 0 ? "bg-white/20 border-white/30" : "border-white/10"
              }`}
            >
              {i === 0 && (
                <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#c8a84b] text-[#0a2e1a] text-[10px] font-bold px-2 py-0.5 rounded-full">
                  今天
                </div>
              )}
              <div className="text-white/60 text-xs mb-2 mt-1">{i === 0 ? "当前" : day.day}</div>
              <div className="text-2xl mb-2">{day.icon}</div>
              <div className="text-white font-bold text-sm">{day.high}°</div>
              <div className="text-white/40 text-xs">{day.low}°</div>
              <div className="text-white/50 text-[10px] mt-1 leading-tight">{day.desc}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
