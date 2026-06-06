/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Newspaper, Calendar, Clock, MapPin, Tag, ChevronDown, BookOpen } from "lucide-react";
import { NewsData, MonthlyAgendaGroup } from "../types";

interface BeritaProps {
  newsList: NewsData[];
  agendaList: MonthlyAgendaGroup[];
}

export default function Berita({ newsList, agendaList }: BeritaProps) {
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | "Kegiatan" | "Pengumuman" | "Prestasi">("ALL");

  const filteredNews = newsList.filter((n) => {
    if (selectedCategory === "ALL") return true;
    return n.category === selectedCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          Kabar Terkini
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Berita Sekolah & Agenda Akademik
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Ikuti perkembangan program, pengumuman darurat, liputan dokumenter, serta agenda bulanan resmi SMAN 1 Gantung.
        </p>
      </div>

      {/* Grid: Berita on Left (2/3 width) & Agenda on Right (1/3 width) */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        {/* Left Column: News portal */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-50 pb-4">
            <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Newspaper size={18} className="text-emerald-600" />
              <span>Koridor Media Sekolah</span>
            </h3>

            {/* Category tabs */}
            <div className="flex flex-wrap space-x-1 border border-slate-100 bg-slate-50 p-1 rounded-xl w-fit">
              {["ALL", "Kegiatan", "Pengumuman", "Prestasi"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`rounded-lg px-2.5 py-1 font-sans text-[10px] font-bold transition ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {cat === "ALL" ? "Semua Berita" : cat}
                </button>
              ))}
            </div>
          </div>

          {/* News Cards stack */}
          {filteredNews.length > 0 ? (
            <div className="space-y-6">
              {filteredNews.map((news) => (
                <motion.div
                  key={news.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-5 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm hover:border-emerald-150 hover:shadow transition"
                >
                  {/* Photo area with absolute category tag */}
                  <div className="md:col-span-4 aspect-video md:aspect-square w-full overflow-hidden rounded-xl bg-slate-50 relative border border-slate-50">
                    <img
                      src={news.imageUrl || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600&auto=format&fit=crop"}
                      alt={news.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2 left-2 rounded-full bg-slate-900/80 backdrop-blur-md px-2.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider text-white border border-slate-700">
                      {news.category}
                    </span>
                  </div>

                  {/* Text details */}
                  <div className="md:col-span-8 flex flex-col justify-between">
                    <div>
                      <span className="font-mono text-[9px] font-semibold text-slate-400">
                        Dipublikasikan: {news.date}
                      </span>
                      <h4 className="mt-2 font-sans text-xs font-extrabold text-slate-950 leading-snug tracking-tight group-hover:text-emerald-700 transition">
                        {news.title}
                      </h4>
                      <p className="mt-2.5 font-sans text-xs text-slate-500 leading-relaxed max-h-[75px] overflow-hidden truncate">
                        {news.content}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-dashed border-slate-50 flex items-center justify-between font-mono text-[10px] text-slate-400">
                      <span className="font-semibold text-emerald-700">Oleh: Humas SMANSA Gantung</span>
                      <span className="group-hover:translate-x-1 transition-transform">Baca &rarr;</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 p-8 text-center text-slate-400 font-bold">
              Tidak ada berita terdaftar untuk kategori terpilih.
            </div>
          )}
        </div>

        {/* Right Column: Monthly Agenda Board */}
        <div className="lg:col-span-4 space-y-6">
          <div className="border-b border-slate-50 pb-4">
            <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Calendar size={18} className="text-emerald-600" />
              <span>Agenda Bulanan Resmi</span>
            </h3>
          </div>

          <div className="space-y-6">
            {agendaList.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm space-y-4"
              >
                {/* Header of agenda month */}
                <h4 className="font-sans text-xs font-extrabold text-slate-950 uppercase tracking-wider pb-2 border-b border-slate-100 flex items-center justify-between text-emerald-800">
                  <span>{group.month}</span>
                  <span className="font-mono text-[9px] font-medium bg-emerald-50 px-2.5 py-0.5 rounded text-emerald-800 lowercase">
                    {group.events.length} program
                  </span>
                </h4>

                {/* List calendar objects inside month */}
                {group.events.length > 0 ? (
                  <div className="space-y-4">
                    {group.events.map((event) => (
                      <div
                        key={event.id}
                        className="flex items-start space-x-3 group/item border-b border-dashed border-slate-50 last:border-0 last:pb-0 pb-3"
                      >
                        {/* Simulated date box */}
                        <div className="flex h-10 w-10 flex-col items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 shrink-0 border border-emerald-100 font-mono">
                          <span className="text-[11px] font-black">{event.date.split(" ")[0]}</span>
                          <span className="text-[8px] font-extrabold uppercase leading-none mt-0.5">{event.date.split(" ")[1]?.slice(0, 3)}</span>
                        </div>

                        <div>
                          <h5 className="font-sans text-[11px] font-bold text-slate-900 group-hover/item:text-emerald-700 transition leading-snug">
                            {event.title}
                          </h5>
                          <div className="mt-1 flex items-center space-x-1.5 font-mono text-[9px] text-slate-400 font-semibold">
                            <Clock size={10} className="text-slate-400" />
                            <span>Waktu: {event.time}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-400 font-medium italic text-center">
                    Belum dijadwalkan kegiatan bulan ini.
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
