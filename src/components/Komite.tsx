/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Users, ClipboardList, HelpCircle, Shield, Sparkles } from "lucide-react";
import { KomiteSchoolData } from "../types";

interface KomiteProps {
  data: KomiteSchoolData;
}

export default function Komite({ data }: KomiteProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          Sinergi Pendidikan
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Komite Sekolah SMAN 1 Gantung
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Wadah persatuan orang tua siswa, tokoh masyarakat, dan pakar kependidikan yang bersinergi aktif mengawal transparansi serta pengembangan mutu sarana belajar.
        </p>
      </div>

      {/* Grid: Susunan Komite & Program Kerja */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        {/* Susunan Komite Card */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-3 text-emerald-600">
              <Users size={20} />
              <h3 className="font-sans text-md font-bold text-slate-900 uppercase tracking-wide">
                Susunan Pengurus Komite
              </h3>
            </div>
            <div className="h-[1px] w-12 bg-emerald-500 mt-2 mb-6" />

            <div className="space-y-3.5">
              {data.members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3.5 border border-slate-50 rounded-xl bg-slate-50/50 hover:border-emerald-100 transition"
                >
                  <div>
                    <span className="block font-sans text-xs font-bold text-slate-900">
                      {member.name}
                    </span>
                    <span className="block font-sans text-[10px] text-slate-500 font-semibold mt-0.5">
                      {member.position}
                    </span>
                  </div>
                  <span className="rounded-lg bg-emerald-50 px-2.5 py-1 font-mono text-[9px] font-extrabold uppercase text-emerald-800 tracking-wider">
                    Anggota Pengurus
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-50 pt-4 flex items-center space-x-2 text-[10px] text-slate-400 font-mono">
            <Shield size={12} className="text-emerald-600" />
            <span>Transparansi Akuntabilitas Berkas Mandiri</span>
          </div>
        </motion.div>

        {/* Program Kerja Komite */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-6 sm:p-8 text-white shadow-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-3 text-emerald-400">
              <ClipboardList size={20} />
              <h3 className="font-sans text-md font-bold uppercase tracking-wide">
                Program Strategis Komite
              </h3>
            </div>
            <div className="h-[1px] w-12 bg-emerald-500 mt-2 mb-6" />

            <div className="space-y-3.5">
              {data.workPrograms.map((prog, index) => (
                <div
                  key={index}
                  className="flex space-x-3.5 items-start bg-slate-800/50 p-3.5 rounded-xl border border-slate-800"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-emerald-700/30 text-emerald-400 text-[10px] font-black font-mono">
                    {index + 1}
                  </span>
                  <p className="font-sans text-xs leading-relaxed text-slate-200">
                    {prog}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800/80 pt-4 flex items-center space-x-1.5 text-[10px] text-slate-400 font-mono">
            <Sparkles size={12} className="text-emerald-400" />
            <span>Hubungi Komite Utama: komite@sman1gantung.sch.id</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
