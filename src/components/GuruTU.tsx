/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { Users, Search, BookOpen, Clipboard, UserCircle, Briefcase, Info } from "lucide-react";
import { StaffData } from "../types";

interface GuruTUProps {
  staffList: StaffData[];
}

export default function GuruTU({ staffList }: GuruTUProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<"ALL" | "GURU" | "TU">("ALL");

  // Dynamic calculations
  const totalGuru = staffList.filter((s) => s.role === "GURU").length;
  const totalTU = staffList.filter((s) => s.role === "TU").length;
  const totalStaff = staffList.length;

  const maleCount = staffList.filter((s) => s.gender === "Laki-laki").length;
  const femaleCount = staffList.filter((s) => s.gender === "Perempuan").length;

  // Filter staff list based on query
  const filteredStaff = staffList.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.nip.includes(searchTerm) ||
      s.subjectOrPosition.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRole = roleFilter === "ALL" ? true : s.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          SDM & Pendidik
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Direktori Guru & Tata Usaha
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Segenap dewan pendidik dan operator profesional yang berkomitmen tinggi menghantarkan siswa-siswi menggapai gerbang kesuksesan akademik.
        </p>
      </div>

      {/* Stats Summary & Cards */}
      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {/* Total stats card */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="block font-sans text-xs font-medium text-slate-400">Total Tenaga Kependidikan</span>
            <span className="block font-sans text-3xl font-black text-slate-950 mt-1">{totalStaff}</span>
            <span className="block font-sans text-[11px] text-slate-500 mt-1">
              SDM Aktif Terdaftar
            </span>
          </div>
          <span className="rounded-xl bg-slate-50 p-3.5 text-slate-700">
            <Users size={22} />
          </span>
        </div>

        {/* Guru stats card */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="block font-sans text-xs font-medium text-slate-400">Guru / Tenaga Pengajar</span>
            <span className="block font-sans text-3xl font-black text-emerald-600 mt-1">{totalGuru}</span>
            <span className="block font-sans text-[11px] text-slate-500 mt-1">
              Fokus Pengajaran ({Math.round((totalGuru / (totalStaff || 1)) * 100)}%)
            </span>
          </div>
          <span className="rounded-xl bg-emerald-50 p-3.5 text-emerald-600">
            <BookOpen size={22} />
          </span>
        </div>

        {/* TU stats card */}
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm flex items-center justify-between">
          <div>
            <span className="block font-sans text-xs font-medium text-slate-400">Staff Tata Usaha (TU)</span>
            <span className="block font-sans text-3xl font-black text-blue-600 mt-1">{totalTU}</span>
            <span className="block font-sans text-[11px] text-slate-500 mt-1">
              Administrasi Sekolah ({Math.round((totalTU / (totalStaff || 1)) * 100)}%)
            </span>
          </div>
          <span className="rounded-xl bg-blue-50 p-3.5 text-blue-600">
            <Clipboard size={22} />
          </span>
        </div>
      </div>

      {/* Filter Options & Search bar */}
      <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
        {/* Role Tabs */}
        <div className="flex space-x-1 border border-slate-200 bg-slate-50 p-1 rounded-xl w-fit shrink-0">
          <button
            onClick={() => setRoleFilter("ALL")}
            className={`rounded-lg px-3.5 py-1.5 font-sans text-xs font-semibold transition ${
              roleFilter === "ALL"
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Semua SDM
          </button>
          <button
            onClick={() => setRoleFilter("GURU")}
            className={`rounded-lg px-3.5 py-1.5 font-sans text-xs font-semibold transition ${
              roleFilter === "GURU"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Dewan Guru
          </button>
          <button
            onClick={() => setRoleFilter("TU")}
            className={`rounded-lg px-3.5 py-1.5 font-sans text-xs font-semibold transition ${
              roleFilter === "TU"
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Staff TU
          </button>
        </div>

        {/* Search input bar */}
        <div className="relative w-full sm:max-w-xs">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-450">
            <Search size={15} className="text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Cari guru, NIP, atau mata pelajaran..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2 font-sans text-xs outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-slate-400"
          />
        </div>
      </div>

      {/* Active Grid Listing */}
      {filteredStaff.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredStaff.map((staff, idx) => (
            <motion.div
              key={staff.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * (idx % 8), duration: 0.3 }}
              className="relative flex flex-col items-center text-center rounded-2xl border border-slate-50 bg-white p-5 shadow-sm hover:border-emerald-100 hover:shadow transition group"
            >
              {/* Profile Image with placeholder fallback */}
              <div className="relative h-24 w-24 overflow-hidden rounded-full border-2 border-slate-100 shadow-sm bg-slate-50">
                <img
                  src={
                    staff.photoUrl ||
                    (staff.gender === "Laki-laki"
                      ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
                      : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop")
                  }
                  alt={staff.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Tag for role */}
              <span
                className={`mt-4 rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
                  staff.role === "GURU"
                    ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                    : "bg-blue-50 text-blue-800 border border-blue-100"
                }`}
              >
                {staff.role === "GURU" ? "Tenaga Pendidik" : "Staff Tata Usaha"}
              </span>

              {/* Title & details */}
              <h3 className="mt-3 font-sans text-xs font-extrabold text-slate-950 group-hover:text-emerald-700 transition leading-tight">
                {staff.name}
              </h3>

              <div className="mt-2 flex items-center space-x-1 min-h-[22px]">
                {staff.role === "GURU" ? (
                  <BookOpen size={11} className="text-emerald-600 shrink-0" />
                ) : (
                  <Briefcase size={11} className="text-blue-600 shrink-0" />
                )}
                <span className="font-sans text-[10px] text-slate-500 font-semibold truncate max-w-[150px]">
                  {staff.subjectOrPosition}
                </span>
              </div>

              {/* NIP display */}
              <div className="mt-4 border-t border-slate-50 pt-3 w-full flex justify-between items-center text-[9px] font-mono text-slate-400">
                <span>NIP. {staff.nip || "-"}</span>
                <span className="text-emerald-500 font-bold font-sans">{staff.gender?.startsWith("L") ? "L" : "P"}</span>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center rounded-2xl border border-dashed border-slate-200 p-12 bg-white">
          <UserCircle size={40} className="mx-auto text-slate-300 animate-bounce" />
          <h4 className="mt-4 font-sans text-xs font-bold text-slate-800">
            Tidak Menemukan Data Staff
          </h4>
          <p className="mt-1 font-sans text-[11px] text-slate-500">
            Silakan coba ubah pencarian atau filter menu peran Anda.
          </p>
        </div>
      )}

      {/* Educational Motto Bar */}
      <div className="mt-16 bg-emerald-50 rounded-2xl p-5 border border-emerald-100 flex items-start space-x-4">
        <Info className="text-emerald-700 mt-0.5 shrink-0" size={18} />
        <div>
          <h4 className="font-sans text-xs font-bold text-emerald-950">Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani</h4>
          <p className="mt-1 font-sans text-[11px] text-emerald-800 leading-relaxed">
            Filosofi pendidikan nasional bimbingan Ki Hajar Dewantara dihayati sepenuh hati oleh segenap staf pengajar SMAN 1 Gantung untuk selalu meneladani di depan, merangkul serta memotivasi di tengah-tengah, dan memberi desakan dorongan positif dari belakang bagi kecerdasan tunas bangsa.
          </p>
        </div>
      </div>
    </div>
  );
}
