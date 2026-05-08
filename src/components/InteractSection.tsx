"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  Map,
  MessageCircle,
  Phone,
  ChevronDown,
  QrCode,
  Headphones,
  Share2,
} from "lucide-react";

const faqs = [
  {
    q: "三清山门票价格是多少？",
    a: "成人票180元/人，学生票90元/人（凭有效证件），60岁以上老人免票。景区内索道票单程80元，套票更优惠。",
  },
  {
    q: "景区开放时间是几点到几点？",
    a: "景区全年开放，旺季（4-10月）07:00-18:30，淡季（11-3月）08:00-17:30。索道首班车运营时间请关注当日公告。",
  },
  {
    q: "上山有哪些交通方式？",
    a: "可乘坐景区索道（推荐），也可步行上山，全程约4小时。山脚至索道站有免费摆渡车。建议提前预约，旺季地下停车场较为拥挤。",
  },
  {
    q: "景区内有哪些饮食住宿选择？",
    a: "峰顶区有三清山宾馆、观云山庄等共500余间客房。餐饮方面有多处餐厅和小吃摊点，价格适中。建议旺季提前预订住宿。",
  },
  {
    q: "雨天可以游览三清山吗？",
    a: "雨天是观赏云海的最佳时机！但部分路段有落石风险，请遵循景区安全指引。大风雨或雷电天气，部分栈道可能临时关闭。",
  },
  {
    q: "景区设施对老人儿童友好吗？",
    a: "景区全线无障碍改造，索道是老人儿童首选。婴儿车可免费寄存于游客中心，2岁以下儿童免票。景区提供轮椅租借服务。",
  },
];

const contactOptions = [
  {
    icon: MessageCircle,
    title: "官方微信",
    desc: "扫码关注，获取最新资讯和票务优惠",
    color: "from-green-500 to-green-700",
    action: "扫码关注",
    qr: "微信公众号",
    emoji: "💬",
  },
  {
    icon: Share2,
    title: "官方微博",
    desc: "关注微博，了解景区动态，参与话题互动",
    color: "from-orange-500 to-red-600",
    action: "立即关注",
    qr: "@三清山官方微博",
    emoji: "🔴",
  },
  {
    icon: Headphones,
    title: "旅客咨询",
    desc: "在线客服 7×16 小时响应，解答您的问题",
    color: "from-blue-500 to-blue-700",
    action: "发起咨询",
    qr: "在线客服",
    emoji: "🎧",
  },
  {
    icon: Phone,
    title: "咨询电话",
    desc: "景区官方服务热线，直线联系景区工作人员",
    color: "from-purple-500 to-purple-700",
    action: "立即拨打",
    qr: "0793-3601-000",
    emoji: "📞",
  },
];

export default function InteractSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section id="interact" ref={ref} className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-tag">游客互动</div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3">
            贴心服务
          </h2>
          <div className="section-divider" />
          <p className="text-gray-500 mt-4 max-w-xl mx-auto">
            全方位游客服务体系，让您的三清山之旅无忧无虑
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a6b3c] to-[#2d9e5e] flex items-center justify-center">
                <HelpCircle size={18} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">常见问题</h3>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                    openFaq === i ? "border-[#1a6b3c]/30 shadow-md" : "border-gray-100"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left bg-white hover:bg-gray-50 transition-colors"
                  >
                    <span className={`text-sm font-semibold pr-4 ${openFaq === i ? "text-[#1a6b3c]" : "text-gray-700"}`}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      className={`text-gray-400 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-[#1a6b3c]" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 bg-[#1a6b3c]/3 border-t border-[#1a6b3c]/10">
                          <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1a4b7a] to-[#2d6ec7] flex items-center justify-center">
                <Map size={18} className="text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">景区导览图</h3>
            </div>

            {/* Map placeholder */}
            <div className="relative bg-gradient-to-br from-[#0a2e1a] to-[#1a6b3c] rounded-3xl overflow-hidden h-80 md:h-96">
              {/* Grid lines */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Decorative mountain paths */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
                {/* Main path */}
                <path d="M50,280 Q100,200 150,150 Q200,100 250,80 Q300,60 350,40" stroke="rgba(200,168,75,0.6)" strokeWidth="2" fill="none" strokeDasharray="6,3" />
                {/* Side path */}
                <path d="M80,280 Q120,240 160,200 Q200,160 220,130" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" strokeDasharray="4,4" />
                <path d="M200,100 Q260,120 320,100 Q360,90 390,80" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" fill="none" strokeDasharray="4,4" />

                {/* Location pins */}
                {[
                  { x: 250, y: 80, label: "玉虚峰" },
                  { x: 180, y: 140, label: "南清园" },
                  { x: 130, y: 190, label: "索道站" },
                  { x: 320, y: 100, label: "西海岸" },
                  { x: 60, y: 260, label: "入口广场" },
                ].map((pin) => (
                  <g key={pin.label}>
                    <circle cx={pin.x} cy={pin.y} r="6" fill="#c8a84b" opacity="0.9" />
                    <circle cx={pin.x} cy={pin.y} r="10" fill="none" stroke="#c8a84b" strokeWidth="1" opacity="0.5" />
                    <text x={pin.x + 14} y={pin.y + 4} fill="white" fontSize="10" opacity="0.9">{pin.label}</text>
                  </g>
                ))}
              </svg>

              {/* Compass */}
              <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/15 border border-white/25 flex items-center justify-center text-white text-lg font-bold">
                ↑N
              </div>

              {/* Scale */}
              <div className="absolute bottom-4 left-4 flex items-center gap-1">
                <div className="h-1 w-16 bg-white/50 rounded" />
                <span className="text-white/60 text-xs">1km</span>
              </div>

              {/* Map title */}
              <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-sm rounded-xl px-3 py-1.5">
                <div className="text-white text-xs font-bold">三清山景区导览</div>
                <div className="text-white/60 text-[10px]">Sanqingshan Scenic Area</div>
              </div>

              {/* Overlay CTA */}
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <button className="btn-gold text-sm py-2.5 px-6 flex items-center gap-2">
                  <Map size={15} />
                  查看高清导览图
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Contact channels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-xl font-bold text-gray-800 text-center mb-8">联系我们</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactOptions.map((opt, i) => {
              const Icon = opt.icon;
              return (
                <motion.div
                  key={opt.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="group bg-white border border-gray-100 rounded-3xl p-6 text-center hover:shadow-xl transition-all duration-400 hover:-translate-y-2 cursor-pointer"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${opt.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                  </div>
                  <h4 className="text-gray-800 font-bold text-base mb-2">{opt.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed mb-4">{opt.desc}</p>

                  {/* QR placeholder */}
                  <div className="w-20 h-20 mx-auto bg-gray-100 rounded-xl flex items-center justify-center mb-4 border border-gray-200">
                    <div className="text-center">
                      <QrCode size={28} className="text-gray-400 mx-auto" />
                      <div className="text-gray-400 text-[9px] mt-1 leading-tight">{opt.qr}</div>
                    </div>
                  </div>

                  <button className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${opt.color} text-white text-sm font-semibold transition-all group-hover:shadow-md`}>
                    {opt.action}
                  </button>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
