import React from "react";
import Image from "next/image";
import { Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white text-[#838382] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-3 text-[#1E293B] font-bold">
          <Image
            src="/images/reklogobb.png"
            alt="Rüzgar Enerjisi Kulübü"
            width={28}
            height={28}
            className="object-contain"
          />
          <span>Rüzgar Enerjisi Kulübü © {new Date().getFullYear()}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-[#4D7C0F]" />
            İstanbul, Türkiye 
          </span>
          <a
            href="mailto:ruzgarkulubu@gmail.com"
            className="flex items-center gap-1.5 hover:text-[#1E293B] transition"
          >
            <Mail className="w-4 h-4 text-[#4D7C0F]" />
            ruzgarkulubu@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}