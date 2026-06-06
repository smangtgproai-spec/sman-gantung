/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Lock, Landmark, School, BookOpen, GraduationCap, Users, UserCheck, Award, Newspaper, Image, Heart } from "lucide-react";

export type TabId =
  | "welcome"
  | "profil"
  | "visimisi"
  | "spmb"
  | "guru"
  | "siswa"
  | "ekskul"
  | "prestasi"
  | "berita"
  | "perpus"
  | "galeri"
  | "komite";

interface PublicNavbarProps {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  onAdminLoginClick: () => void;
  logoUrl: string;
}

export default function PublicNavbar({
  activeTab,
  setActiveTab,
  onAdminLoginClick,
  logoUrl,
}: PublicNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "profil", label: "Profil", icon: <School size={16} /> },
    { id: "visimisi", label: "Visi & Misi", icon: <Landmark size={16} /> },
    { id: "spmb", label: "PPDB (SPMB)", icon: <GraduationCap size={16} /> },
    { id: "guru", label: "Guru & TU", icon: <Users size={16} /> },
    { id: "siswa", label: "Siswa", icon: <UserCheck size={16} /> },
    { id: "ekskul", label: "Ekstrakurikuler", icon: <Heart size={16} /> },
    { id: "prestasi", label: "Prestasi", icon: <Award size={16} /> },
    { id: "berita", label: "Berita & Agenda", icon: <Newspaper size={16} /> },
    { id: "perpus", label: "Perpustakaan", icon: <BookOpen size={16} /> },
    { id: "galeri", label: "Galeri", icon: <Image size={16} /> },
    { id: "komite", label: "Komite", icon: <Users size={16} /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand / Logo */}
        <div
          className="flex cursor-pointer items-center space-x-3"
          onClick={() => setActiveTab("welcome")}
        >
          <img
            src={logoUrl}
            alt="Logo SMAN 1 Gantung"
            className="h-10 w-10 object-contain drop-shadow"
            referrerPolicy="no-referrer"
          />
          <div>
            <h1 className="font-sans text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              SMAN 1 GANTUNG
            </h1>
            <p className="font-mono text-[9px] font-semibold text-blue-600 uppercase tracking-widest">
              Bumi Laskar Pelangi
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex lg:space-x-1">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`relative flex items-center space-x-1.5 rounded-lg px-2.5 py-1.5 font-sans text-xs font-medium transition-all ${
                  isActive
                    ? "text-blue-700 font-semibold font-bold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activePublicIndicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-blue-600 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTA Area */}
        <div className="flex items-center space-x-2">
          <button
            id="btn-admin-login"
            onClick={onAdminLoginClick}
            className="flex items-center space-x-1.5 rounded-full border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 px-3.5 py-1.5 font-sans text-xs font-semibold text-slate-700 hover:text-blue-700 shadow-sm transition-all"
          >
            <Lock size={13} className="text-slate-400 hover:text-blue-600" />
            <span>Admin</span>
          </button>

          {/* Mobile hamburger menu */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-slate-100 bg-white px-4 pt-2 pb-6 shadow-inner lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setActiveTab("welcome");
                  setIsOpen(false);
                }}
                className={`flex items-center space-x-2 rounded-lg p-2.5 font-sans text-xs font-semibold ${
                  activeTab === "welcome"
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                <School size={16} />
                <span>Beranda Utama</span>
              </button>

              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsOpen(false);
                  }}
                  className={`flex items-center space-x-2 rounded-lg p-2.5 font-sans text-xs font-medium ${
                    activeTab === item.id
                      ? "bg-blue-50 text-blue-800 font-semibold"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 border-t border-slate-100 pt-4 flex justify-center">
              <button
                onClick={() => {
                  onAdminLoginClick();
                  setIsOpen(false);
                }}
                className="flex w-full items-center justify-center space-x-2 rounded-lg bg-slate-900 p-2.5 text-center font-sans text-xs font-bold text-white shadow hover:bg-slate-800 transition"
              >
                <Lock size={14} />
                <span>Masuk Portal Admin</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
