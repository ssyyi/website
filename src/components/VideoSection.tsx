"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useTranslation } from "react-i18next";
import { PlayCircle, Film, Volume2 } from "lucide-react";

type VideoItem = {
  id: number;
  title: string;
  desc: string;
  duration: string;
  views: string;
  gradient: string;
  emoji: string;
  featured: boolean;
};

export default function VideoSection() {
  const { t } = useTranslation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const videos = t("video.list", { returnObjects: true }) as VideoItem[];

  const mainVideo = videos.find((v) => v.featured) ?? videos[0];
  const sideVideos = videos.filter((v) => v.id !== mainVideo?.id);

  if (!mainVideo) {
    return null;
  }

  return (
    <section id="video" ref={ref} className="py-16 md:py-20 bg-[#071f0f]">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-block bg-white/10 border border-white/20 text-white/80 px-4 py-1.5 rounded-full text-sm font-medium mb-3 tracking-wide">
            {t("sections.videoTag")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-3">
            {t("sections.videoHeadingBefore")}
            <span className="gradient-text">{t("sections.videoHeadingHighlight")}</span>
            {t("sections.videoHeadingAfter")}
          </h2>
          <div className="w-14 h-0.5 bg-gradient-to-r from-[#c8a84b] to-transparent mx-auto" />
          <p className="text-white/50 mt-4">{t("sections.videoDesc")}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Video */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div
              className={`relative rounded-3xl overflow-hidden aspect-video bg-gradient-to-br ${mainVideo.gradient} group cursor-pointer`}
            >
              {/* Mock video thumbnail */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-9xl">{mainVideo.emoji}</div>
              </div>

              {/* Scan lines effect */}
              <div
                className="absolute inset-0 opacity-5"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)",
                }}
              />

              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />

              {/* Play button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border-2 border-white/50 flex items-center justify-center shadow-2xl"
                >
                  <PlayCircle size={44} className="text-white" fill="rgba(255,255,255,0.3)" />
                </motion.div>
              </div>

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="flex items-center gap-2 mb-2">
                  <Film size={14} className="text-[#c8a84b]" />
                  <span className="text-[#c8a84b] text-xs font-medium">{t("video.featuredBadge")}</span>
                </div>
                <h3 className="text-white text-xl font-bold mb-1">{mainVideo.title}</h3>
                <p className="text-white/70 text-sm">{mainVideo.desc}</p>
                <div className="flex items-center gap-4 mt-3 text-white/50 text-xs">
                  <span className="flex items-center gap-1">
                    <Volume2 size={12} /> {mainVideo.duration}
                  </span>
                  <span>
                    👁️ {mainVideo.views}
                    {t("video.viewsSuffix")}
                  </span>
                </div>
              </div>

              {/* Duration badge */}
              <div className="absolute top-4 right-4 bg-black/60 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">
                {mainVideo.duration}
              </div>
            </div>
          </motion.div>

          {/* Side videos */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col gap-4"
          >
            {sideVideos.map((video, i) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                className={`group relative bg-gradient-to-br ${video.gradient} rounded-2xl overflow-hidden cursor-pointer flex-1 min-h-[120px]`}
              >
                <div className="absolute inset-0 flex items-center justify-end pr-6 opacity-30">
                  <span className="text-6xl">{video.emoji}</span>
                </div>

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

                <div className="relative p-5 h-full flex flex-col justify-between">
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">{video.title}</h4>
                    <p className="text-white/60 text-xs line-clamp-1">{video.desc}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white/50 text-xs">
                      <span>{video.duration}</span>
                      <span>·</span>
                      <span>
                        {video.views}
                        {t("video.viewsSuffix")}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <PlayCircle size={16} className="text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* More videos button */}
            <button
              type="button"
              className="w-full py-3 rounded-2xl border border-white/20 text-white/60 text-sm hover:bg-white/8 hover:text-white transition-all flex items-center justify-center gap-2"
            >
              <Film size={15} />
              {t("video.moreVideos")}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
