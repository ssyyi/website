"use client";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import NewsTicker from "@/components/NewsTicker";
import AboutSection from "@/components/AboutSection";
import NewsSection from "@/components/NewsSection";
import SpotsSection from "@/components/SpotsSection";
import VideoSection from "@/components/VideoSection";
import GallerySection from "@/components/GallerySection";
import GuideSection from "@/components/GuideSection";
import CultureSection from "@/components/CultureSection";
import SpecialSection from "@/components/SpecialSection";
import RecommendSection from "@/components/RecommendSection";
import InteractSection from "@/components/InteractSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* 固定导航栏 */}
      <Navbar />

      {/* Hero 全屏首图 */}
      <HeroSection />

      {/* 通知滚动条（吸附在 Navbar 下方） */}
      <NewsTicker />

      {/* 走进三清山 */}
      <AboutSection />

      {/* 景区资讯 */}
      <NewsSection />

      {/* 景区景点 */}
      <SpotsSection />

      {/* 视频欣赏 */}
      <VideoSection />

      {/* 图片欣赏 */}
      <GallerySection />

      {/* 游玩攻略 */}
      <GuideSection />

      {/* 文化三清山 */}
      <CultureSection />

      {/* 特色专题 */}
      <SpecialSection />

      {/* 推荐路线 */}
      <RecommendSection />

      {/* 游客互动 */}
      <InteractSection />

      {/* 页脚 */}
      <Footer />

      {/* 悬浮购票 + 回顶 */}
      <FloatingActions />
    </main>
  );
}
