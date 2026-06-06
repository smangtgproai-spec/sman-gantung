/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { GraduationCap, ArrowUpRight, HelpCircle, ClipboardCheck, Info, Sparkles } from "lucide-react";
import { SPMBData } from "../types";

interface SPMBProps {
  data: SPMBData;
}

export default function SPMB({ data }: SPMBProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">
          Penerimaan Siswa Baru
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          PPDB SMAN 1 Gantung 2026/2027
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-xs text-slate-500">
          Informasi lengkap mengenai tahapan pendaftaran, prasyarat, pengumuman seleksi, serta tautan portal resmi pendaftaran daring Kepulauan Bangka Belitung.
        </p>
      </div>

      {/* Grid: Poster & Registration CTA + Pengumuman */}
      <div className="mt-11 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        {/* Poster & CTA Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
        >
          <div>
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-100 shadow-inner relative group border border-slate-100">
              <img
                src={data.posterUrl}
                alt="Poster PPDB Resmi"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-blue-600 text-white font-mono text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Poster Resmi
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-sans ml-1 text-sm font-bold text-slate-900 uppercase tracking-wide">
                Daftar Melalui Portal Seleksi PPDB
              </h3>
              <p className="mt-2 font-sans text-xs text-slate-500 leading-relaxed ml-1">
                Akses pendaftaran, pengunggahan berkas digital, pengisian biodata terpusat dijalankan serempak melalui platform Provinsi Kepulauan Bangka Belitung. Hubungi Helpdesk BP di sekolah jikalau menemui rintangan sistem.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <a
              id="spmb-req-url-btn"
              href={data.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center space-x-2 rounded-xl bg-blue-600 hover:bg-blue-700 p-3.5 text-center font-sans text-xs font-bold text-white shadow-lg shadow-blue-200 transition-all cursor-pointer"
            >
              <ClipboardCheck size={16} />
              <span>Buka Portal Pendaftaran (PPDB Babel)</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Pengumuman Term & Conditions */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 rounded-2xl bg-slate-900 p-6 sm:p-8 text-white shadow-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-3 text-blue-400">
              <Info size={20} />
              <h3 className="font-sans text-md font-bold uppercase tracking-wide">
                Ketentuan & Syarat Pendaftaran
              </h3>
            </div>
            <div className="h-[1px] w-12 bg-blue-650 mt-2 mb-6" />

            <div className="space-y-4">
              {data.announcements.map((rules, index) => (
                <div
                  key={index}
                  className="flex space-x-3.5 items-start bg-slate-800/55 p-3.5 rounded-xl border border-slate-800"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400 text-xs font-black font-mono">
                    ✓
                  </span>
                  <p className="font-sans text-xs leading-relaxed text-slate-200">
                    {rules}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800 pt-4 flex items-center space-x-2 text-[11px] text-slate-400 leading-none font-mono">
            <Sparkles size={13} className="text-blue-400 animate-pulse" />
            <span>Narahubung PPDB SMANSA: +62 811-7890-4560</span>
          </div>
        </motion.div>
      </div>

      {/* Tahapan Admission Stages Timeline */}
      <div className="mt-16">
        <div className="text-center">
          <h3 className="font-sans text-xs font-bold text-blue-600 uppercase tracking-widest">
            Alur Penerimaan
          </h3>
          <p className="mt-1 font-sans text-xl font-bold text-slate-900">
            Tahapan Pendaftaran & Kalender Seleksi
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {data.stages.map((stage, idx) => (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
              className="relative rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:border-blue-200 transition group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-dashed border-slate-50 pb-3 mb-4">
                  <span className="font-mono text-[9px] font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-slate-400 group-hover:text-blue-600 transition">
                    {stage.date}
                  </span>
                </div>
                <h4 className="font-sans text-xs font-bold text-slate-900 group-hover:text-blue-700 transition">
                  {stage.title}
                </h4>
                <p className="mt-2 font-sans text-[11px] leading-relaxed text-slate-500">
                  {stage.description}
                </p>
              </div>

              <div className="mt-6 font-mono text-[9px] text-slate-300 font-bold group-hover:text-blue-300 transition-colors uppercase">
                Tahap {idx + 1} Selesai
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
