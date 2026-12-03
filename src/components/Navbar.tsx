"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TabKey } from "@/data/clubData";

interface NavbarProps {
  activeTab: TabKey;
  setActiveTab: (tab: TabKey) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const tabs: { key: TabKey; label: string }[] = [
    { key: "biz-kimiz", label: "Biz Kimiz" },
    { key: "ekip", label: "Ekip" },
    { key: "racing-aeolus", label: "Racing Aeolus" },
    { key: "arsiv", label: "Görsel Arşiv" },
    { key: "takvim", label: "Takvim" },
    { key: "sponsorlar", label: "Sponsorlar" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="w-full px-4 md:px-10 h-28 flex items-center justify-between">
        {/* En Sol: Büyük Logo + YTÜ Rüzgar Enerjisi Kulübü */}
        <button
          onClick={() => setActiveTab("biz-kimiz")}
          className="flex items-center gap-4 text-left cursor-pointer group shrink-0"
        >
          <Image
            src="/images/reklogobb.png"
            alt="YTÜ Rüzgar Enerjisi Kulübü Logo"
            width={92}
            height={92}
            className="w-20 h-20 md:w-22 md:h-22 object-contain transition-transform duration-200 group-hover:scale-105"
            priority
          />
          <span className="text-lg md:text-2xl font-extrabold tracking-tight text-[#1E293B] group-hover:text-[#4D7C0F] transition-colors">
            YTÜ Rüzgar Enerjisi Kulübü
          </span>
        </button>

        {/* Sağ Taraf: Kaydırma Çubuksuz, Sade Yan Yana Sekmeler */}
        <nav className="flex items-center gap-7 lg:gap-11">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`relative py-2 text-base md:text-[17px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  isActive
                    ? "text-[#4D7C0F]"
                    : "text-[#1E293B] hover:text-[#85C226]"
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute left-0 right-0 -bottom-1 h-[3px] rounded-full bg-[#4D7C0F]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}