"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TabKey } from "@/data/clubData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutTab from "@/components/tabs/AboutTab";
import TeamTab from "@/components/tabs/TeamTab";
import RacingAeolusTab from "@/components/tabs/RacingAeolusTab";
import GalleryTab from "@/components/tabs/GalleryTab";
import ScheduleTab from "@/components/tabs/ScheduleTab";
import SponsorsTab from "@/components/tabs/SponsorsTab";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabKey>("biz-kimiz");

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white via-[#F8FAF5] to-[#85C226]/35 text-[#1E293B] selection:bg-[#85C226] selection:text-[#1E293B]">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === "biz-kimiz" && <AboutTab setActiveTab={setActiveTab} />}
            {activeTab === "ekip" && <TeamTab />}
            {activeTab === "racing-aeolus" && <RacingAeolusTab />}
            {activeTab === "arsiv" && <GalleryTab />}
            {activeTab === "takvim" && <ScheduleTab />}
            {activeTab === "sponsorlar" && <SponsorsTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}