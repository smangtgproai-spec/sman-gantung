/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, GraduationCap, Users, Library, Award, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { WelcomeHeroData, SMAN1GantungData } from "../types";

interface WelcomeHeroProps {
  data: WelcomeHeroData;
  schoolData: SMAN1GantungData;
  onNavigate: (tab: any) => void;
  logoUrl: string;
}

export default function WelcomeHero({
  data,
  schoolData,
  onNavigate,
  logoUrl,
}: WelcomeHeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const banners = data.banners || [];

  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  // Dynamically calculate metrics
  const totalGuru = schoolData.staff.filter((s) => s.role === "GURU").length;
  const totalTU = schoolData.staff.filter((s) => s.role === "TU").length;
  const totalSiswa =
    schoolData.students.counts.kelasX +
    schoolData.students.counts.kelasXI +
    schoolData.students.counts.kelasXII;

  const quickStats = [
    { label: "Siswa Aktif", count: totalSiswa, icon: <GraduationCap size={18} />, color: "bg-blue-50 text-blue-600", tab: "siswa" },
    { label: "Guru & Staff", count: totalGuru + totalTU, icon: <Users size={18} />, color: "bg-emerald-50 text-emerald-600", tab: "guru" },
    { label: "Ekstrakurikuler", count: schoolData.extracurriculars.length, icon: <Library size={18} />, color: "bg-purple-50 text-purple-600", tab: "ekskul" },
    { label: "Prestasi Terdaftar", count: schoolData.achievements.length, icon: <Award size={18} />, color: "bg-amber-50 text-amber-600", tab: "prestasi" },
  ];

  return (
    <div className="relative overflow-hidden bg-[#F8FAFC] pb-16 pt-6 sm:pb-24">
      {/* Background Graphic elements */}
      <div className="absolute right-0 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-blue-100/35 blur-3xl" />
      <div className="absolute left-10 bottom-0 -z-10 h-[300px] w-[300px] rounded-full bg-slate-200/45 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Banner Carousel Slider - positioned below header */}
        {banners.length > 0 && (
          <div className="mb-10 relative group/carousel overflow-hidden rounded-2xl bg-slate-900 shadow-xl border border-slate-200/80 z-10">
            {/* Viewport wrapper */}
            <div className="relative h-48 sm:h-64 md:h-80 lg:h-[340px] w-full overflow-hidden">
              {banners.map((slide, idx) => (
                <div
                  key={slide.id || idx}
                  className={`absolute inset-0 w-full h-full transform transition-all duration-700 ease-in-out ${
                    idx === currentSlide
                      ? "opacity-100 translate-x-0 scale-100 z-10"
                      : "opacity-0 translate-x-full scale-95 z-0 pointer-events-none"
                  }`}
                >
                  {/* Backdrop Overlay for text legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent z-10" />
                  <img
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover/carousel:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Text content panel */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 z-20 text-white flex flex-col justify-end h-full">
                    <span className="font-mono text-[8px] sm:text-[9px] uppercase font-bold text-amber-400 bg-amber-950/85 px-2.5 py-1 rounded-full border border-amber-800 w-fit mb-2.5 shadow-sm">
                      Kabar Utama & Agenda
                    </span>
                    <h2 className="font-sans text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold tracking-tight drop-shadow text-white max-w-3xl leading-tight">
                      {slide.title}
                    </h2>
                    <p className="mt-1.5 text-[11px] sm:text-xs md:text-sm text-slate-200 leading-relaxed font-sans max-w-2xl font-light drop-shadow">
                      {slide.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            {banners.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 rounded-full bg-slate-950/30 hover:bg-slate-950/70 text-white transition z-35 cursor-pointer backdrop-blur-xs border border-white/10"
                  aria-label="Slide sebelumnya"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % banners.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 rounded-full bg-slate-950/30 hover:bg-slate-950/70 text-white transition z-35 cursor-pointer backdrop-blur-xs border border-white/10"
                  aria-label="Slide berikutnya"
                >
                  <ChevronRight size={16} />
                </button>

                {/* Dot Indicators */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-35">
                  {banners.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentSlide ? "w-5 bg-blue-500" : "w-1.5 bg-white/40 hover:bg-white"
                      }`}
                      aria-label={`Buka slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Welcome Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main text area */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 rounded-full border border-blue-100 bg-blue-50/70 px-3 py-1 text-xs font-semibold text-blue-800 w-fit"
            >
              <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
              <span>Selamat Datang • Website Resmi SMANSA Gantung</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-sans text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl"
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 leading-tight">
                {data.title}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 font-sans text-sm leading-relaxed text-slate-600 sm:text-base"
            >
              {data.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button
                id="hero-btn-profile"
                onClick={() => onNavigate("profil")}
                className="inline-flex items-center justify-center space-x-2 rounded-xl bg-blue-600 px-6 py-3 font-sans text-xs font-bold text-white shadow-lg shadow-blue-200 hover:bg-blue-750 transition-all cursor-pointer"
              >
                <span>Telusuri Profil Sekolah</span>
                <ArrowRight size={14} />
              </button>
              <button
                id="hero-btn-spmb"
                onClick={() => onNavigate("spmb")}
                className="inline-flex items-center justify-center space-x-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-sans text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm cursor-pointer"
              >
                <span>Informasi PPDB 2026</span>
              </button>
            </motion.div>
          </div>

          {/* School Image Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl border border-slate-200/60 bg-slate-200">
              <img
                src={data.backgroundImageUrl}
                alt="Gedung SMAN 1 Gantung"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Logo Badge */}
            <div className="absolute -left-5 -bottom-5 flex items-center space-x-3 rounded-2xl bg-white/95 backdrop-blur px-5 py-3 shadow-xl border border-slate-100">
              <img
                src={logoUrl}
                alt="Logo SMAN 1 Gantung"
                className="h-10 w-10 object-contain"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="block font-sans text-xs font-extrabold text-slate-900 leading-none">
                  SMANSA
                </span>
                <span className="block font-mono text-[9px] font-bold text-slate-400 mt-1">
                  GANTUNG EST.2002
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Stats Panel */}
        <div className="mt-20">
          <div className="text-center">
            <h2 className="font-sans text-xs font-extrabold text-blue-600 uppercase tracking-widest">
              Layanan & Statistik
            </h2>
            <p className="mt-1 font-sans text-2xl font-bold tracking-tight text-slate-900">
              Sekolah Kita Hari Ini dalam Angka
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {quickStats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
                onClick={() => onNavigate(stat.tab)}
                className="flex flex-col justify-between rounded-2xl bg-white p-5 border border-slate-100 hover:border-blue-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between">
                  <span className={`rounded-xl p-2.5 ${stat.color} transition-colors group-hover:bg-blue-600 group-hover:text-white`}>
                    {stat.icon}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-blue-600 transition-colors">
                    Lihat &rarr;
                  </span>
                </div>
                <div className="mt-4">
                  <span className="block font-sans text-2xl font-black text-slate-900">
                    {stat.count}
                  </span>
                  <span className="block font-sans text-xs font-medium text-slate-500 mt-0.5">
                    {stat.label}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Highlight Laskar Pelangi Section */}
        <div
          className="mt-16 rounded-2xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden border border-slate-700 bg-cover bg-center relative z-0"
          style={{
            backgroundImage: data.inspirasiBgUrl
              ? `linear-gradient(to right, rgba(15, 23, 42, 0.95) 40%, rgba(15, 23, 42, 0.5) 100%), url(${data.inspirasiBgUrl})`
              : "linear-gradient(to top right, #0f172a, #1e293b, #070f2e)",
          }}
        >
          <div className="absolute right-0 bottom-0 top-0 opacity-10 pointer-events-none z-[-1]">
            <svg width="400" height="400" fill="none" viewBox="0 0 100 100">
              <path d="M0,50 Q25,20 50,50 T100,50" stroke="currentColor" strokeWidth="2" />
              <path d="M0,60 Q25,30 50,60 T100,60" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
          <div className="max-w-3xl relative z-10">
            <span className="font-mono text-[9px] uppercase font-bold text-blue-400 bg-blue-950/80 px-2.5 py-1 rounded-full border border-blue-800">
              Inspirasi Nusantara
            </span>
            <h3 className="mt-4 font-sans text-2xl font-bold sm:text-3xl">
              {data.inspirasiTitle || "Tumbuh dan Menginspirasi di Bumi Laskar Pelangi"}
            </h3>
            <p className="mt-4 text-slate-300 font-sans text-xs leading-relaxed">
              {data.inspirasiContent || "Kecamatan Gantung, Belitung Timur bukan hanya sekedar tempat geografis. Di sinilah kisah legendaris pembakar semangat pendidikan karya Andrea Hirata lahir. Kami menyerap sari pati ketabahan moral tersebut, mendidik setiap laskar berbakat kami untuk bermimpi setinggi langit dan kembali mengabdi membangun negeri tercinta."}
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate("berita")}
                className="inline-flex items-center space-x-1 font-sans text-xs font-medium text-blue-400 hover:text-blue-300 cursor-pointer"
              >
                <span>Baca Info & Kegiatan Terbaru</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
