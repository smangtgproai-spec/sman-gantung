/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  School,
  Lock,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  AlertCircle,
  Clock,
  ExternalLink,
  Users,
  Award,
  BookOpen,
  GraduationCap
} from "lucide-react";

// Types
import { SMAN1GantungData } from "./types";
import { initialData } from "./initialData";

// Components
import PublicNavbar, { TabId } from "./components/PublicNavbar";
import WelcomeHero from "./components/WelcomeHero";
import SchoolProfile from "./components/SchoolProfile";
import VisionMission from "./components/VisionMission";
import SPMB from "./components/SPMB";
import GuruTU from "./components/GuruTU";
import Siswa from "./components/Siswa";
import Ekstrakurikuler from "./components/Ekstrakurikuler";
import Prestasi from "./components/Prestasi";
import Berita from "./components/Berita";
import Perpustakaan from "./components/Perpustakaan";
import Galeri from "./components/Galeri";
import Komite from "./components/Komite";
import AdminPanel from "./components/AdminPanel";

const LOGO_URL = "https://iili.io/f0D1nQs.png";
const LOCAL_STORAGE_KEY = "sman1gantung_portal_data";

export default function App() {
  const [data, setData] = useState<SMAN1GantungData>(initialData);
  const [activeTab, setActiveTab] = useState<TabId>("welcome");
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Login credentials states
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Load persistent data from localStorage at boot time
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Gagal memuat persistent data:", err);
    }
  }, []);

  // Save changes callback
  const handleSaveData = (newData: SMAN1GantungData) => {
    setData(newData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    } catch (err) {
      console.error("Gagal menyimpan persistent data:", err);
    }
  };

  const handleAdminLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === "admin1" && password === "12345") {
      setIsLoggedIn(true);
      setLoginError("");
      setUsername("");
      setPassword("");
    } else {
      setLoginError("Kombinasi Username dan Password salah!");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdminMode(false);
  };

  // Render correct viewer component based on active tab
  const renderTabContent = () => {
    switch (activeTab) {
      case "welcome":
        return (
          <WelcomeHero
            data={data.welcomeHero}
            schoolData={data}
            logoUrl={LOGO_URL}
            onNavigate={(id) => setActiveTab(id)}
          />
        );
      case "profil":
        return <SchoolProfile data={data.profilSekolah} />;
      case "visimisi":
        return <VisionMission data={data.visiMisi} />;
      case "spmb":
        return <SPMB data={data.spmb} />;
      case "guru":
        return <GuruTU staffList={data.staff} />;
      case "siswa":
        return <Siswa counts={data.students.counts} studentList={data.students.list} />;
      case "ekskul":
        return <Ekstrakurikuler data={data.extracurriculars} />;
      case "prestasi":
        return <Prestasi data={data.achievements} />;
      case "berita":
        return <Berita newsList={data.news} agendaList={data.monthlyAgenda} />;
      case "perpus":
        return <Perpustakaan data={data.library} />;
      case "galeri":
        return <Galeri mediaList={data.gallery} />;
      case "komite":
        return <Komite data={data.komite} />;
      default:
        return (
          <WelcomeHero
            data={data.welcomeHero}
            schoolData={data}
            logoUrl={LOGO_URL}
            onNavigate={(id) => setActiveTab(id)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Dynamic Navigation panel depending on mode */}
      {!isAdminMode ? (
        <PublicNavbar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onAdminLoginClick={() => setIsAdminMode(true)}
          logoUrl={LOGO_URL}
        />
      ) : (
        <header className="sticky top-0 z-50 w-full border-b border-rose-100 bg-white shadow-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => setIsAdminMode(false)}
            >
              <img
                src={LOGO_URL}
                alt="Logo SMAN 1 Gantung"
                className="h-10 w-10 object-contain drop-shadow"
                referrerPolicy="no-referrer"
              />
              <div>
                <h1 className="font-sans text-sm font-black tracking-tight text-slate-900 sm:text-base">
                  PORTAL ADMINISTRATOR
                </h1>
                <p className="font-mono text-[8px] font-bold text-rose-600 uppercase tracking-widest leading-none mt-0.5 animate-pulse">
                  SMAN 1 Gantung
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAdminMode(false)}
              className="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 font-sans text-xs font-bold text-slate-700 hover:bg-slate-100 transition shadow-sm"
            >
              Kembali ke Halaman Publik
            </button>
          </div>
        </header>
      )}

      {/* Main Container */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {!isAdminMode ? (
            /* PUBLIC VIEWR TAB WITH ANIMATION */
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              {renderTabContent()}
            </motion.div>
          ) : isLoggedIn ? (
            /* ADMIN STATEFUL DASHBOARD PANEL AUTHORIZED */
            <motion.div
              key="admin-authorized-dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminPanel
                data={data}
                onSave={handleSaveData}
                onLogout={handleLogout}
              />
            </motion.div>
          ) : (
            /* SECURE PASSWORD PROTECTION LOGIN CARD ACCESS ONLY */
            <motion.div
              key="admin-login-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-md px-4 py-24"
            >
              <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-xl relative overflow-hidden">
                {/* Visual style ribbon */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-rose-500" />

                <div className="text-center">
                  <img
                    src={LOGO_URL}
                    alt="Logo SMAN 1 Gantung"
                    className="mx-auto h-20 w-20 object-contain drop-shadow-md"
                    referrerPolicy="no-referrer"
                  />
                  <h3 className="mt-5 font-sans text-lg font-black text-slate-950">
                    Akses Operator Terbatas
                  </h3>
                  <p className="mt-1 font-sans text-xs text-slate-500 leading-normal">
                    Silakan isi kredensial akun operator untuk mengontrol isi konten website utama SMAN 1 Gantung.
                  </p>
                </div>

                <form onSubmit={handleAdminLoginSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-sans text-xs font-bold text-slate-800">Nama Operator / Username</label>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Masukkan Username"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-sans text-xs outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-slate-400"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs font-bold text-slate-800">Kata Sandi / Password</label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan Password"
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-sans text-xs outline-none focus:ring-1 focus:ring-blue-500 placeholder:text-slate-400"
                    />
                  </div>

                  {loginError && (
                    <div className="rounded-xl bg-rose-50 border border-rose-100 p-3 flex items-start space-x-2 text-rose-800 font-sans text-[11px] font-semibold leading-relaxed">
                      <AlertCircle size={14} className="mt-0.5 shrink-0" />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center space-x-2 rounded-xl bg-slate-900 hover:bg-slate-800 p-3 text-center font-sans text-xs font-bold text-white shadow-md transition"
                  >
                    <Lock size={14} />
                    <span>Konfirmasi Log Masuk</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsAdminMode(false)}
                    className="block w-full text-center font-sans text-xs font-bold text-slate-450 hover:text-slate-750 pt-2 transition"
                  >
                    Batalkan & Kembali
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer component */}
      <footer className="bg-slate-900 text-white border-t border-slate-800 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src={LOGO_URL}
                alt="Logo SMAN 1 Gantung"
                className="h-12 w-12 object-contain filter brightness-110"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="font-sans text-base font-black tracking-tight">SMAN 1 GANTUNG</h4>
                <p className="font-mono text-[9px] font-semibold text-emerald-400 tracking-wider uppercase">
                  Pendidikan Unggul Bumi Laskar Pelangi
                </p>
              </div>
            </div>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              Mendidik dengan hati, menumbuhkan bakat luhur kompetitif berakhlak mulia demi kemaslahatan nusa dan bangsa Indonesia.
            </p>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h5 className="font-sans text-xs font-black uppercase text-emerald-400 tracking-widest">
              Hubungi Kami
            </h5>
            <ul className="space-y-3 font-sans text-xs text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                <span>Jl. Jenderal Sudirman No. 45, Gantung, Kab. Belitung Timur, Bangka Belitung 33562</span>
              </li>
              <li className="flex items-center space-x-2 col-span-2">
                <Phone size={14} className="text-emerald-400" />
                <span>{data.profilSekolah.address.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={14} className="text-emerald-400" />
                <span>{data.profilSekolah.address.email}</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h5 className="font-sans text-xs font-black uppercase text-emerald-400 tracking-widest">
              Layanan Digital
            </h5>
            <ul className="space-y-2 font-sans text-xs text-slate-400 font-semibold">
              <li>
                <a
                  href="https://ppdb.babelprov.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center space-x-1"
                >
                  <span>Portal PPDB Babel 2026</span>
                  <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <a
                  href="https://dapo.kemdikbud.go.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition flex items-center space-x-1"
                >
                  <span>Sistem Dapodik Pusat</span>
                  <ExternalLink size={10} />
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    setIsAdminMode(true);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-blue-450 transition text-left"
                >
                  Masuk Konsol Admin
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800 text-center font-mono text-[9px] text-slate-500">
          <p>© 2026 SMAN 1 Gantung. All Rights Reserved. Rancang Bangun di Bumi Laskar Pelangi • Bangka Belitung.</p>
        </div>
      </footer>
    </div>
  );
}
