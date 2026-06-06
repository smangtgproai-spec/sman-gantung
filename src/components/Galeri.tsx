/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Image, Video, Eye, Film, X, CalendarDays, Compass } from "lucide-react";
import { GalleryMedia } from "../types";

interface GaleriProps {
  mediaList: GalleryMedia[];
}

export default function Galeri({ mediaList }: GaleriProps) {
  const [activeFilter, setActiveFilter] = useState<"ALL" | "IMAGE" | "VIDEO">("ALL");
  const [selectedItem, setSelectedItem] = useState<GalleryMedia | null>(null);

  // Filtering list elements
  const filteredMedia = mediaList.filter((item) => {
    if (activeFilter === "ALL") return true;
    return item.type === activeFilter;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center">
        <span className="font-sans text-xs font-bold uppercase tracking-widest text-emerald-600">
          Galeri Visual
        </span>
        <h2 className="mt-1 font-sans text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
          Dokumentasi Kegiatan SMANSA Gantung
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-sans text-sm text-slate-500">
          Telusuri rekam jejak keceriaan momentum upacara, kerja bakti, pentas budaya, kejuaraan olahraga, serta prasarana sekolah melalui dokumentasi interaktif.
        </p>
      </div>

      {/* Media Type Tabs Filter */}
      <div className="mt-10 flex items-center justify-center space-x-1 border border-slate-100 bg-slate-5 w-fit mx-auto p-1 rounded-xl">
        <button
          onClick={() => setActiveFilter("ALL")}
          className={`rounded-lg px-4 py-1.5 font-sans text-xs font-bold transition flex items-center space-x-1.5 ${
            activeFilter === "ALL"
              ? "bg-slate-900 text-white shadow"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <Compass size={14} />
          <span>Semua Dokumentasi</span>
        </button>
        <button
          onClick={() => setActiveFilter("IMAGE")}
          className={`rounded-lg px-4 py-1.5 font-sans text-xs font-bold transition flex items-center space-x-1.5 ${
            activeFilter === "IMAGE"
              ? "bg-emerald-600 text-white shadow"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <Image size={14} />
          <span>Foto Kegiatan</span>
        </button>
        <button
          onClick={() => setActiveFilter("VIDEO")}
          className={`rounded-lg px-4 py-1.5 font-sans text-xs font-bold transition flex items-center space-x-1.5 ${
            activeFilter === "VIDEO"
              ? "bg-blue-600 text-white shadow"
              : "text-slate-500 hover:text-slate-900"
          }`}
        >
          <Video size={14} />
          <span>Video & Liputan</span>
        </button>
      </div>

      {/* Dynamic media gallery display */}
      {filteredMedia.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMedia.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * (idx % 8), duration: 0.35 }}
              onClick={() => setSelectedItem(item)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl bg-slate-100 border border-slate-50 shadow-sm flex flex-col hover:shadow-md transition duration-300"
            >
              {/* Media layout area */}
              <div className="aspect-square w-full overflow-hidden relative">
                <img
                  src={item.url}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-104"
                  referrerPolicy="no-referrer"
                />

                {/* Floating category overlay icon */}
                <div className="absolute top-2.5 right-2.5 rounded-lg bg-slate-900/80 backdrop-blur-sm p-1.5 border border-slate-700 text-white flex items-center justify-center">
                  {item.type === "IMAGE" ? <Image size={13} /> : <Film size={13} />}
                </div>

                {/* Hover overlay detail screen */}
                <div className="absolute inset-0 bg-emerald-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <div className="flex items-center space-x-1 font-sans text-xs font-bold uppercase tracking-wider bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                    <Eye size={13} />
                    <span>Lihat & Pin</span>
                  </div>
                </div>
              </div>

              {/* Title & metadata beneath */}
              <div className="p-3 bg-white flex-1 flex flex-col justify-between">
                <h4 className="font-sans text-xs font-bold text-slate-950 truncate leading-snug">
                  {item.title}
                </h4>
                {item.description && (
                  <p className="mt-1.5 font-sans text-[10px] text-slate-500 line-clamp-2 leading-normal">
                    {item.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center rounded-2xl border border-dashed border-slate-200 p-12 bg-white">
          <Image size={40} className="mx-auto text-slate-300 pointer-events-none" />
          <h4 className="mt-4 font-sans text-xs font-bold text-slate-800">
            Klip Media Kosong
          </h4>
          <p className="mt-1 font-sans text-[11px] text-slate-500">
            Belum ada dokumentasi media terdaftar untuk filter ini.
          </p>
        </div>
      )}

      {/* Lightbox Modal popup */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            {/* Modal Body card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl w-full bg-slate-950 rounded-2xl border border-slate-800 p-3 shadow-2xl"
            >
              {/* Escape cross button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute -top-12 right-0 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 p-2 text-white hover:rotate-90 transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-900 border border-slate-900">
                {selectedItem.type === "IMAGE" ? (
                  <img
                    src={selectedItem.url}
                    alt={selectedItem.title}
                    className="h-full w-full object-contain mx-auto"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-white bg-slate-950 font-sans text-xs p-6 text-center border border-slate-900 relative">
                    <video
                      src={selectedItem.url}
                      controls
                      className="h-full w-full object-contain rounded"
                    >
                      Your browser does not support video playbacks.
                    </video>
                  </div>
                )}
              </div>

              <div className="p-4 text-white">
                <span className="font-mono text-[8px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-900">
                  {selectedItem.type} DOCUMENTATION
                </span>
                <h4 className="mt-2.5 font-sans text-sm font-black text-white leading-none">
                  {selectedItem.title}
                </h4>
                {selectedItem.description && (
                  <p className="mt-2 font-sans text-[11px] text-slate-400 leading-relaxed">
                    {selectedItem.description}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
