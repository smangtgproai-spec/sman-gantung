/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Award, Trophy, Star, Sparkles, CalendarDays } from "lucide-react";
import { SchoolAchievement } from "../types";

interface PrestasiProps {
  data: SchoolAchievement[];
}

export default function Prestasi({ data }: PrestasiProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          Galeri Penghargaan
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Prestasi Gemilang SMAN 1 Gantung
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Uraian catatan keberhasilan istimewa murid-murid berbakat dan dewan pengajar kami yang sukses mengukir mahakarya emas di kancah nasional maupun daerah.
        </p>
      </div>

      {/* Achievements Listing Grid */}
      {data.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {data.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * index, duration: 0.35 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:border-emerald-200 hover:shadow-md transition duration-300"
            >
              <div>
                {/* Photo showcase with float badge */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 border border-slate-50">
                  <img
                    src={achievement.photoUrl || "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800&auto=format&fit=crop"}
                    alt={achievement.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-104"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5 rounded-full bg-emerald-600/95 backdrop-blur-sm text-white font-sans text-[9px] font-black px-3 py-1 uppercase tracking-wider shadow">
                    <Trophy size={10} className="text-amber-300 animate-pulse" />
                    <span>{achievement.rank}</span>
                  </div>
                </div>

                {/* Content text metadata */}
                <div className="mt-4 pb-2">
                  <div className="flex items-center space-x-2 text-[10px] font-mono font-bold text-slate-400">
                    <CalendarDays size={12} className="text-slate-450" />
                    <span>{achievement.date}</span>
                  </div>
                  <h3 className="mt-2 font-sans text-xs font-extrabold text-slate-950 leading-tight tracking-tight group-hover:text-emerald-700 transition">
                    {achievement.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-xs text-slate-500 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>

              {/* Card Footer decorative banner */}
              <div className="mt-4 pt-3.5 border-t border-slate-50 flex items-center justify-between text-[11px] font-semibold text-emerald-700 font-mono">
                <span className="flex items-center space-x-1">
                  <Star size={11} className="text-amber-500 shrink-0" />
                  <span>Sertifikat ttd. Dinas</span>
                </span>
                <span>Verified SMANSA</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center rounded-2xl border border-dashed border-slate-200 p-12 bg-white">
          <Award size={40} className="mx-auto text-slate-300" />
          <h4 className="mt-4 font-sans text-xs font-bold text-slate-800">
            Daftar Prestasi Kosong
          </h4>
          <p className="mt-1 font-sans text-[11px] text-slate-500">
            Belum ada catatan medali/penghargaan terdaftar dalam manajemen data admin.
          </p>
        </div>
      )}

      {/* Hall of Fame Background summary and motivators */}
      <div className="mt-16 bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex items-center space-x-2 text-emerald-700">
            <Sparkles size={16} />
            <h4 className="font-sans text-xs font-black uppercase tracking-wider">Lencana Prestasi Bersertifikat Juara</h4>
          </div>
          <p className="mt-2 font-sans text-xs text-slate-600 leading-relaxed">
            Punya rincian sertifikasi kejuaraan baru yang belum tertuang di atas? Kirimkan salinan sertifikat fisik digital Anda langsung ke ruang Pengurus Kependidikan/Kesiswaan SMAN 1 Gantung untuk didaftarkan dan divalidasi oleh operator admin web segera!
          </p>
        </div>
        <div className="shrink-0 flex space-x-2 font-sans text-xs font-bold text-slate-700">
          <span className="rounded-xl border border-slate-200 bg-white p-3 shadow-inner">🏆 12+ Piala Emas</span>
          <span className="rounded-xl border border-slate-200 bg-white p-3 shadow-inner">⭐ 25+ Kejuaraan Prov</span>
        </div>
      </div>
    </div>
  );
}
