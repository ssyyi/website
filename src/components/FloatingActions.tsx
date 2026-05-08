"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, ArrowUp, X, Phone } from "lucide-react";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {/* Floating ticket button */}
      <div className="fixed right-5 bottom-24 z-50 flex flex-col items-end gap-3">
        {/* Quick panel */}
        <AnimatePresence>
          {showPanel && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 10 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 w-56"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-gray-800 text-sm">快捷服务</span>
                <button onClick={() => setShowPanel(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={15} />
                </button>
              </div>
              <div className="space-y-2">
                {[
                  { label: "🎫 在线购票", sub: "立即预订，免排队" },
                  { label: "🗺️ 景区导览", sub: "查看高清导览地图" },
                  { label: "🏨 住宿预订", sub: "专属优惠·峰顶景观房" },
                  { label: "📱 小程序购票", sub: "扫码即可" },
                ].map((item) => (
                  <button
                    key={item.label}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div className="text-sm font-medium text-gray-700">{item.label}</div>
                    <div className="text-xs text-gray-400">{item.sub}</div>
                  </button>
                ))}
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-2 px-3 py-2">
                    <Phone size={13} className="text-[#1a6b3c]" />
                    <span className="text-xs text-gray-500">0793-3601-000</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main FAB */}
        <motion.button
          onClick={() => setShowPanel(!showPanel)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-[#c8a84b] to-[#e8c870] shadow-2xl flex items-center justify-center text-white relative"
        >
          <ShoppingCart size={22} />
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-[#c8a84b] animate-ping opacity-20" />
        </motion.button>
        <div className="text-center text-[10px] text-gray-500 font-medium">购票</div>
      </div>

      {/* Scroll to top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed right-5 bottom-6 z-50 w-11 h-11 rounded-full bg-[#1a6b3c] shadow-xl flex items-center justify-center text-white hover:bg-[#2d9e5e] transition-colors"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
