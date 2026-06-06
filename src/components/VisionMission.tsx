/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Landmark, Compass, Target, ClipboardList, CalendarDays, CheckCircle2 } from "lucide-react";
import { VisiMisiData } from "../types";

interface VisionMissionProps {
  data: VisiMisiData;
}

export default function VisionMission({ data }: VisionMissionProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">
          Landasan Institusi
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Visi, Misi, & Program Strategis
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-xs text-slate-500">
          Arah dan komitmen bersama yang memandu setiap derap langkah civitas akademika SMAN 1 Gantung untuk berprestasi.
        </p>
      </div>

      {/* Grid: Visi & Misi */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Visi Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5 h-full rounded-2xl bg-gradient-to-br from-blue-700 via-indigo-650 to-slate-900 p-6 sm:p-8 text-white shadow-xl relative"
        >
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className="inline-flex rounded-xl bg-white/10 p-2.5 text-white">
                <Compass size={24} />
              </div>
              <h3 className="mt-6 font-sans text-lg font-black tracking-wide uppercase">
                Visi Sekolah
              </h3>
              <div className="h-0.5 w-10 bg-white/45 mt-2 mb-4" />
              <p className="font-sans text-sm leading-relaxed font-semibold md:text-base">
                &ldquo;{data.visi}&rdquo;
              </p>
            </div>
            
            <div className="mt-8 border-t border-white/10 pt-4 font-mono text-[9px] text-blue-200 tracking-wider">
              <span>SMANSA GANTUNG • EXCELLENCE & INTEGRITY</span>
            </div>
          </div>
        </motion.div>

        {/* Misi Card */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 h-full rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-3 text-blue-600">
              <Target size={22} />
              <h3 className="font-sans text-md font-extrabold text-slate-900 uppercase tracking-wide">
                Misi Sekolah
              </h3>
            </div>
            <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-6" />

            <ol className="divide-y divide-slate-50 font-sans text-xs">
              {data.misi.map((m, index) => (
                <li key={index} className="flex space-x-3.5 py-3 first:pt-0 last:pb-0 text-slate-700 leading-relaxed leading-6 hover:translate-x-0.5 transition-transform">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-black font-mono text-blue-700">
                    {index + 1}
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>

      {/* Tujuan, Program Kerja, & Agenda Tahunan */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Tujuan Sekolah */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
            <CheckCircle2 size={18} className="text-blue-600" />
            <span>Tujuan Sekolah</span>
          </h3>
          <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-6" />

          <ul className="space-y-4">
            {data.tujuan.map((t, idx) => (
              <li key={idx} className="flex items-stretch space-x-3 font-sans text-xs text-slate-600 leading-relaxed">
                <span className="flex h-2 w-2 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Program Kerja */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
            <ClipboardList size={18} className="text-blue-600" />
            <span>Program Kerja</span>
          </h3>
          <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-6" />

          <div className="space-y-4">
            {data.programKerja.map((pk) => (
              <div key={pk.id} className="group border-b border-dashed border-slate-100 pb-4 last:border-0 last:pb-0">
                <h4 className="font-sans text-xs font-bold text-slate-950 group-hover:text-blue-700 transition-colors">
                  {pk.title}
                </h4>
                <p className="mt-1 font-sans text-[11px] leading-relaxed text-slate-500">
                  {pk.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Agenda Tahunan */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
            <CalendarDays size={18} className="text-blue-600" />
            <span>Agenda Tahunan</span>
          </h3>
          <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-6" />

          <div className="relative pl-5 border-l border-blue-100 space-y-5">
            {data.agendaTahunan.map((agenda) => (
              <div key={agenda.id} className="relative">
                {/* Timeline dot */}
                <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full bg-blue-500 ring-4 ring-white" />
                <span className="inline-block font-mono text-[9px] font-black text-blue-800 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
                  {agenda.date}
                </span>
                <h4 className="mt-1 font-sans text-xs font-bold text-slate-950">
                  {agenda.title}
                </h4>
                <p className="mt-1 font-sans text-[11px] leading-relaxed text-slate-500">
                  {agenda.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
