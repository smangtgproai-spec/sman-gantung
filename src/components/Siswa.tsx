/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Search, UserCheck, BarChart4, Filter, Eye, Hash } from "lucide-react";
import { StudentData, StudentCounts } from "../types";

interface SiswaProps {
  counts: StudentCounts;
  studentList: StudentData[];
}

export default function Siswa({ counts, studentList }: SiswaProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState<"ALL" | "X" | "XI" | "XII">("ALL");
  const [majorFilter, setMajorFilter] = useState<"ALL" | "IPA" | "IPS" | "Bahasa">("ALL");

  // Dynamic distribution calculations from current state
  const totalSiswaReal = studentList.length;

  const filteredStudents = studentList.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nisn.includes(searchTerm);

    const matchesGrade = gradeFilter === "ALL" ? true : s.grade === gradeFilter;
    const matchesMajor = majorFilter === "ALL" ? true : s.major === majorFilter;

    return matchesSearch && matchesGrade && matchesMajor;
  });

  // Calculate dynamic statistics based on current student list
  const maleCount = studentList.filter((s) => s.gender === "Laki-laki").length;
  const femaleCount = studentList.filter((s) => s.gender === "Perempuan").length;

  const gradeXCount = studentList.filter((s) => s.grade === "X").length;
  const gradeXICount = studentList.filter((s) => s.grade === "XI").length;
  const gradeXIICount = studentList.filter((s) => s.grade === "XII").length;

  // Percentage calculations
  const maxGradeCount = Math.max(counts.kelasX, counts.kelasXI, counts.kelasXII, 1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          Peserta Didik
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Data Statistik & Keanggotaan Siswa
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Informasi transparan mengenai proporsi jumlah peserta didik aktif per tingkatan kelas, rumpun peminatan, serta rincian data siswa formal.
        </p>
      </div>

      {/* Grid: Demographics Charts & Counts */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        {/* Grade distribution charts */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center space-x-2.5 text-slate-800">
            <BarChart4 size={18} className="text-emerald-600" />
            <span className="font-sans text-xs font-black uppercase tracking-wider">Distribusi Berdasarkan Tingkatan Kelas (Pagu Terdaftar)</span>
          </div>
          <div className="h-[1px] w-12 bg-emerald-500 mt-2 mb-6" />

          <div className="space-y-6">
            {/* Kelas X */}
            <div>
              <div className="flex items-center justify-between font-sans text-xs font-bold text-slate-950">
                <span>Tingkat X (Sepuluh)</span>
                <span className="font-mono text-emerald-700 font-black">{counts.kelasX} Siswa</span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-slate-50 overflow-hidden">
                <div
                  style={{ width: `${(counts.kelasX / maxGradeCount) * 100}%` }}
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                />
              </div>
            </div>

            {/* Kelas XI */}
            <div>
              <div className="flex items-center justify-between font-sans text-xs font-bold text-slate-950">
                <span>Tingkat XI (Sebelas)</span>
                <span className="font-mono text-emerald-700 font-black">{counts.kelasXI} Siswa</span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-slate-50 overflow-hidden">
                <div
                  style={{ width: `${(counts.kelasXI / maxGradeCount) * 100}%` }}
                  className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                />
              </div>
            </div>

            {/* Kelas XII */}
            <div>
              <div className="flex items-center justify-between font-sans text-xs font-bold text-slate-950">
                <span>Tingkat XII (Dua Belas)</span>
                <span className="font-mono text-emerald-700 font-black">{counts.kelasXII} Siswa</span>
              </div>
              <div className="mt-2 h-2.5 w-full rounded-full bg-slate-50 overflow-hidden">
                <div
                  style={{ width: `${(counts.kelasXII / maxGradeCount) * 100}%` }}
                  className="h-full rounded-full bg-teal-600 transition-all duration-500"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-55 pt-5 flex items-center justify-between font-sans text-[11px] text-slate-500">
            <span>Aggregated Data SMANSA Gantung</span>
            <span className="font-bold text-slate-900 font-mono">Daya Tampung Total: {counts.kelasX + counts.kelasXI + counts.kelasXII} siswa</span>
          </div>
        </motion.div>

        {/* Gender proportions */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 p-6 sm:p-8 text-white shadow-lg flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center space-x-2.5 text-emerald-400">
              <UserCheck size={18} />
              <span className="font-sans text-xs font-bold uppercase tracking-wider">Demografi Gender (Sampel database)</span>
            </div>
            <div className="h-[1px] w-12 bg-emerald-500 mt-2 mb-6" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="block font-sans text-xs text-slate-400 font-semibold">Siswa Laki-laki</span>
                <span className="mt-1 block font-mono text-3xl font-black text-white">{maleCount}</span>
              </div>
              <div className="text-right">
                <span className="block font-sans text-xs text-slate-400 font-semibold">Siswa Perempuan</span>
                <span className="mt-1 block font-mono text-3xl font-black text-emerald-400">{femaleCount}</span>
              </div>
            </div>

            <div className="mt-6">
              <span className="block font-sans text-xs font-bold text-slate-300">Rincian Siswa Terdaftar Per Kelas (Sampel)</span>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[10px] font-mono font-black">
                <div className="rounded-lg bg-slate-800 p-2 border border-slate-700">
                  <span className="block text-slate-400">Kelas X</span>
                  <span className="mt-0.5 block text-white text-xs">{gradeXCount}</span>
                </div>
                <div className="rounded-lg bg-slate-800 p-2 border border-slate-700">
                  <span className="block text-slate-400">Kelas XI</span>
                  <span className="mt-0.5 block text-white text-xs">{gradeXICount}</span>
                </div>
                <div className="rounded-lg bg-slate-800 p-2 border border-slate-700">
                  <span className="block text-slate-400">Kelas XII</span>
                  <span className="mt-0.5 block text-emerald-400 text-xs">{gradeXIICount}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-85 pt-4 flex justify-between items-center text-[11px] text-slate-400 font-mono">
            <span>Total Siswa Pengambilan Sampel</span>
            <span className="text-emerald-400 font-black">{totalSiswaReal} Orang</span>
          </div>
        </motion.div>
      </div>

      {/* Students List Directory Table with search, filters */}
      <div className="mt-16 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-50 pb-5">
          <div>
            <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <Hash size={18} className="text-emerald-600" />
              <span>Daftar Siswa Aktif Terverifikasi</span>
            </h3>
            <p className="font-sans text-[11px] text-slate-500 mt-0.5 animate-pulse">Menghasilkan {filteredStudents.length} siswa ditemukan</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Grade Select Filter */}
            <div className="flex items-center space-x-1.5 border border-slate-200 rounded-lg bg-slate-50 p-1">
              <button
                onClick={() => setGradeFilter("ALL")}
                className={`rounded-md px-2 py-1 font-sans text-[10px] font-bold transition ${
                  gradeFilter === "ALL" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
              >
                Semua Kls
              </button>
              {["X", "XI", "XII"].map((grade) => (
                <button
                  key={grade}
                  onClick={() => setGradeFilter(grade as any)}
                  className={`rounded-md px-2.5 py-1 font-sans text-[10px] font-bold transition ${
                    gradeFilter === grade ? "bg-emerald-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>

            {/* Major Select Filter */}
            <div className="flex items-center space-x-1 border border-slate-200 rounded-lg bg-slate-50 p-1">
              {["ALL", "IPA", "IPS", "Bahasa"].map((major) => (
                <button
                  key={major}
                  onClick={() => setMajorFilter(major as any)}
                  className={`rounded-md px-2 py-1 font-sans text-[10px] font-bold transition ${
                    majorFilter === major
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {major === "ALL" ? "Semua Jur" : major}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-450">
                <Search size={13} className="text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Cari siswa atau NISN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white pl-8 pr-3 py-1.5 font-sans text-[11px] outline-none focus:ring-1 focus:ring-emerald-500 placeholder:text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Responsive Table rendering */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 font-sans text-[10px] font-extrabold text-slate-400 uppercase tracking-widest bg-slate-50/50">
                <th className="py-3 px-4">Nama Siswa</th>
                <th className="py-3 px-4">Nomor Induk (NISN)</th>
                <th className="py-3 px-4">Tingkatan Kelas</th>
                <th className="py-3 px-4">Kelompok Peminatan</th>
                <th className="py-3 px-4">Jenis Kelamin</th>
                <th className="py-3 px-4 text-center">Status Keaktifan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 font-sans text-xs">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((siswa, idx) => (
                  <tr key={siswa.id} className="hover:bg-slate-50/50 transition">
                    <td className="py-3.5 px-4 font-bold text-slate-900">{siswa.name}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-500 font-semibold">{siswa.nisn}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block rounded-md bg-emerald-50 text-emerald-800 font-mono text-[10px] font-extrabold px-2 py-0.5">
                        Kelas {siswa.grade}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block rounded-md bg-blue-50 text-blue-800 font-bold px-2 py-0.5 text-[10px]">
                        {siswa.major}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-600">{siswa.gender}</td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center space-x-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-bold text-[9px] uppercase tracking-wider text-emerald-800">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        <span>Aktif</span>
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400 font-bold">
                    Tidak menemukan nama siswa aktif yang sesuai kriteria pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
