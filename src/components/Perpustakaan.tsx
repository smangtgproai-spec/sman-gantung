/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, Search, Clock, Mail, BookMarked, CheckCircle, AlertTriangle } from "lucide-react";
import { LibraryData } from "../types";

interface PerpustakaanProps {
  data: LibraryData;
}

export default function Perpustakaan({ data }: PerpustakaanProps) {
  const [searchBookQuery, setSearchBookQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  // Get unique categories from stock
  const allCategories = ["ALL", ...Array.from(new Set(data.featuredBooks.map((b) => b.category)))];

  // Filtering books
  const filteredBooks = data.featuredBooks.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchBookQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchBookQuery.toLowerCase());

    const matchesCategory = selectedCategory === "ALL" || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Page header banner with rich pattern */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 h-40 w-40 bg-emerald-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-0 left-0 h-24 w-24 bg-teal-500/5 blur-2xl rounded-full" />

        <div className="max-w-2xl relative z-10">
          <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-800">
            Fasilitas Terakreditasi
          </span>
          <h2 className="mt-4 font-sans text-3xl font-black tracking-tight sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-emerald-200">
            {data.name}
          </h2>
          <p className="mt-4 font-sans text-xs leading-relaxed text-slate-350">
            {data.description}
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono font-semibold text-slate-350">
            <div className="flex items-center space-x-2 bg-slate-800/60 p-3 rounded-xl border border-slate-75">
              <Clock size={15} className="text-emerald-400" />
              <span>Jam Operasional: {data.operationalHours}</span>
            </div>
            <div className="flex items-center space-x-2 bg-slate-800/60 p-3 rounded-xl border border-slate-75">
              <Mail size={15} className="text-emerald-400" />
              <span>Kontak Perpus: {data.contact}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog browser section */}
      <div className="mt-16">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h3 className="font-sans text-sm font-black text-slate-900 uppercase tracking-wider flex items-center space-x-2">
              <BookMarked size={18} className="text-emerald-600" />
              <span>Katalog Unggulan (Buku Rekomendasi)</span>
            </h3>
            <p className="font-sans text-[11px] text-slate-500 mt-1">Gunakan kata kunci atau kelompok bacaan di bawah ini.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Category selection selector */}
            <div className="flex items-center space-x-1 border border-slate-200 rounded-lg bg-slate-50 p-1">
              {allCategories.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`rounded-md px-2 py-1 font-sans text-[9px] font-bold transition ${
                    selectedCategory === c
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {c === "ALL" ? "Semua Bidang" : c}
                </button>
              ))}
            </div>

            {/* Book search box details */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-450">
                <Search size={13} className="text-slate-400" />
              </span>
              <input
                type="text"
                placeholder="Cari judul buku / penulis..."
                value={searchBookQuery}
                onChange={(e) => setSearchBookQuery(e.target.value)}
                className="rounded-lg border border-slate-200 bg-white pl-8 pr-3 py-1.5 font-sans text-[11px] outline-none focus:ring-1 focus:ring-emerald-500 placeholder:text-slate-450"
              />
            </div>
          </div>
        </div>

        {/* Dynamic Catalog Book Grid Listing */}
        {filteredBooks.length > 0 ? (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book) => (
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col justify-between bg-white border border-slate-50 rounded-2xl p-4 hover:border-emerald-150 hover:shadow-sm transition"
              >
                <div>
                  {/* Book cover graphic simulation */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-55 shadow group-hover:rotate-1 border border-slate-100">
                    <img
                      src={book.coverUrl || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=300&auto=format&fit=crop"}
                      alt={book.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />

                    {/* Stock availability banner badge */}
                    <div className="absolute top-2.5 right-2.5">
                      {book.available ? (
                        <span className="flex items-center space-x-1 rounded-full bg-emerald-100/90 backdrop-blur-sm px-2 py-0.5 font-mono text-[8px] font-black uppercase text-emerald-800">
                          <CheckCircle size={8} />
                          <span>Tersedia</span>
                        </span>
                      ) : (
                        <span className="flex items-center space-x-1 rounded-full bg-rose-100/90 backdrop-blur-sm px-2 py-0.5 font-mono text-[8px] font-black uppercase text-rose-800">
                          <AlertTriangle size={8} />
                          <span>Dipinjam</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="mt-3 block font-mono text-[8px] font-extrabold uppercase tracking-wider text-slate-400">
                    {book.category}
                  </span>
                  <h4 className="mt-1 font-sans text-xs font-extrabold text-slate-950 group-hover:text-emerald-700 transition leading-snug">
                    {book.title}
                  </h4>
                  <p className="mt-1 font-sans text-[10px] text-slate-500 font-medium">
                    Penulis: {book.author}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-dashed border-slate-50 text-center font-mono text-[9px] text-slate-400">
                  <span>ID: {book.id}</span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="mt-12 text-center rounded-2xl border border-dashed border-slate-200 p-12 bg-white">
            <BookOpen size={40} className="mx-auto text-slate-300 animate-pulse" />
            <h4 className="mt-4 font-sans text-xs font-bold text-slate-800">
              Buku Tidak Ditemukan
            </h4>
            <p className="mt-1 font-sans text-[11px] text-slate-500">
              Silakan periksa kata kunci atau filter kelompok bidang perpustakaan Anda.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
