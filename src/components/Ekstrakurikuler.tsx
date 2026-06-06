/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Award, UserCheck, Heart, Clipboard, HelpCircle } from "lucide-react";
import { EkstrakurikulerData } from "../types";

interface EkstrakurikulerProps {
  data: EkstrakurikulerData[];
}

export default function Ekstrakurikuler({ data }: EkstrakurikulerProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          Kreativitas & Olahraga
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Pengembangan Diri Ekstrakurikuler
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Ajang asah minat, bakat, kepemimpinan, jasmani, serta kecerdasan sosial siswa SMAN 1 Gantung di luar struktur pembelajaran jam sekolah konvensional.
        </p>
      </div>

      {/* Grid displays for Extracurricular Items */}
      {data.length > 0 ? (
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {data.map((ekskul, index) => (
            <motion.div
              key={ekskul.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * index, duration: 0.4 }}
              className="group flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-emerald-250 hover:shadow-md transition duration-300"
            >
              <div>
                {/* Banner Image */}
                <div className="aspect-[21/9] w-full overflow-hidden rounded-xl bg-slate-50 border border-slate-100 relative shadow-inner">
                  <img
                    src={ekskul.imageUrl || "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop"}
                    alt={ekskul.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-102"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border border-slate-700">
                    Aktif
                  </div>
                </div>

                {/* Info Text */}
                <h3 className="mt-5 font-sans text-base font-black text-slate-950 tracking-tight group-hover:text-emerald-700 transition">
                  {ekskul.name}
                </h3>
                <p className="mt-2.5 font-sans text-xs leading-relaxed text-slate-500">
                  {ekskul.description}
                </p>

                {/* Coach details block */}
                <div className="mt-5 flex items-center space-x-3.5 rounded-xl bg-slate-50 p-3.5 border border-slate-100">
                  <img
                    src={ekskul.coachPhotoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop"}
                    alt={ekskul.coach}
                    className="h-10 w-10 rounded-full object-cover bg-slate-250 shadow-sm border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="block font-mono text-[8px] font-extrabold uppercase tracking-widest text-emerald-700">
                      Pelatih Ekstrakurikuler
                    </span>
                    <span className="block font-sans text-xs font-bold text-slate-900">
                      {ekskul.coach}
                    </span>
                  </div>
                </div>
              </div>

              {/* Registration CTA button containing custom URL */}
              <div className="mt-6">
                <a
                  href={ekskul.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center space-x-2 rounded-xl bg-slate-900 hover:bg-emerald-600 p-3 text-center font-sans text-xs font-bold text-white shadow-sm hover:shadow transition-all duration-300"
                >
                  <Clipboard size={14} />
                  <span>Daftar Ekstrakurikuler &rarr;</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center rounded-2xl border border-dashed border-slate-200 p-12 bg-white">
          <Heart size={40} className="mx-auto text-slate-300" />
          <h4 className="mt-4 font-sans text-xs font-bold text-slate-800">
            Daftar Ekstrakurikuler Masih Kosong
          </h4>
          <p className="mt-1 font-sans text-[11px] text-slate-500">
            Daftar kegiatan belum diinput oleh admin/operator sekolah.
          </p>
        </div>
      )}

      {/* Benefits Summary Section */}
      <div className="mt-16 bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-2xl p-6 sm:p-10 text-white shadow-lg overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
          <Award size={300} />
        </div>
        <div className="max-w-2xl relative z-10">
          <h3 className="font-sans text-md font-extrabold uppercase tracking-wide text-emerald-400">
            Mengapa Wajib Ber-Ekstrakurikuler?
          </h3>
          <p className="mt-4 font-sans text-xs leading-relaxed text-slate-350">
            Melalui partisipasi aktif dalam kelab sekolah, siswa dapat belajar menggerakkan orkestrasi organisasi, melobi rintangan, melatih mental kejuaraan, mengasah kepedulian sosial, serta memiliki nilai tambah istimewa dalam rekam berkas beasiswa perguruan tinggi ternama.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-[11px] font-bold text-slate-250">
            <div className="flex items-center space-x-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
              <span className="text-emerald-400">🎓</span>
              <span>Sertifikat Resmi</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
              <span className="text-emerald-400">🏆</span>
              <span>Kejuaraan Berjenjang</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-800/60 p-2.5 rounded-lg border border-slate-700/50">
              <span className="text-emerald-400">👫</span>
              <span>Relasi Pertemanan</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
