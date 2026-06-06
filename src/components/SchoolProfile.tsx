/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { School, MapPin, Phone, Mail, Award, Landmark, Eye, HelpCircle } from "lucide-react";
import { ProfilSekolahData } from "../types";

interface SchoolProfileProps {
  data: ProfilSekolahData;
}

export default function SchoolProfile({ data }: SchoolProfileProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">
          Tentang Kami
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Profil Lengkap SMAN 1 Gantung
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-xs text-slate-500">
          Kenali lebih dekat falsafah dasar, kepemimpinan dari masa ke masa, serta lokasi fisik sekolah impian kami.
        </p>
      </div>

      {/* Grid: Selayang Pandang + Kepala Sekolah */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Selayang Pandang */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-12 xl:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm"
        >
          <div>
            <div className="flex items-center space-x-3 text-blue-600">
              <School size={20} />
              <h3 className="font-sans text-md font-bold text-slate-900 uppercase tracking-wide">
                Selayang Pandang
              </h3>
            </div>
            <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-4" />
            <p className="font-sans text-xs leading-relaxed text-slate-600 space-y-4">
              {data.overview}
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-l-2 border-blue-600 pl-3">
                <span className="block font-sans text-xs font-bold text-slate-900">Kurikulum Merdeka</span>
                <span className="block font-sans text-xs text-slate-500 mt-1">Mengakomodasi minat anak didik dengan program proyek Pelajar Pancasila.</span>
              </div>
              <div className="border-l-2 border-blue-600 pl-3">
                <span className="block font-sans text-xs font-bold text-slate-900">Fasilitas Memadai</span>
                <span className="block font-sans text-xs text-slate-500 mt-1">Gedung kelas representatif, laboratorium, lapangan futsal, sarana ibadah luas.</span>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-50 pt-6 flex items-center justify-between">
            <div className="flex items-center space-x-2 font-mono text-xs font-semibold text-slate-400">
              <Landmark size={14} className="text-blue-600" />
              <span>NPSN: 10403482</span>
            </div>
            <div className="flex items-center space-x-2 font-mono text-xs font-semibold text-slate-400">
              <Award size={14} className="text-blue-600" />
              <span>Akreditasi: A (Amat Baik)</span>
            </div>
          </div>
        </motion.div>

        {/* Kepala Sekolah Card */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-12 xl:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-850 to-blue-950 p-6 sm:p-8 text-white shadow-lg relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-blue-400 bg-blue-900/60 px-2.5 py-1 rounded-full border border-blue-700/50">
                  Kepala Sekolah SMANSA GANTUNG
                </span>
              </div>

              <div className="mt-6 flex items-center space-x-4">
                <img
                  src={data.kepalaSekolah.photoUrl}
                  alt={data.kepalaSekolah.name}
                  className="h-16 w-16 rounded-xl border-2 border-blue-500 object-cover shadow bg-slate-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans text-base font-bold text-white tracking-tight">
                    {data.kepalaSekolah.name}
                  </h4>
                  <p className="font-sans text-xs text-slate-300">
                    Sambutan Pembuka Kepala Sekolah
                  </p>
                </div>
              </div>

              <blockquote className="mt-6 font-sans text-xs italic leading-relaxed text-slate-200 border-l border-blue-500/60 pl-3">
                &ldquo;{data.kepalaSekolah.welcomeSpeech}&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-4 flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>NIP. {data.historyKepalaSekolah[0]?.id === "1" ? "196803241995031002" : "196802102008011001"}</span>
              <span className="text-blue-400">Ttd. Dinas Kebudayaan Babel</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Grid: History-Daftar Kepala Sekolah & Alamat Sekolah */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Mantan Kepala Sekolah */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm"
        >
          <h3 className="font-sans text-md font-bold text-slate-900 uppercase tracking-wide flex items-center space-x-2">
            <Award className="text-blue-600" size={18} />
            <span>Mantan Kepala Sekolah Dari Masa Ke Masa</span>
          </h3>
          <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-6" />

          <div className="space-y-4">
            {data.historyKepalaSekolah.map((item) => (
              <div
                key={item.id}
                className="flex items-center space-x-4 rounded-xl border border-slate-50 bg-slate-50/50 p-3 transition hover:border-blue-100"
              >
                <img
                  src={item.photoUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"}
                  alt={item.name}
                  className="h-12 w-12 rounded-lg object-cover bg-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-sans text-xs font-bold text-slate-900">
                    {item.name}
                  </h4>
                  <p className="font-mono text-[9px] text-blue-700 font-semibold mt-0.5">
                    Periode Jabatan: {item.period}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Alamat & Kontak + Map */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm"
        >
          <div>
            <h3 className="font-sans text-md font-bold text-slate-900 uppercase tracking-wide flex items-center space-x-2">
              <MapPin className="text-blue-600" size={18} />
              <span>Lokasi & Kontak Institusi</span>
            </h3>
            <div className="h-[1px] w-12 bg-blue-600 mt-2 mb-6" />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex space-x-3">
                <MapPin className="text-slate-400 mt-0.5 shrink-0" size={15} />
                <div className="font-sans text-xs text-slate-600">
                  <span className="block font-bold text-slate-900">Alamat Sekolah</span>
                  <span>{data.address.street}, Kec. {data.address.district}, {data.address.city}, {data.address.province}, {data.address.postalCode}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="text-slate-400" size={15} />
                  <div className="font-sans text-xs text-slate-600">
                    <span className="block font-bold text-slate-900">Telepon</span>
                    <span>{data.address.phone}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="text-slate-400" size={15} />
                  <div className="font-sans text-xs text-slate-600 truncate">
                    <span className="block font-bold text-slate-900">Email Utama</span>
                    <span className="block max-w-[180px] truncate">{data.address.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 aspect-video w-full overflow-hidden rounded-xl border border-slate-100 shadow-sm bg-slate-200">
            <iframe
              title="Maps SMAN 1 Gantung"
              src={data.address.gmapsEmbedUrl}
              className="h-full w-full border-0"
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
