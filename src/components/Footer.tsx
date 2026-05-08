"use client";

import { motion } from "framer-motion";
import {
  Mountain,
  Phone,
  Mail,
  MapPin,
  Globe2,
  Film,
  Camera,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useTranslation } from "react-i18next";

const socialLinks = [
  { Icon: Globe2, label: "Facebook", color: "hover:bg-blue-600" },
  { Icon: Film, label: "YouTube", color: "hover:bg-red-600" },
  { Icon: Camera, label: "Instagram", color: "hover:bg-pink-600" },
];

export default function Footer() {
  const { t } = useTranslation();
  const footerLinks = t("footer.links", { returnObjects: true }) as Array<{
    title: string;
    links: string[];
  }>;
  const bottomLinks = t("footer.bottomLinks", { returnObjects: true }) as string[];

  return (
    <footer className="footer-bg text-white">
      <div className="bg-gradient-to-r from-[#1a6b3c] to-[#2d9e5e] py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white text-xl font-bold mb-1">{t("footer.ctaTitle")}</h3>
              <p className="text-white/70 text-sm">{t("footer.ctaDesc")}</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn-gold flex items-center gap-2 text-sm">
                🎫 {t("buttons.ticket")}
              </button>
              <button className="btn-outline flex items-center gap-2 text-sm">
                📱 {t("buttons.download")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1a6b3c] to-[#2d9e5e] flex items-center justify-center shadow-lg">
                  <Mountain size={22} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-xl leading-tight">三清山</div>
                  <div className="text-[#c8a84b] text-xs tracking-widest">SANQINGSHAN</div>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                三清山，位于江西省上饶市玉山县境内，是中国著名的道教名山、国家5A级旅游景区、世界自然遗产地，以奇峰怪石、云海日出闻名于世。
              </p>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5 text-white/60 text-sm">
                  <Phone size={14} className="text-[#c8a84b]" />
                  <span>0793-3601-000</span>
                </div>
                <div className="flex items-center gap-2.5 text-white/60 text-sm">
                  <Mail size={14} className="text-[#c8a84b]" />
                  <span>service@sanqingshan.com</span>
                </div>
                <div className="flex items-start gap-2.5 text-white/60 text-sm">
                  <MapPin size={14} className="text-[#c8a84b] mt-0.5 flex-shrink-0" />
                  <span>江西省上饶市玉山县三清山风景名胜区</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map(({ Icon, label, color }) => (
                  <button
                    key={label}
                    title={label}
                    className={`w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-all duration-200 ${color} hover:scale-110`}
                  >
                    <Icon size={15} />
                  </button>
                ))}
                <button className="text-xs text-white/40 hover:text-white/70 transition-colors flex items-center gap-1">
                  更多平台 <ExternalLink size={11} />
                </button>
              </div>
            </div>

            {footerLinks.map((section) => (
              <div key={section.title}>
                <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">
                  {section.title}
                </h4>
                <ul className="space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-white/45 text-sm hover:text-white transition-colors flex items-center gap-1.5 group"
                      >
                        <ChevronRight size={12} className="text-[#c8a84b] opacity-0 group-hover:opacity-100 -ml-1 group-hover:ml-0 transition-all" />
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/8 py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/35 text-xs text-center md:text-left">
              © 2026 三清山国家级风景名胜区管委会 版权所有 |
              <a href="#" className="hover:text-white/60 ml-1">赣ICP备XXXXXXXX号</a>
            </p>
            <div className="flex items-center gap-5 flex-wrap justify-center md:justify-end">
              {bottomLinks.map((item) => (
                <a key={item} href="#" className="text-white/35 text-xs hover:text-white/60 transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
