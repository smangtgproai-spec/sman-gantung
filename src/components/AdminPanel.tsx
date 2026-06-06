/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Settings,
  Save,
  Plus,
  Trash2,
  Edit,
  Check,
  FileSpreadsheet,
  Users,
  Image,
  ExternalLink,
  BookOpen,
  X,
  RefreshCw,
  LogOut,
  Landmark,
  GraduationCap,
  Sparkles
} from "lucide-react";
import { SMAN1GantungData, StaffData, StudentData } from "../types";
import { initialData } from "../initialData";
import DriveIntegration from "./DriveIntegration";

interface AdminPanelProps {
  data: SMAN1GantungData;
  onSave: (newData: SMAN1GantungData) => void;
  onLogout: () => void;
}

type AdminTab =
  | "hero-profile"
  | "visimisi"
  | "spmb"
  | "guru-tu"
  | "siswa"
  | "ekskul"
  | "prestasi-berita"
  | "perpus"
  | "galeri"
  | "komite"
  | "drive";

export default function AdminPanel({ data, onSave, onLogout }: AdminPanelProps) {
  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>("hero-profile");
  const [localData, setLocalData] = useState<SMAN1GantungData>({ ...data });

  // Bulk import temporary inputs
  const [staffImportText, setStaffImportText] = useState("");
  const [studentImportText, setStudentImportText] = useState("");

  // Notification feedback
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleApplyChanges = () => {
    onSave(localData);
    triggerToast("Perubahan berhasil disimpan & disinkronkan online!");
  };

  const handleResetToDefaults = () => {
    if (confirm("Apakah Anda yakin ingin menyetel ulang semua data kembali ke default bawaan sekolah?")) {
      setLocalData({ ...initialData });
      onSave({ ...initialData });
      triggerToast("Data disetel ulang ke konfigurasi awal!");
    }
  };

  // Helper adding functions
  const handleAddStaff = () => {
    const newStaff: StaffData = {
      id: "s_" + Date.now(),
      name: "Staf Baru S.Pd.",
      role: "GURU",
      nip: "199xxxxxxxxxxxxxxx",
      subjectOrPosition: "Mata Pelajaran",
      gender: "Laki-laki",
    };
    setLocalData({
      ...localData,
      staff: [...localData.staff, newStaff],
    });
    triggerToast("Staf baru ditambahkan! Silakan edit rinciannya.");
  };

  const handleDeleteStaff = (id: string) => {
    setLocalData({
      ...localData,
      staff: localData.staff.filter((s) => s.id !== id),
    });
    triggerToast("Staf berhasil dihapus!");
  };

  // Import Staff Bulk Parser
  const handleImportStaff = () => {
    if (!staffImportText.trim()) {
      alert("Silakan masukkan teks impor terlebih dahulu!");
      return;
    }
    // Expected Format format: Nama, NIP, GURU/TU, Mapel/Posisi, Laki-laki/Perempuan
    const lines = staffImportText.split("\n");
    const parsedStaff: StaffData[] = [];
    let successCount = 0;

    lines.forEach((line) => {
      const parts = line.split(",").map((p) => p.trim());
      if (parts.length >= 4) {
        const [name, nip, role, subject, gender] = parts;
        if (name && (role === "GURU" || role === "TU")) {
          parsedStaff.push({
            id: "s_imp_" + Math.random().toString(36).substr(2, 9),
            name,
            nip: nip || "-",
            role,
            subjectOrPosition: subject || "-",
            gender: (gender as any) || "Laki-laki",
          });
          successCount++;
        }
      }
    });

    if (successCount > 0) {
      setLocalData({
        ...localData,
        staff: [...localData.staff, ...parsedStaff],
      });
      setStaffImportText("");
      triggerToast(`Sukses mengimpor ${successCount} dewan guru/staf secara massal!`);
    } else {
      alert("Gagal mengurai teks impor. Pastikan format baris: \nNama, NIP, GURU/TU, Mapel/Posisi, JenisKelamin (ex: Laki-laki/Perempuan)");
    }
  };

  // Import Student Bulk Parser
  const handleImportStudents = () => {
    if (!studentImportText.trim()) {
      alert("Silakan isi teks import terlebih dahulu!");
      return;
    }
    // Expected Format CSV: Nama, NISN, X/XI/XII, IPA/IPS/Bahasa, Laki-laki/Perempuan
    const lines = studentImportText.split("\n");
    const parsedStudents: StudentData[] = [];
    let successCount = 0;

    lines.forEach((line) => {
      const parts = line.split(",").map((p) => p.trim());
      if (parts.length >= 4) {
        const [name, nisn, grade, major, gender] = parts;
        if (name && (grade === "X" || grade === "XI" || grade === "XII")) {
          parsedStudents.push({
            id: "st_imp_" + Math.random().toString(36).substr(2, 9),
            name,
            nisn: nisn || "-",
            grade: grade as any,
            major: (major as any) || "IPA",
            gender: (gender as any) || "Laki-laki",
          });
          successCount++;
        }
      }
    });

    if (successCount > 0) {
      setLocalData({
        ...localData,
        students: {
          ...localData.students,
          list: [...localData.students.list, ...parsedStudents],
        },
      });
      setStudentImportText("");
      triggerToast(`Sukses mengimpor ${successCount} data siswa baru!`);
    } else {
      alert("Gagal mengurai daftar siswa. Pastikan format: \nNama Siswa, NISN, Kelas (X/XI/XII), Jurusan (IPA/IPS/Bahasa), JenisKelamin (Laki-laki/Perempuan)");
    }
  };

  const handleAddStudentSingle = () => {
    const newStudent: StudentData = {
      id: "st_" + Date.now(),
      name: "Siswa Baru",
      nisn: "008xxxxxxx",
      grade: "X",
      major: "IPA",
      gender: "Laki-laki",
    };
    setLocalData({
      ...localData,
      students: {
        ...localData.students,
        list: [...localData.students.list, newStudent],
      },
    });
    triggerToast("Siswa berhasil ditambahkan ke daftar sampel!");
  };

  const handleDeleteStudent = (id: string) => {
    setLocalData({
      ...localData,
      students: {
        ...localData.students,
        list: localData.students.list.filter((s) => s.id !== id),
      },
    });
    triggerToast("Pendaftar siswa dihapus!");
  };

  const handleAddEkskul = () => {
    setLocalData({
      ...localData,
      extracurriculars: [
        ...localData.extracurriculars,
        {
          id: "ex_" + Date.now(),
          name: "Nama Ekskul Baru",
          coach: "Nama Pelatih",
          description: "Deskripsi kelab pengembangan diri.",
          registrationUrl: "#",
          imageUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=800&auto=format&fit=crop",
        },
      ],
    });
    triggerToast("Ekskul baru ditambahkan!");
  };

  const handleAddAchievement = () => {
    setLocalData({
      ...localData,
      achievements: [
        ...localData.achievements,
        {
          id: "ac_" + Date.now(),
          title: "Juara Baru Sekolah",
          date: "Mei 25",
          photoUrl: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800&auto=format&fit=crop",
          description: "Siswa SMANSA Gantung berhasil merebut kejuaraan gemilang.",
          rank: "Juara 1 Tingkat",
        },
      ],
    });
    triggerToast("Prestasi baru draf berhasil disiapkan!");
  };

  const handleAddNews = () => {
    setLocalData({
      ...localData,
      news: [
        ...localData.news,
        {
          id: "nw_" + Date.now(),
          title: "Berita Kegiatan Baru",
          date: "29 Mei 2026",
          imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
          content: "Silakan edit porsi konten paragraf lengkap berita sekolah di sini.",
          category: "Kegiatan",
        },
      ],
    });
    triggerToast("Berita draf baru berhasil ditambahkan!");
  };

  const handleAddBook = () => {
    setLocalData({
      ...localData,
      library: {
        ...localData.library,
        featuredBooks: [
          ...localData.library.featuredBooks,
          {
            id: "bk_" + Date.now(),
            title: "Buku Literasi Unggulan",
            author: "Penulis Indonesia",
            category: "Fiksi & Sastra",
            available: true,
          },
        ],
      },
    });
    triggerToast("Katalog buku perpustakaan ditambahkan!");
  };

  const handleAddGallery = () => {
    setLocalData({
      ...localData,
      gallery: [
        ...localData.gallery,
        {
          id: "gl_" + Date.now(),
          type: "IMAGE",
          url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
          title: "Dokumentasi Baru",
          description: "Rincian singkat pemotretan peristiwa.",
        },
      ],
    });
    triggerToast("Draf Galeri media ditambahkan!");
  };

  const adminMenuOpts: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: "hero-profile", label: "Dashboard & Profil", icon: <Settings size={15} /> },
    { id: "visimisi", label: "Visi Misi & Agenda", icon: <Landmark size={15} /> },
    { id: "spmb", label: "PPDB/SPMB Alur", icon: <GraduationCap size={15} /> },
    { id: "guru-tu", label: "Impor Guru & TU", icon: <Users size={15} /> },
    { id: "siswa", label: "Impor Daftar Siswa", icon: <FileSpreadsheet size={15} /> },
    { id: "ekskul", label: "Manajemen Ekskul", icon: <Settings size={15} /> },
    { id: "prestasi-berita", label: "Berita & Agenda Akademik", icon: <Sparkles size={15} /> },
    { id: "perpus", label: "Perpustakaan", icon: <BookOpen size={15} /> },
    { id: "galeri", label: "Galeri Foto/Video", icon: <Image size={15} /> },
    { id: "komite", label: "Komite Sekolah", icon: <Users size={15} /> },
    { id: "drive", label: "Google Drive Integrasi", icon: <FileSpreadsheet size={15} /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Toast popup */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-blue-950 border border-blue-700 text-white p-4 shadow-xl flex items-center space-x-2 font-sans text-xs animate-in fade-in slide-in-from-bottom duration-300">
          <Check size={16} className="text-blue-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Title bar Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-slate-200 pb-5 gap-4">
        <div>
          <span className="font-sans text-[10px] font-black uppercase bg-rose-50 border border-rose-100 px-3 py-1 rounded-full text-rose-800 tracking-widest">
            Akses Terbatas • Operator Panel SMANSA
          </span>
          <h2 className="mt-2.5 font-sans text-2xl font-black text-slate-900 flex items-center space-x-2">
            <span>Sistem Kontrol Halaman Publik</span>
          </h2>
          <p className="font-sans text-[11px] text-slate-500 mt-0.5">
            Lakukan manipulasi data (entri, ubah, hapus, impor masal) secara langsung dan real-time di sini.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleApplyChanges}
            className="flex items-center space-x-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2 font-sans text-xs font-bold text-white shadow-lg shadow-blue-200 transition-all cursor-pointer"
          >
            <Save size={14} />
            <span>Simpan Perubahan</span>
          </button>
          <button
            onClick={handleResetToDefaults}
            className="flex items-center space-x-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 font-sans text-xs font-semibold text-slate-600"
            title="Setel Ulang Data ke Bawaan"
          >
            <RefreshCw size={14} />
            <span>Dapatkan Setup Default</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center space-x-1.5 rounded-xl bg-rose-50 border border-rose-100 text-rose-800 hover:bg-rose-100 px-3.5 py-2 font-sans text-xs font-bold"
          >
            <LogOut size={14} />
            <span>Keluar Admin</span>
          </button>
        </div>
      </div>

      {/* Sub-layout: Admin Tabs Left & Fields Right */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column sidebar for control directories */}
        <div className="lg:col-span-3 space-y-2 border border-slate-100 rounded-2xl p-4 bg-white shadow-sm">
          <span className="block font-mono text-[9px] font-extrabold uppercase text-slate-400 tracking-wider mb-2 ml-1">
            Menu Publik Terkontrol
          </span>
          {adminMenuOpts.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveAdminTab(opt.id)}
              className={`w-full text-left rounded-xl px-3 py-2.5 font-sans text-xs font-semibold transition flex items-center space-x-2.5 ${
                activeAdminTab === opt.id
                  ? "bg-slate-900 text-white shadow-sm font-black"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
              }`}
            >
              {opt.icon}
              <span>{opt.label}</span>
            </button>
          ))}
        </div>

        {/* Right column Form container fields */}
        <div className="lg:col-span-9 bg-white border border-slate-100 rounded-2xl p-6 sm:p-8 shadow-sm">
          {/* TAB DRIVE */}
          {activeAdminTab === "drive" && <DriveIntegration />}

          {/* TAB 1: HERO & BASIC PROFILE */}
          {activeAdminTab === "hero-profile" && (
            <div className="space-y-8">
              {/* Welcome screen edits */}
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Bagian 1: Pengaturan Welcome Hero Screen
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="font-sans text-xs">
                    <label className="block font-bold text-slate-800">Judul Utama Sekolah</label>
                    <input
                      type="text"
                      value={localData.welcomeHero.title}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          welcomeHero: { ...localData.welcomeHero, title: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500 font-sans"
                    />
                  </div>
                  <div className="font-sans text-xs">
                    <label className="block font-bold text-slate-800">Tautan Gambar Sekolah SMAN 1 Gantung</label>
                    <input
                      type="text"
                      value={localData.welcomeHero.backgroundImageUrl}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          welcomeHero: { ...localData.welcomeHero, backgroundImageUrl: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-2 outline-none focus:ring-1 focus:ring-emerald-500 font-sans"
                    />
                  </div>
                </div>
                <div className="mt-4 font-sans text-xs">
                  <label className="block font-bold text-slate-800">Semboyan Subheading Welcome Screen</label>
                  <textarea
                    rows={2}
                    value={localData.welcomeHero.subtitle}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        welcomeHero: { ...localData.welcomeHero, subtitle: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Carousel Banners settings */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-blue-900 tracking-wider">
                    Bagian 1.2: Pengaturan Spanduk Carousel (Welcome Screen)
                  </h3>
                  <button
                    onClick={() => {
                      const currentBanners = localData.welcomeHero.banners || [];
                      const updated = [
                        ...currentBanners,
                        {
                          id: "b_" + Date.now(),
                          imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1600&auto=format&fit=crop",
                          title: "Judul Spanduk Baru",
                          description: "Rincian keterangan singkat informasi spanduk.",
                          isActive: true,
                        },
                      ];
                      setLocalData({
                        ...localData,
                        welcomeHero: { ...localData.welcomeHero, banners: updated },
                      });
                      triggerToast("Draf spanduk baru berhasil ditambahkan!");
                    }}
                    type="button"
                    className="inline-flex items-center space-x-1 font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg text-xs cursor-pointer hover:bg-blue-100 transition"
                  >
                    <Plus size={12} />
                    <span>Tambahkan Spanduk Baru</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-4">
                  {!(localData.welcomeHero.banners && localData.welcomeHero.banners.length > 0) ? (
                    <div className="text-center p-8 bg-slate-50 border border-dashed border-slate-200 rounded-2xl text-slate-400 font-sans text-xs">
                      Belum ada spanduk carousel yang dikonfigurasi. Klik tombol "Tambahkan Spanduk Baru" untuk memulai.
                    </div>
                  ) : (
                    localData.welcomeHero.banners.map((banner, bannerIdx) => (
                      <div key={banner.id || bannerIdx} className="border border-slate-200 p-4 rounded-xl bg-slate-50/60 shadow-sm relative space-y-3">
                        <button
                          onClick={() => {
                            const currentBanners = localData.welcomeHero.banners || [];
                            const updated = currentBanners.filter((item, idx) => (item.id ? item.id !== banner.id : idx !== bannerIdx));
                            setLocalData({
                              ...localData,
                              welcomeHero: { ...localData.welcomeHero, banners: updated },
                            });
                            triggerToast("Spanduk berhasil dihapus dari draf!");
                          }}
                          type="button"
                          className="absolute top-4 right-4 text-red-700 bg-red-100/80 p-1.5 rounded-lg border border-red-100 hover:bg-red-200 transition cursor-pointer"
                          title="Hapus Spanduk"
                        >
                          <Trash2 size={13} />
                        </button>

                        <div className="flex items-center space-x-3 pb-2 border-b border-slate-100 pr-10">
                          <div className="bg-blue-100 text-blue-800 rounded-full h-5 w-5 flex items-center justify-center font-mono text-[10px] font-bold">
                            {bannerIdx + 1}
                          </div>
                          <span className="font-sans text-xs font-bold text-slate-700">Editor Spanduk</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                          <div className="md:col-span-3">
                            {/* Thumbnail view */}
                            <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-200 relative group">
                              <img
                                src={banner.imageUrl}
                                alt="Pratinjau Spanduk"
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=300&auto=format&fit=crop";
                                }}
                              />
                            </div>
                          </div>

                          <div className="md:col-span-9 space-y-2.5 font-sans text-xs">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div>
                                <label className="block font-bold text-slate-700">Judul Spanduk</label>
                                <input
                                  type="text"
                                  value={banner.title}
                                  onChange={(e) => {
                                    const currentBanners = [...(localData.welcomeHero.banners || [])];
                                    currentBanners[bannerIdx].title = e.target.value;
                                    setLocalData({
                                      ...localData,
                                      welcomeHero: { ...localData.welcomeHero, banners: currentBanners },
                                    });
                                  }}
                                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:ring-1 focus:ring-blue-500 text-xs text-slate-800"
                                  placeholder="Contoh: HUT SMANSA 2026 ke-24"
                                />
                              </div>
                              <div>
                                <label className="block font-bold text-slate-700">Tautan Gambar Spanduk (URL)</label>
                                <input
                                  type="text"
                                  value={banner.imageUrl}
                                  onChange={(e) => {
                                    const currentBanners = [...(localData.welcomeHero.banners || [])];
                                    currentBanners[bannerIdx].imageUrl = e.target.value;
                                    setLocalData({
                                      ...localData,
                                      welcomeHero: { ...localData.welcomeHero, banners: currentBanners },
                                    });
                                  }}
                                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:ring-1 focus:ring-blue-500 text-[10px] text-slate-800"
                                  placeholder="Masukkan URL foto/gambar spanduk"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block font-bold text-slate-700">Keterangan / Informasi Ringkas</label>
                              <textarea
                                rows={2}
                                value={banner.description}
                                onChange={(e) => {
                                  const currentBanners = [...(localData.welcomeHero.banners || [])];
                                  currentBanners[bannerIdx].description = e.target.value;
                                  setLocalData({
                                    ...localData,
                                    welcomeHero: { ...localData.welcomeHero, banners: currentBanners },
                                  });
                                }}
                                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:ring-1 focus:ring-blue-500 text-xs text-slate-800"
                                placeholder="Tulis rincian informasi singkat yang akan tampil di spanduk"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Inspirasi Nusantara screen edits */}
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-blue-900 tracking-wider">
                  Bagian 1.5: Pengaturan Inspirasi Nusantara
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="font-sans text-xs">
                    <label className="block font-bold text-slate-800">Judul Inspirasi Nusantara</label>
                    <input
                      type="text"
                      placeholder="Contoh: Tumbuh dan Menginspirasi di Bumi Laskar Pelangi"
                      value={localData.welcomeHero.inspirasiTitle || ""}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          welcomeHero: { ...localData.welcomeHero, inspirasiTitle: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                    />
                  </div>
                  <div className="font-sans text-xs">
                    <label className="block font-bold text-slate-800">Tautan Gambar Latar Belakang (URL)</label>
                    <input
                      type="text"
                      placeholder="Masukkan URL Gambar Latar Belakang"
                      value={localData.welcomeHero.inspirasiBgUrl || ""}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          welcomeHero: { ...localData.welcomeHero, inspirasiBgUrl: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                    />
                  </div>
                </div>
                <div className="mt-4 font-sans text-xs">
                  <label className="block font-bold text-slate-800">Naskah Inspirasi Nusantara</label>
                  <textarea
                    rows={3}
                    placeholder="Masukkan deskripsi inspirasi..."
                    value={localData.welcomeHero.inspirasiContent || ""}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        welcomeHero: { ...localData.welcomeHero, inspirasiContent: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  />
                </div>
              </div>

              {/* Selayang Pandang */}
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Bagian 2: Selayang Pandang & Kepala Sekolah
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="font-sans text-xs">
                  <label className="block font-bold text-slate-800">Artikel Selayang Pandang</label>
                  <textarea
                    rows={3}
                    value={localData.profilSekolah.overview}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        profilSekolah: { ...localData.profilSekolah, overview: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <label className="block font-bold text-slate-800">Nama Kepala Sekolah</label>
                    <input
                      type="text"
                      value={localData.profilSekolah.kepalaSekolah.name}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          profilSekolah: {
                            ...localData.profilSekolah,
                            kepalaSekolah: { ...localData.profilSekolah.kepalaSekolah, name: e.target.value },
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-800">Foto Kepala Sekolah (URL)</label>
                    <input
                      type="text"
                      value={localData.profilSekolah.kepalaSekolah.photoUrl}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          profilSekolah: {
                            ...localData.profilSekolah,
                            kepalaSekolah: { ...localData.profilSekolah.kepalaSekolah, photoUrl: e.target.value },
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4 font-sans text-xs">
                  <label className="block font-bold text-slate-800">Ucapan Pembuka Kepala Sekolah</label>
                  <textarea
                    rows={4}
                    value={localData.profilSekolah.kepalaSekolah.welcomeSpeech}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        profilSekolah: {
                          ...localData.profilSekolah,
                          kepalaSekolah: { ...localData.profilSekolah.kepalaSekolah, welcomeSpeech: e.target.value },
                        },
                      })
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Former Principals Edit list */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                    Daftar Mantan Kepala Sekolah
                  </h3>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-3">
                  {localData.profilSekolah.historyKepalaSekolah.map((item, id) => (
                    <div key={item.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-100 items-center">
                      <input
                        type="text"
                        value={item.name}
                        placeholder="Nama Kepala Sekolah"
                        onChange={(e) => {
                          const updated = [...localData.profilSekolah.historyKepalaSekolah];
                          updated[id].name = e.target.value;
                          setLocalData({
                            ...localData,
                            profilSekolah: { ...localData.profilSekolah, historyKepalaSekolah: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 font-sans text-xs border border-slate-200 outline-none"
                      />
                      <input
                        type="text"
                        value={item.period}
                        placeholder="Periode Jabatan"
                        onChange={(e) => {
                          const updated = [...localData.profilSekolah.historyKepalaSekolah];
                          updated[id].period = e.target.value;
                          setLocalData({
                            ...localData,
                            profilSekolah: { ...localData.profilSekolah, historyKepalaSekolah: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 font-sans text-xs border border-slate-200 outline-none"
                      />
                      <input
                        type="text"
                        value={item.photoUrl || ""}
                        placeholder="Link Foto Kepala Sekolah"
                        onChange={(e) => {
                          const updated = [...localData.profilSekolah.historyKepalaSekolah];
                          updated[id].photoUrl = e.target.value;
                          setLocalData({
                            ...localData,
                            profilSekolah: { ...localData.profilSekolah, historyKepalaSekolah: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 font-sans text-xs border border-slate-200 outline-none w-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VISI MISI */}
          {activeAdminTab === "visimisi" && (
            <div className="space-y-8 text-xs font-sans">
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  VISI Sekolah
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <textarea
                  rows={2}
                  value={localData.visiMisi.visi}
                  onChange={(e) =>
                    setLocalData({
                      ...localData,
                      visiMisi: { ...localData.visiMisi, visi: e.target.value },
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  MISI Sekolah
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="space-y-2">
                  {localData.visiMisi.misi.map((m, idx) => (
                    <div key={idx} className="flex space-x-2">
                      <input
                        type="text"
                        value={m}
                        onChange={(e) => {
                          const updated = [...localData.visiMisi.misi];
                          updated[idx] = e.target.value;
                          setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, misi: updated } });
                        }}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 outline-none"
                      />
                      <button
                        onClick={() => {
                          const updated = localData.visiMisi.misi.filter((_, i) => i !== idx);
                          setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, misi: updated } });
                        }}
                        className="rounded-lg bg-red-50 text-red-700 font-bold p-1.5 border border-red-100"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setLocalData({
                        ...localData,
                        visiMisi: { ...localData.visiMisi, misi: [...localData.visiMisi.misi, "Misi baru"] },
                      })
                    }
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg"
                  >
                    <Plus size={12} />
                    <span>Tambahkan Baris Misi</span>
                  </button>
                </div>
              </div>

              {/* Programs and activities edit */}
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Program Kerja Institusi
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="space-y-3">
                  {localData.visiMisi.programKerja.map((pk, idx) => (
                    <div key={pk.id} className="border border-slate-100 p-3 rounded-lg bg-slate-50 space-y-2">
                      <div className="flex justify-between items-center">
                        <input
                          type="text"
                          value={pk.title}
                          placeholder="Judul Hubungan Kerja"
                          onChange={(e) => {
                            const updated = [...localData.visiMisi.programKerja];
                            updated[idx].title = e.target.value;
                            setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, programKerja: updated } });
                          }}
                          className="font-bold bg-white outline-none rounded px-2 py-1 w-full border border-slate-200"
                        />
                        <button
                          onClick={() => {
                            const updated = localData.visiMisi.programKerja.filter((item) => item.id !== pk.id);
                            setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, programKerja: updated } });
                          }}
                          className="ml-2 text-rose-700 bg-rose-50 border border-rose-100 p-1.5 rounded"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <textarea
                        rows={2}
                        value={pk.description}
                        placeholder="Deskripsi"
                        onChange={(e) => {
                          const updated = [...localData.visiMisi.programKerja];
                          updated[idx].description = e.target.value;
                          setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, programKerja: updated } });
                        }}
                        className="w-full bg-white outline-none p-2 rounded border border-slate-200"
                      />
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setLocalData({
                        ...localData,
                        visiMisi: {
                          ...localData.visiMisi,
                          programKerja: [
                            ...localData.visiMisi.programKerja,
                            { id: "pk_" + Date.now(), title: "Program Strategis Baru", description: "Rincian deskripsi program." },
                          ],
                        },
                      })
                    }
                    className="inline-flex items-center space-x-1 font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <Plus size={12} />
                    <span>Tambahkan Program</span>
                  </button>
                </div>
              </div>

              {/* Yearly Agenda edit */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-blue-900 tracking-wider">
                    Manajemen Agenda Tahunan Institusi
                  </h3>
                  <button
                    onClick={() => {
                      const updated = [
                        ...localData.visiMisi.agendaTahunan,
                        {
                          id: "ag_" + Date.now(),
                          date: "Tentukan Tanggal/Bulan",
                          title: "Agenda Baru",
                          desc: "Rincian deskripsi singkat agenda.",
                        },
                      ];
                      setLocalData({
                        ...localData,
                        visiMisi: { ...localData.visiMisi, agendaTahunan: updated },
                      });
                      triggerToast("Draf agenda tahunan baru disiapkan!");
                    }}
                    className="inline-flex items-center space-x-1 font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <Plus size={12} />
                    <span>Tambahkan Agenda Tahunan</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="space-y-3">
                  {localData.visiMisi.agendaTahunan.map((agenda, idx) => (
                    <div key={agenda.id} className="border border-slate-100 p-3 rounded-lg bg-slate-50 space-y-2 relative">
                      <button
                        onClick={() => {
                          const updated = localData.visiMisi.agendaTahunan.filter((item) => item.id !== agenda.id);
                          setLocalData({
                            ...localData,
                            visiMisi: { ...localData.visiMisi, agendaTahunan: updated },
                          });
                        }}
                        className="absolute top-3 right-3 text-red-700 bg-red-100/75 p-1.5 rounded-lg border border-red-100 cursor-pointer"
                        title="Hapus Agenda"
                      >
                        <Trash2 size={13} />
                      </button>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pr-8">
                        <div>
                          <label className="block font-bold mb-1 text-slate-600">Tanggal / Waktu</label>
                          <input
                            type="text"
                            value={agenda.date}
                            placeholder="Contoh: OKTOBER 2026"
                            onChange={(e) => {
                              const updated = [...localData.visiMisi.agendaTahunan];
                              updated[idx].date = e.target.value;
                              setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, agendaTahunan: updated } });
                            }}
                            className="w-full bg-white outline-none rounded p-2 border border-slate-200"
                          />
                        </div>
                        <div>
                          <label className="block font-bold mb-1 text-slate-600">Nama Agenda</label>
                          <input
                            type="text"
                            value={agenda.title}
                            placeholder="Contoh: Penilaian Tengah Semester"
                            onChange={(e) => {
                              const updated = [...localData.visiMisi.agendaTahunan];
                              updated[idx].title = e.target.value;
                              setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, agendaTahunan: updated } });
                            }}
                            className="font-bold w-full bg-white outline-none rounded p-2 border border-slate-200"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block font-bold mb-1 text-slate-600">Keterangan / Deskripsi</label>
                        <textarea
                          rows={2}
                          value={agenda.desc}
                          placeholder="Deskripsi ringkas agenda"
                          onChange={(e) => {
                            const updated = [...localData.visiMisi.agendaTahunan];
                            updated[idx].desc = e.target.value;
                            setLocalData({ ...localData, visiMisi: { ...localData.visiMisi, agendaTahunan: updated } });
                          }}
                          className="w-full bg-white outline-none p-2 rounded border border-slate-200"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: SPMB */}
          {activeAdminTab === "spmb" && (
            <div className="space-y-8 text-xs font-sans">
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Foto Poster & Tombol Tautan Pintu Masuk SPMB
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold mt-1 text-slate-800">Poster PPDB (Media URL)</label>
                    <input
                      type="text"
                      value={localData.spmb.posterUrl}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          spmb: { ...localData.spmb, posterUrl: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold mt-1 text-slate-800">Tombol Tautan Daftar SPMB</label>
                    <input
                      type="text"
                      value={localData.spmb.registrationUrl}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          spmb: { ...localData.spmb, registrationUrl: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Alur/Tahapan PPDB SMANSA
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="space-y-3">
                  {localData.spmb.stages.map((stage, idx) => (
                    <div key={stage.id} className="grid grid-cols-1 sm:grid-cols-4 gap-2 bg-slate-50 p-3 rounded-lg items-center border border-slate-100">
                      <input
                        type="text"
                        value={stage.step}
                        placeholder="Urutan Tahap"
                        onChange={(e) => {
                          const updated = [...localData.spmb.stages];
                          updated[idx].step = e.target.value;
                          setLocalData({ ...localData, spmb: { ...localData.spmb, stages: updated } });
                        }}
                        className="font-bold rounded bg-white px-2 py-1 outline-none border border-slate-250"
                      />
                      <input
                        type="text"
                        value={stage.title}
                        placeholder="Judul Tahap"
                        onChange={(e) => {
                          const updated = [...localData.spmb.stages];
                          updated[idx].title = e.target.value;
                          setLocalData({ ...localData, spmb: { ...localData.spmb, stages: updated } });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-250"
                      />
                      <input
                        type="text"
                        value={stage.date}
                        placeholder="Rentang Tanggal"
                        onChange={(e) => {
                          const updated = [...localData.spmb.stages];
                          updated[idx].date = e.target.value;
                          setLocalData({ ...localData, spmb: { ...localData.spmb, stages: updated } });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-250"
                      />
                      <input
                        type="text"
                        value={stage.description}
                        placeholder="Deskripsi singkat"
                        onChange={(e) => {
                          const updated = [...localData.spmb.stages];
                          updated[idx].description = e.target.value;
                          setLocalData({ ...localData, spmb: { ...localData.spmb, stages: updated } });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-250"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: STAFF / IMPORT GURU & TU */}
          {activeAdminTab === "guru-tu" && (
            <div className="space-y-8 text-xs font-sans">
              {/* BULK IMPORTER UNIT */}
              <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 p-5">
                <h3 className="flex items-center space-x-2 font-sans font-black text-xs uppercase text-emerald-800 tracking-wider">
                  <FileSpreadsheet size={15} />
                  <span>Sistem Impor Massal Guru & TU</span>
                </h3>
                <p className="mt-1 font-sans text-[10px] text-slate-500">
                  Impor massal dewan pendidik dan tata usaha aktif. Salin & tempel daftar baris dipisahkan tanda koma (CSV) dengan pola format: <br />
                  <strong className="underline font-mono">Nama Lengkap, NIP, Peran (GURU/TU), Mapel pengampu atau Jabatan, Jenis Kelamin (Laki-laki/Perempuan)</strong>
                </p>

                <textarea
                  rows={4}
                  placeholder={`Zulham Efendi, 199003202015031004, GURU, Sejarah Nusantara, Laki-laki
Siti Aminah S.PD, 199304122019022003, GURU, Bimbingan Konseling, Perempuan
Andri Lesmana, 198510102008031002, TU, Operator Dapodik, Laki-laki`}
                  value={staffImportText}
                  onChange={(e) => setStaffImportText(e.target.value)}
                  className="mt-3.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] outline-none focus:ring-1 focus:ring-emerald-500"
                />

                <div className="mt-3 text-right">
                  <button
                    onClick={handleImportStaff}
                    className="inline-flex items-center space-x-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 px-3.5 py-1.5 font-bold text-white shadow-sm"
                  >
                    <span>Jalankan Impor (Urai & Masukkan)</span>
                  </button>
                </div>
              </div>

              {/* Roster Individual modifications */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-slate-900 tracking-wider">
                    Daftar Direktori Guru & TU Aktif ({localData.staff.length})
                  </h3>
                  <button
                    onClick={handleAddStaff}
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg"
                  >
                    <Plus size={12} />
                    <span>Anggota Individual</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-3.5 max-h-[400px] overflow-y-auto pr-2">
                  {localData.staff.map((staff, idx) => (
                    <div
                      key={staff.id}
                      className="border border-slate-100 p-3 rounded-xl bg-slate-50 flex flex-wrap sm:flex-nowrap items-center gap-2"
                    >
                      <input
                        type="text"
                        value={staff.name}
                        onChange={(e) => {
                          const updated = [...localData.staff];
                          updated[idx].name = e.target.value;
                          setLocalData({ ...localData, staff: updated });
                        }}
                        className="font-bold bg-white text-xs px-2 py-1 rounded outline-none border border-slate-200 w-full"
                        placeholder="Nama Staff"
                      />
                      <input
                        type="text"
                        value={staff.nip}
                        onChange={(e) => {
                          const updated = [...localData.staff];
                          updated[idx].nip = e.target.value;
                          setLocalData({ ...localData, staff: updated });
                        }}
                        className="bg-white font-mono text-[10px] px-2 py-1 rounded border border-slate-200 w-full"
                        placeholder="NIP"
                      />
                      <select
                        value={staff.role}
                        onChange={(e) => {
                          const updated = [...localData.staff];
                          updated[idx].role = e.target.value as any;
                          setLocalData({ ...localData, staff: updated });
                        }}
                        className="bg-white px-2 py-1 rounded border border-slate-200 text-xs text-slate-700"
                      >
                        <option value="GURU">GURU</option>
                        <option value="TU">TU</option>
                      </select>
                      <input
                        type="text"
                        value={staff.subjectOrPosition}
                        onChange={(e) => {
                          const updated = [...localData.staff];
                          updated[idx].subjectOrPosition = e.target.value;
                          setLocalData({ ...localData, staff: updated });
                        }}
                        className="bg-white px-2 py-1 rounded border border-slate-200 w-full"
                        placeholder="Mapel/Jabatan"
                      />
                      <select
                        value={staff.gender}
                        onChange={(e) => {
                          const updated = [...localData.staff];
                          updated[idx].gender = e.target.value as any;
                          setLocalData({ ...localData, staff: updated });
                        }}
                        className="bg-white px-2 py-1 rounded border border-slate-200 text-xs text-slate-700"
                      >
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                      <button
                        onClick={() => handleDeleteStaff(staff.id)}
                        className="bg-red-50 text-red-700 border border-red-100 p-1.5 rounded"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: STUDENT DATA AND IMPORTS */}
          {activeAdminTab === "siswa" && (
            <div className="space-y-8 text-xs font-sans">
              {/* Dynamic statistics manual counts editing */}
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Atur Jumlah Daya Tampung Siswa Formal (Halaman Deskripsi)
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-800">Siswa Kelas X</label>
                    <input
                      type="number"
                      value={localData.students.counts.kelasX}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          students: {
                            ...localData.students,
                            counts: { ...localData.students.counts, kelasX: parseInt(e.target.value) || 0 },
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-800">Siswa Kelas XI</label>
                    <input
                      type="number"
                      value={localData.students.counts.kelasXI}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          students: {
                            ...localData.students,
                            counts: { ...localData.students.counts, kelasXI: parseInt(e.target.value) || 0 },
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-800">Siswa Kelas XII</label>
                    <input
                      type="number"
                      value={localData.students.counts.kelasXII}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          students: {
                            ...localData.students,
                            counts: { ...localData.students.counts, kelasXII: parseInt(e.target.value) || 0 },
                          },
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* STUDENT BULK IMPORTER SECTION */}
              <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/50 p-5">
                <h3 className="flex items-center space-x-2 font-sans font-black text-xs uppercase text-emerald-800 tracking-wider">
                  <FileSpreadsheet size={15} />
                  <span>Sistem Impor Massal Daftar Siswa Aktif</span>
                </h3>
                <p className="mt-1 font-sans text-[10px] text-slate-500">
                  Salin dan tempel daftar baris dipisahkan tanda koma (CSV) dengan pola format: <br />
                  <strong className="underline font-mono">Nama Siswa, NISN, Kelas (X/XI/XII), Jurusan (IPA/IPS/Bahasa), Jenis Kelamin(Laki-laki/Perempuan)</strong>
                </p>

                <textarea
                  rows={4}
                  placeholder={`Rangga Alamsyah, 0081230045, X, IPA, Laki-laki
Siti Maesaroh, 0072340012, XI, IPS, Perempuan
Dicky Chandra, 0064560023, XII, Bahasa, Laki-laki`}
                  value={studentImportText}
                  onChange={(e) => setStudentImportText(e.target.value)}
                  className="mt-3.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] outline-none focus:ring-1 focus:ring-emerald-500"
                />

                <div className="mt-3 text-right">
                  <button
                    onClick={handleImportStudents}
                    className="inline-flex items-center space-x-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 px-3.5 py-1.5 font-bold text-white shadow"
                  >
                    <span>Lakukan Impor Siswa</span>
                  </button>
                </div>
              </div>

              {/* Directory table */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-slate-900 tracking-wider">
                    Daftar Urut Siswa Terdaftar Sampel ({localData.students.list.length})
                  </h3>
                  <button
                    onClick={handleAddStudentSingle}
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg"
                  >
                    <Plus size={12} />
                    <span>Anggota Baru</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {localData.students.list.map((student, idx) => (
                    <div
                      key={student.id}
                      className="border border-slate-100 p-3 rounded-xl bg-slate-50 flex flex-wrap sm:flex-nowrap items-center gap-2"
                    >
                      <input
                        type="text"
                        value={student.name}
                        onChange={(e) => {
                          const updated = [...localData.students.list];
                          updated[idx].name = e.target.value;
                          setLocalData({
                            ...localData,
                            students: { ...localData.students, list: updated },
                          });
                        }}
                        className="font-bold bg-white text-xs px-2 py-1 rounded outline-none border border-slate-200 w-full"
                        placeholder="Nama Murid"
                      />
                      <input
                        type="text"
                        value={student.nisn}
                        onChange={(e) => {
                          const updated = [...localData.students.list];
                          updated[idx].nisn = e.target.value;
                          setLocalData({
                            ...localData,
                            students: { ...localData.students, list: updated },
                          });
                        }}
                        className="bg-white font-mono text-[10px] px-2 py-1 rounded border border-slate-200 w-full"
                        placeholder="NISN"
                      />
                      <select
                        value={student.grade}
                        onChange={(e) => {
                          const updated = [...localData.students.list];
                          updated[idx].grade = e.target.value as any;
                          setLocalData({
                            ...localData,
                            students: { ...localData.students, list: updated },
                          });
                        }}
                        className="bg-white px-2 py-1 rounded border border-slate-200 text-xs text-slate-700 font-mono"
                      >
                        <option value="X">X</option>
                        <option value="XI">XI</option>
                        <option value="XII">XII</option>
                      </select>
                      <select
                        value={student.major}
                        onChange={(e) => {
                          const updated = [...localData.students.list];
                          updated[idx].major = e.target.value as any;
                          setLocalData({
                            ...localData,
                            students: { ...localData.students, list: updated },
                          });
                        }}
                        className="bg-white px-2 py-1 rounded border border-slate-200 text-xs text-slate-750 font-bold"
                      >
                        <option value="IPA">IPA</option>
                        <option value="IPS">IPS</option>
                        <option value="Bahasa">Bahasa</option>
                      </select>
                      <button
                        onClick={() => handleDeleteStudent(student.id)}
                        className="bg-rose-50 text-rose-700 border border-rose-100 p-1.5 rounded"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: EKSTRAKURIKULER */}
          {activeAdminTab === "ekskul" && (
            <div className="space-y-6 text-xs font-sans">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Pengaturan Unit Ekstrakurikuler
                </h3>
                <button
                  onClick={handleAddEkskul}
                  className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg"
                >
                  <Plus size={12} />
                  <span>Tambah Kegiatan</span>
                </button>
              </div>
              <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

              <div className="space-y-5">
                {localData.extracurriculars.map((ek, idx) => (
                  <div key={ek.id} className="border border-slate-200 p-4 rounded-xl bg-slate-50 relative space-y-4">
                    <button
                      onClick={() => {
                        const updated = localData.extracurriculars.filter((item) => item.id !== ek.id);
                        setLocalData({ ...localData, extracurriculars: updated });
                      }}
                      className="absolute top-4 right-4 text-red-700 bg-red-100/70 p-1.5 rounded-lg border border-red-200 hover:bg-red-100"
                    >
                      <Trash2 size={13} />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold">Nama Ekstrakurikuler</label>
                        <input
                          type="text"
                          value={ek.name}
                          onChange={(e) => {
                            const updated = [...localData.extracurriculars];
                            updated[idx].name = e.target.value;
                            setLocalData({ ...localData, extracurriculars: updated });
                          }}
                          className="mt-1.5 w-full rounded bg-white px-3 py-1.5 border border-slate-200 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold">Banner Foto URL Kegiatan</label>
                        <input
                          type="text"
                          value={ek.imageUrl || ""}
                          onChange={(e) => {
                            const updated = [...localData.extracurriculars];
                            updated[idx].imageUrl = e.target.value;
                            setLocalData({ ...localData, extracurriculars: updated });
                          }}
                          className="mt-1.5 w-full rounded bg-white px-3 py-1.5 border border-slate-200 outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-bold">Nama Pembina/Pelatih</label>
                        <input
                          type="text"
                          value={ek.coach}
                          onChange={(e) => {
                            const updated = [...localData.extracurriculars];
                            updated[idx].coach = e.target.value;
                            setLocalData({ ...localData, extracurriculars: updated });
                          }}
                          className="mt-1.5 w-full rounded bg-white px-3 py-1.5 border border-slate-200 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold">Link Tombol Daftar Ekskul</label>
                        <input
                          type="text"
                          value={ek.registrationUrl}
                          onChange={(e) => {
                            const updated = [...localData.extracurriculars];
                            updated[idx].registrationUrl = e.target.value;
                            setLocalData({ ...localData, extracurriculars: updated });
                          }}
                          className="mt-1.5 w-full rounded bg-white px-3 py-1.5 border border-slate-200 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold">Motto Deskripsi Singkat</label>
                      <textarea
                        rows={2}
                        value={ek.description}
                        onChange={(e) => {
                          const updated = [...localData.extracurriculars];
                          updated[idx].description = e.target.value;
                          setLocalData({ ...localData, extracurriculars: updated });
                        }}
                        className="mt-1.5 w-full rounded bg-white p-2 border border-slate-200 outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: PRESTASI & BERITA */}
          {activeAdminTab === "prestasi-berita" && (
            <div className="space-y-8 text-xs font-sans">
              {/* Prestasi edit stack */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                    Manajemen Prestasi Sekolah
                  </h3>
                  <button
                    onClick={handleAddAchievement}
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded"
                  >
                    <Plus size={11} />
                    <span>Post Prestasi</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-4">
                  {localData.achievements.map((ac, idx) => (
                    <div key={ac.id} className="border border-slate-200 p-3.5 rounded-xl bg-slate-50 space-y-3 relative">
                      <button
                        onClick={() => {
                          const updated = localData.achievements.filter((item) => item.id !== ac.id);
                          setLocalData({ ...localData, achievements: updated });
                        }}
                        className="absolute top-3 right-3 text-red-700 bg-red-100/70 p-1.5 rounded-lg border border-red-100"
                      >
                        <Trash2 size={13} />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={ac.title}
                          placeholder="Judul Prestasi Keg"
                          onChange={(e) => {
                            const updated = [...localData.achievements];
                            updated[idx].title = e.target.value;
                            setLocalData({ ...localData, achievements: updated });
                          }}
                          className="font-bold rounded bg-white px-2 py-1 outline-none border border-slate-200"
                        />
                        <input
                          type="text"
                          value={ac.rank}
                          placeholder="Peringkat (Ex: Juara 1)"
                          onChange={(e) => {
                            const updated = [...localData.achievements];
                            updated[idx].rank = e.target.value;
                            setLocalData({ ...localData, achievements: updated });
                          }}
                          className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                        />
                        <input
                          type="text"
                          value={ac.photoUrl}
                          placeholder="URL Foto Penghargaan"
                          onChange={(e) => {
                            const updated = [...localData.achievements];
                            updated[idx].photoUrl = e.target.value;
                            setLocalData({ ...localData, achievements: updated });
                          }}
                          className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={ac.description}
                        placeholder="Uraian berita pencapaian medali"
                        onChange={(e) => {
                          const updated = [...localData.achievements];
                          updated[idx].description = e.target.value;
                          setLocalData({ ...localData, achievements: updated });
                        }}
                        className="w-full rounded bg-white p-2 border border-slate-200 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Berita edit stack */}
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                    Manajemen Berita Kegiatan
                  </h3>
                  <button
                    onClick={handleAddNews}
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded"
                  >
                    <Plus size={11} />
                    <span>Tambah Koran Berita</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-4">
                  {localData.news.map((nw, idx) => (
                    <div key={nw.id} className="border border-slate-200 p-3.5 rounded-xl bg-slate-50 space-y-3 relative">
                      <button
                        onClick={() => {
                          const updated = localData.news.filter((item) => item.id !== nw.id);
                          setLocalData({ ...localData, news: updated });
                        }}
                        className="absolute top-3 right-3 text-red-700 bg-red-100/70 p-1.5 rounded"
                      >
                        <Trash2 size={13} />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                        <input
                          type="text"
                          value={nw.title}
                          placeholder="Judul Berita"
                          onChange={(e) => {
                            const updated = [...localData.news];
                            updated[idx].title = e.target.value;
                            setLocalData({ ...localData, news: updated });
                          }}
                          className="font-bold rounded bg-white px-2 py-1 outline-none border border-slate-200"
                        />
                        <input
                          type="text"
                          value={nw.date}
                          placeholder="Tanggal Terbit"
                          onChange={(e) => {
                            const updated = [...localData.news];
                            updated[idx].date = e.target.value;
                            setLocalData({ ...localData, news: updated });
                          }}
                          className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                        />
                        <select
                          value={nw.category}
                          onChange={(e) => {
                            const updated = [...localData.news];
                            updated[idx].category = e.target.value as any;
                            setLocalData({ ...localData, news: updated });
                          }}
                          className="rounded bg-white px-2 py-1 border border-slate-200"
                        >
                          <option value="Kegiatan">Kegiatan</option>
                          <option value="Pengumuman">Pengumuman</option>
                          <option value="Prestasi">Prestasi</option>
                        </select>
                        <input
                          type="text"
                          value={nw.imageUrl}
                          placeholder="Gambar Ilustrasi URL"
                          onChange={(e) => {
                            const updated = [...localData.news];
                            updated[idx].imageUrl = e.target.value;
                            setLocalData({ ...localData, news: updated });
                          }}
                          className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                        />
                      </div>
                      <textarea
                        rows={3}
                        value={nw.content}
                        placeholder="Isi berita secara utuh pelaporan peristiwa"
                        onChange={(e) => {
                          const updated = [...localData.news];
                          updated[idx].content = e.target.value;
                          setLocalData({ ...localData, news: updated });
                        }}
                        className="w-full rounded bg-white p-2 border border-slate-200 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Monthly Agenda Akademik edit stack */}
              <div className="mt-8 border-t border-slate-100 pt-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-blue-900 tracking-wider">
                    Manajemen Agenda Akademik Bulanan
                  </h3>
                  <button
                    onClick={() => {
                      const updated = [
                        ...localData.monthlyAgenda,
                        {
                          id: "mag_" + Date.now(),
                          month: "Bulan Tahun Baru",
                          events: [],
                        },
                      ];
                      setLocalData({ ...localData, monthlyAgenda: updated });
                      triggerToast("Kelompok bulan agenda baru ditambahkan!");
                    }}
                    className="inline-flex items-center space-x-1 font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg cursor-pointer"
                  >
                    <Plus size={11} />
                    <span>Tambah Kelompok Bulan</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-6">
                  {localData.monthlyAgenda.map((group, groupIdx) => (
                    <div key={group.id} className="border border-slate-200 p-4 rounded-xl bg-slate-100/60 space-y-4 relative">
                      <div className="flex items-center justify-between pr-10">
                        <div className="flex items-center space-x-2">
                          <label className="font-bold text-slate-700">Periode Bulan:</label>
                          <input
                            type="text"
                            value={group.month}
                            placeholder="Contoh: Agustus 2026"
                            onChange={(e) => {
                              const updated = [...localData.monthlyAgenda];
                              updated[groupIdx].month = e.target.value;
                              setLocalData({ ...localData, monthlyAgenda: updated });
                            }}
                            className="font-bold rounded bg-white px-2.5 py-1 border border-slate-200 outline-none w-48 text-slate-800"
                          />
                        </div>

                        <button
                          onClick={() => {
                            const updated = [
                              ...group.events,
                              {
                                id: "ev_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
                                date: "15 Agustus 2026",
                                title: "Agenda Akademik Baru",
                                time: "08:00 - Selesai",
                              },
                            ];
                            const allGroups = [...localData.monthlyAgenda];
                            allGroups[groupIdx].events = updated;
                            setLocalData({ ...localData, monthlyAgenda: allGroups });
                            triggerToast("Event baru ditambahkan ke " + group.month);
                          }}
                          className="inline-flex items-center space-x-1 text-[11px] font-bold text-blue-700 bg-blue-100 hover:bg-blue-200 px-2.5 py-1 rounded-md cursor-pointer"
                        >
                          <Plus size={10} />
                          <span>Event Baru</span>
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          const updated = localData.monthlyAgenda.filter((item) => item.id !== group.id);
                          setLocalData({ ...localData, monthlyAgenda: updated });
                          triggerToast("Kelompok bulan berhasil dihapus");
                        }}
                        className="absolute top-4 right-4 text-red-700 bg-red-100/70 p-1.5 rounded-lg border border-red-100 cursor-pointer"
                        title="Hapus Kelompok Bulan"
                      >
                        <Trash2 size={13} />
                      </button>

                      {group.events.length === 0 ? (
                        <div className="text-center py-4 bg-white/50 border border-dashed border-slate-200 rounded-lg text-slate-400 text-[11px]">
                          Belum ada agenda terdaftar di bulan ini. Klik "Event Baru" di atas.
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {group.events.map((ev, evIdx) => (
                            <div key={ev.id} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm flex items-start space-x-2 relative pr-10">
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full text-[11px]">
                                <div>
                                  <label className="block text-slate-400 font-mono text-[9px] uppercase font-bold">Tanggal Event</label>
                                  <input
                                    type="text"
                                    value={ev.date}
                                    placeholder="Contoh: 17 Agustus 2026"
                                    onChange={(e) => {
                                      const allGroups = [...localData.monthlyAgenda];
                                      allGroups[groupIdx].events[evIdx].date = e.target.value;
                                      setLocalData({ ...localData, monthlyAgenda: allGroups });
                                    }}
                                    className="w-full rounded bg-slate-50 px-2 py-1 outline-none border border-slate-100 mt-1"
                                  />
                                </div>
                                <div className="sm:col-span-1">
                                  <label className="block text-slate-400 font-mono text-[9px] uppercase font-bold">Waktu</label>
                                  <input
                                    type="text"
                                    value={ev.time}
                                    placeholder="Contoh: 08:00 - Selesai"
                                    onChange={(e) => {
                                      const allGroups = [...localData.monthlyAgenda];
                                      allGroups[groupIdx].events[evIdx].time = e.target.value;
                                      setLocalData({ ...localData, monthlyAgenda: allGroups });
                                    }}
                                    className="w-full rounded bg-slate-50 px-2 py-1 outline-none border border-slate-100 mt-1"
                                  />
                                </div>
                                <div>
                                  <label className="block text-slate-400 font-mono text-[9px] uppercase font-bold">Nama Kegiatan</label>
                                  <input
                                    type="text"
                                    value={ev.title}
                                    placeholder="Nama agenda akademik"
                                    onChange={(e) => {
                                      const allGroups = [...localData.monthlyAgenda];
                                      allGroups[groupIdx].events[evIdx].title = e.target.value;
                                      setLocalData({ ...localData, monthlyAgenda: allGroups });
                                    }}
                                    className="w-full rounded bg-slate-50 px-2 py-1 outline-none border border-slate-100 mt-1 font-bold"
                                  />
                                </div>
                              </div>

                              <button
                                onClick={() => {
                                  const updated = group.events.filter((item) => item.id !== ev.id);
                                  const allGroups = [...localData.monthlyAgenda];
                                  allGroups[groupIdx].events = updated;
                                  setLocalData({ ...localData, monthlyAgenda: allGroups });
                                  triggerToast("Event dihapus!");
                                }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 p-1 rounded transition cursor-pointer"
                                title="Hapus Event"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: PERPUSTAKAAN */}
          {activeAdminTab === "perpus" && (
            <div className="space-y-8 text-xs font-sans">
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Informasi Prasarana Perpustakaan "Aneka Ilmu"
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold">Jam Buka Layanan</label>
                    <input
                      type="text"
                      value={localData.library.operationalHours}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          library: { ...localData.library, operationalHours: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded bg-white px-3 py-1.5 border border-slate-200 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold">Media Kontak Perpus</label>
                    <input
                      type="text"
                      value={localData.library.contact}
                      onChange={(e) =>
                        setLocalData({
                          ...localData,
                          library: { ...localData.library, contact: e.target.value },
                        })
                      }
                      className="mt-1.5 w-full rounded bg-white px-3 py-1.5 border border-slate-200 outline-none"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label className="block font-bold">Semboyan Tagline Deskripsi</label>
                  <textarea
                    rows={2}
                    value={localData.library.description}
                    onChange={(e) =>
                      setLocalData({
                        ...localData,
                        library: { ...localData.library, description: e.target.value },
                      })
                    }
                    className="mt-1.5 w-full rounded bg-white p-2 border border-slate-200 outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                    Daftar Buku Rekomendasi Literasi
                  </h3>
                  <button
                    onClick={handleAddBook}
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded"
                  >
                    <Plus size={11} />
                    <span>Sertakan Buku</span>
                  </button>
                </div>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-3">
                  {localData.library.featuredBooks.map((item, idx) => (
                    <div key={item.id} className="grid grid-cols-1 sm:grid-cols-5 gap-2 bg-slate-50 p-3 rounded-lg items-center border border-slate-100">
                      <input
                        type="text"
                        value={item.title}
                        placeholder="Judul Buku"
                        onChange={(e) => {
                          const updated = [...localData.library.featuredBooks];
                          updated[idx].title = e.target.value;
                          setLocalData({
                            ...localData,
                            library: { ...localData.library, featuredBooks: updated },
                          });
                        }}
                        className="font-bold rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                      <input
                        type="text"
                        value={item.author}
                        placeholder="Penulis"
                        onChange={(e) => {
                          const updated = [...localData.library.featuredBooks];
                          updated[idx].author = e.target.value;
                          setLocalData({
                            ...localData,
                            library: { ...localData.library, featuredBooks: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                      <input
                        type="text"
                        value={item.category}
                        placeholder="Kategori"
                        onChange={(e) => {
                          const updated = [...localData.library.featuredBooks];
                          updated[idx].category = e.target.value;
                          setLocalData({
                            ...localData,
                            library: { ...localData.library, featuredBooks: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                      <select
                        value={item.available ? "true" : "false"}
                        onChange={(e) => {
                          const updated = [...localData.library.featuredBooks];
                          updated[idx].available = e.target.value === "true";
                          setLocalData({
                            ...localData,
                            library: { ...localData.library, featuredBooks: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 border border-slate-200"
                      >
                        <option value="true">Tersedia</option>
                        <option value="false">Dipinjam</option>
                      </select>
                      <button
                        onClick={() => {
                          const updated = localData.library.featuredBooks.filter((book) => book.id !== item.id);
                          setLocalData({
                            ...localData,
                            library: { ...localData.library, featuredBooks: updated },
                          });
                        }}
                        className="text-red-750 bg-red-50 border border-red-100 p-1.5 rounded text-center w-fit mx-auto"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 9: GALERI */}
          {activeAdminTab === "galeri" && (
            <div className="space-y-6 text-xs font-sans">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Pengaturan Port Galeri Dokumentasi Media
                </h3>
                <button
                  onClick={handleAddGallery}
                  className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded"
                >
                  <Plus size={11} />
                  <span>Media Baru</span>
                </button>
              </div>
              <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {localData.gallery.map((gl, idx) => (
                  <div key={gl.id} className="border border-slate-200 p-3.5 rounded-xl bg-slate-50 relative space-y-2">
                    <button
                      onClick={() => {
                        const updated = localData.gallery.filter((item) => item.id !== gl.id);
                        setLocalData({ ...localData, gallery: updated });
                      }}
                      className="absolute top-3 right-3 text-red-700 bg-red-100/70 p-1 rounded"
                    >
                      <Trash2 size={13} />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={gl.title}
                        placeholder="Judul Gambar/Vid"
                        onChange={(e) => {
                          const updated = [...localData.gallery];
                          updated[idx].title = e.target.value;
                          setLocalData({ ...localData, gallery: updated });
                        }}
                        className="font-bold rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                      <input
                        type="text"
                        value={gl.url}
                        placeholder="Source URL Media"
                        onChange={(e) => {
                          const updated = [...localData.gallery];
                          updated[idx].url = e.target.value;
                          setLocalData({ ...localData, gallery: updated });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      <select
                        value={gl.type}
                        onChange={(e) => {
                          const updated = [...localData.gallery];
                          updated[idx].type = e.target.value as any;
                          setLocalData({ ...localData, gallery: updated });
                        }}
                        className="rounded bg-white px-2 py-1 border border-slate-200"
                      >
                        <option value="IMAGE">IMAGE / FOTO</option>
                        <option value="VIDEO">VIDEO / EMBED</option>
                      </select>
                      <input
                        type="text"
                        value={gl.description || ""}
                        placeholder="Keterangan peristiwa singkat..."
                        onChange={(e) => {
                          const updated = [...localData.gallery];
                          updated[idx].description = e.target.value;
                          setLocalData({ ...localData, gallery: updated });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 10: KOMITE */}
          {activeAdminTab === "komite" && (
            <div className="space-y-8 text-xs font-sans">
              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Susunan Komite Sekolah representatives
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-3">
                  {localData.komite.members.map((item, idx) => (
                    <div key={item.id} className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded border border-slate-100">
                      <input
                        type="text"
                        value={item.name}
                        placeholder="Nama Pengurus"
                        onChange={(e) => {
                          const updated = [...localData.komite.members];
                          updated[idx].name = e.target.value;
                          setLocalData({
                            ...localData,
                            komite: { ...localData.komite, members: updated },
                          });
                        }}
                        className="font-bold rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                      <input
                        type="text"
                        value={item.position}
                        placeholder="Jabatan di Komite"
                        onChange={(e) => {
                          const updated = [...localData.komite.members];
                          updated[idx].position = e.target.value;
                          setLocalData({
                            ...localData,
                            komite: { ...localData.komite, members: updated },
                          });
                        }}
                        className="rounded bg-white px-2 py-1 outline-none border border-slate-200"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-sans text-xs font-black uppercase text-emerald-800 tracking-wider">
                  Program Kerja Komite Sekolah
                </h3>
                <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />

                <div className="space-y-2">
                  {localData.komite.workPrograms.map((line, idx) => (
                    <div key={idx} className="flex space-x-2">
                      <input
                        type="text"
                        value={line}
                        onChange={(e) => {
                          const updated = [...localData.komite.workPrograms];
                          updated[idx] = e.target.value;
                          setLocalData({
                            ...localData,
                            komite: { ...localData.komite, workPrograms: updated },
                          });
                        }}
                        className="w-full rounded bg-white px-3 py-1.5 border border-slate-200"
                      />
                      <button
                        onClick={() => {
                          const updated = localData.komite.workPrograms.filter((_, i) => i !== idx);
                          setLocalData({
                            ...localData,
                            komite: { ...localData.komite, workPrograms: updated },
                          });
                        }}
                        className="rounded bg-red-50 text-red-750 p-1.5 border border-red-100"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() =>
                      setLocalData({
                        ...localData,
                        komite: {
                          ...localData.komite,
                          workPrograms: [...localData.komite.workPrograms, "Program Kerja Komite Baru"],
                        },
                      })
                    }
                    className="inline-flex items-center space-x-1 font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded"
                  >
                    <Plus size={11} />
                    <span>Tambahkan Progres Komite</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
