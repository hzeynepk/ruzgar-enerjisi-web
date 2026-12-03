"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Wrench,
  Cpu,
  GraduationCap,
  ArrowUpRight,
  Target,
  Compass,
  Sparkles,
} from "lucide-react";
import { TabKey } from "@/data/clubData";

interface AboutTabProps {
  setActiveTab?: (tab: TabKey) => void;
}

export default function AboutTab({ setActiveTab }: AboutTabProps) {
  const pillars = [
    {
      icon: <Wrench className="w-7 h-7 text-[#4D7C0F]" />,
      badge: "Ar-Ge & Prototipleme",
      title: "Aerodinamik & Kompozit Üretim",
      description:
        "Düşük sürtünmeli gövde kabukları, yüksek tork üreten rüzgar türbini kanatları ve verimli mekanik aktarma organlarını atölyemizde sıfırdan tasarlayıp üretiyoruz.",
    },
    {
      icon: <Cpu className="w-7 h-7 text-[#4D7C0F]" />,
      badge: "Kontrol & Aviyonik",
      title: "Akıllı Telemetri & Hatve Kontrolü",
      description:
        "Anlık rüzgar hızı ve yönüne göre kanat hatve (pitch) açısını optimize eden gömülü kontrol sistemleri ve sürücü gösterge arayüzleri geliştiriyoruz.",
    },
    {
      icon: <GraduationCap className="w-7 h-7 text-[#4D7C0F]" />,
      badge: "Eğitim & Ekosistem",
      title: "Sürdürülebilirlik & Teknik Gelişim",
      description:
        "Simülasyon atölyeleri (CFD, CAD), saha gezileri ve sektör buluşmalarıyla kampüste yenilenebilir enerji mühendisliği kültürünü yaygınlaştırıyoruz.",
    },
  ];

  const stats = [
    { label: "Mühendislik Disiplini", value: "6+" },
    { label: "Aktif Proje Ekibi", value: "4 Birim" },
    { label: "Ana Hedef Yarış", value: "Racing Aeolus" },
    { label: "Enerji Kaynağı", value: "%100 Rüzgar" },
  ];

  return (
    <div className="space-y-16">
      {/* 1. KUTUSUZ HERO BÖLÜMÜ (Solda Metin, Sağda anasayfa.jpg) */}
      <section className="pt-2 pb-4">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Sol Taraf: Başlık ve Açıklama */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#A3E635]/25 text-[#4D7C0F] border border-[#85C226]/40">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Yıldız Teknik Üniversitesi • Wind Energy Club</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1E293B] leading-[1.12]">
              Doğanın Gücünü Mühendislik ve Yazılımla{" "}
              <span className="text-[#4D7C0F]">Harekete Dönüştürüyoruz.</span>
            </h1>

            <p className="text-[#1E293B]/75 text-base md:text-lg leading-relaxed">
              Farklı mühendislik bölümlerinden öğrencileri bir araya getiren topluluğumuz;
              yenilenebilir enerji teknolojileri üzerine Ar-Ge projeleri yürütür ve
              tasarladığı rüzgar enerjili araçla ülkemizi Hollanda&apos;da düzenlenen
              uluslararası <strong className="text-[#1E293B]">Racing Aeolus</strong> yarışmasında temsil eder.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setActiveTab?.("racing-aeolus")}
                className="px-6 py-3.5 bg-[#4D7C0F] hover:bg-[#85C226] text-white hover:text-[#1E293B] font-bold rounded-xl transition flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Racing Aeolus Projemiz</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab?.("ekip")}
                className="px-6 py-3.5 bg-[#1E293B] hover:bg-[#1E293B]/90 text-white font-semibold rounded-xl transition cursor-pointer"
              >
                Ekibi Tanı
              </button>
            </div>
          </div>

          {/* Sağ Taraf: anasayfa.jpg Görseli */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-xl rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="/images/anasayfa.jpg"
                alt="YTÜ Rüzgar Enerjisi Kulübü"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. HIZLI GÖSTERGELER */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white/90 backdrop-blur-xs border border-[#E2E8F0] rounded-2xl p-5 text-center shadow-2xs"
          >
            <div className="text-2xl md:text-3xl font-extrabold text-[#1E293B]">
              {stat.value}
            </div>
            <div className="text-xs md:text-sm text-[#838382] font-medium mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* 3. MİSYON & VİZYON */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white/90 backdrop-blur-xs border border-[#E2E8F0] rounded-2xl p-7 space-y-3 shadow-2xs">
          <div className="flex items-center gap-2.5 text-[#4D7C0F] font-bold text-lg">
            <Target className="w-5 h-5" />
            <h2 className="text-[#1E293B]">Misyonumuz</h2>
          </div>
          <p className="text-[#1E293B]/75 text-sm md:text-base leading-relaxed">
            Üniversite öğrencilerine teorik mühendislik bilgilerini gerçek bir prototip
            üzerinde uygulama fırsatı sunmak; disiplinlerarası takım çalışmasıyla düşük
            karbonlu ulaşım ve mikro türbin teknolojilerinde yenilikçi çözümler üretmektir.
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-xs border border-[#E2E8F0] rounded-2xl p-7 space-y-3 shadow-2xs">
          <div className="flex items-center gap-2.5 text-[#4D7C0F] font-bold text-lg">
            <Compass className="w-5 h-5" />
            <h2 className="text-[#1E293B]">Vizyonumuz</h2>
          </div>
          <p className="text-[#1E293B]/75 text-sm md:text-base leading-relaxed">
            Uluslararası rüzgar enerjisi yarışmalarında sürdürülebilir mühendislik
            başarılarıyla tanınan, sektöre donanımlı araştırmacılar ve girişimciler
            kazandıran öncü bir öğrenci topluluğu olmaktır.
          </p>
        </div>
      </section>

      {/* 4. ÇALIŞMA ALANLARIMIZ */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1E293B]">
            Çalışma Alanlarımız
          </h2>
          <p className="text-[#1E293B]/70 text-sm md:text-base mt-1">
            Tasarım masasından yarış pistine uzanan mühendislik sürecimiz.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/95 backdrop-blur-xs border border-[#E2E8F0] hover:border-[#4D7C0F] transition rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xs"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-[#F8FAF5] border border-[#E2E8F0]">
                    {item.icon}
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#A3E635]/30 text-[#4D7C0F]">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1E293B]">{item.title}</h3>
                <p className="text-[#1E293B]/75 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}