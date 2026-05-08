"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Globe, ChevronDown, Mountain, Cloud } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

const languages = [
  { code: "zh", label: "中文" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "ru", label: "Русский" },
];

const navItems = [
  {
    labelKey: "nav.home",
    href: "#home",
  },
  {
    labelKey: "nav.about",
    href: "#about",
    children: [
      { labelKey: "nav.intro", href: "#intro" },
      { labelKey: "nav.news", href: "#news" },
      { labelKey: "nav.spots", href: "#spots" },
      { labelKey: "nav.gallery", href: "#gallery" },
      { labelKey: "nav.video", href: "#video" },
    ],
  },
  {
    labelKey: "nav.news",
    href: "#news",
  },
  {
    labelKey: "nav.spots",
    href: "#spots",
  },
  {
    labelKey: "nav.guide",
    href: "#guide",
  },
  {
    labelKey: "nav.culture",
    href: "#culture",
  },
  {
    labelKey: "nav.special",
    href: "#special",
  },
  {
    labelKey: "nav.interact",
    href: "#interact",
    children: [
      { labelKey: "nav.official_wechat", href: "#wechat" },
      { labelKey: "nav.official_weibo", href: "#weibo" },
    ],
  },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const activeLang = i18n.language || "zh";
  const weatherSummary = t("weather.summary");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (code: string) => {
    i18n.changeLanguage(code);
    window.localStorage.setItem("lang", code);
    setLangOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-[#0a2e1a]/95 backdrop-blur-xl shadow-2xl"
          : "bg-gradient-to-b from-black/50 to-transparent"
      )}
    >
      {/* Top bar */}
      <div className="border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <p className="text-white/60 text-xs">江西·三清山国家级风景名胜区</p>
            <div className="flex items-center gap-3 text-white/60 text-xs">
              <Cloud size={12} />
              <span>{weatherSummary}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:0793-3601-000" className="text-white/60 text-xs hover:text-white/90 transition-colors">
              📞 0793-3601-000
            </a>
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-white/70 hover:text-white text-xs transition-colors"
              >
                <Globe size={13} />
                <span>{languages.find((l) => l.code === activeLang)?.label}</span>
                <ChevronDown size={12} className={cn("transition-transform", langOpen && "rotate-180")} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 bg-[#0a2e1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden min-w-[120px] animate-fade-in">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => handleLanguageChange(lang.code)}
                      className={cn(
                        "w-full text-left px-4 py-2.5 text-xs hover:bg-white/10 transition-colors",
                        activeLang === lang.code ? "text-[#c8a84b] font-semibold" : "text-white/70"
                      )}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link href="#home" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a6b3c] to-[#2d9e5e] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Mountain size={20} className="text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-lg leading-tight tracking-wide">三清山</div>
              <div className="text-[#c8a84b] text-xs tracking-widest">SANQINGSHAN</div>
            </div>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li
                key={item.labelKey}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.labelKey)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 text-sm font-medium text-white/85 hover:text-white",
                    "rounded-lg transition-all duration-200 hover:bg-white/10",
                    "relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2",
                    "after:h-0.5 after:w-0 hover:after:w-4/5 after:bg-[#c8a84b] after:rounded-full after:transition-all after:duration-300"
                  )}
                >
                  {t(item.labelKey)}
                  {item.children && <ChevronDown size={13} className={cn("transition-transform", activeDropdown === item.labelKey && "rotate-180")} />}
                </a>
                {item.children && activeDropdown === item.labelKey && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-40">
                    <div className="bg-[#0a2e1a]/98 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-fade-up">
                      {item.children.map((child) => (
                        <a
                          key={child.labelKey}
                          href={child.href}
                          className="block px-4 py-3 text-sm text-white/75 hover:text-white hover:bg-white/8 transition-all border-b border-white/5 last:border-0"
                        >
                          {t(child.labelKey)}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <button className="btn-gold text-sm py-2 px-5">{t("nav.tickets")}</button>
          </div>

          <button
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0a2e1a]/98 backdrop-blur-xl border-t border-white/10 animate-slide-in-down">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.labelKey}>
                <a
                  href={item.href}
                  className="block px-4 py-3 text-white/85 text-sm font-medium rounded-xl hover:bg-white/10 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {t(item.labelKey)}
                </a>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <a
                        key={child.labelKey}
                        href={child.href}
                        className="block px-4 py-2.5 text-white/60 text-xs rounded-xl hover:bg-white/8 transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        → {t(child.labelKey)}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 pb-1">
              <button className="btn-gold w-full text-center">{t("nav.tickets")}</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
