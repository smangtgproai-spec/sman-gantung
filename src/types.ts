/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SchoolBanner {
  id: string;
  imageUrl: string;
  title: string;
  description: string;
  linkUrl?: string;
  isActive?: boolean;
}

export interface WelcomeHeroData {
  title: string;
  subtitle: string;
  backgroundImageUrl: string;
  inspirasiTitle?: string;
  inspirasiContent?: string;
  inspirasiBgUrl?: string;
  banners?: SchoolBanner[];
}

export interface KepalaSekolahData {
  name: string;
  photoUrl: string;
  welcomeSpeech: string;
}

export interface MantanKepalaSekolah {
  id: string;
  name: string;
  period: string;
  photoUrl?: string;
}

export interface SchoolAddressData {
  street: string;
  district: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  gmapsEmbedUrl: string;
}

export interface ProfilSekolahData {
  overview: string;
  kepalaSekolah: KepalaSekolahData;
  historyKepalaSekolah: MantanKepalaSekolah[];
  address: SchoolAddressData;
}

export interface ProgramKerja {
  id: string;
  title: string;
  description: string;
}

export interface AgendaTahunan {
  id: string;
  title: string;
  date: string;
  desc: string;
}

export interface VisiMisiData {
  visi: string;
  misi: string[];
  tujuan: string[];
  programKerja: ProgramKerja[];
  agendaTahunan: AgendaTahunan[];
}

export interface SPMBStage {
  id: string;
  step: string;
  title: string;
  date: string;
  description: string;
}

export interface SPMBData {
  posterUrl: string;
  registrationUrl: string;
  stages: SPMBStage[];
  announcements: string[];
}

export type StaffRole = "GURU" | "TU";

export interface StaffData {
  id: string;
  name: string;
  role: StaffRole;
  nip: string;
  subjectOrPosition: string; // Mapel diajar untuk guru, posisi/jabatan untuk TU
  photoUrl?: string;
  gender?: "Laki-laki" | "Perempuan";
}

export interface StudentData {
  id: string;
  name: string;
  nisn: string;
  grade: "X" | "XI" | "XII";
  major: "IPA" | "IPS" | "Bahasa";
  gender: "Laki-laki" | "Perempuan";
}

export interface StudentCounts {
  kelasX: number;
  kelasXI: number;
  kelasXII: number;
}

export interface EkstrakurikulerData {
  id: string;
  name: string;
  coach: string;
  coachPhotoUrl?: string;
  description: string;
  registrationUrl: string;
  imageUrl?: string;
}

export interface SchoolAchievement {
  id: string;
  title: string;
  date: string;
  photoUrl: string;
  description: string;
  rank: string; // e.g. Juara 1 Nasional
}

export interface NewsData {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  content: string;
  category: "Kegiatan" | "Pengumuman" | "Prestasi" | "Lainnya";
}

export interface MonthlyAgendaItem {
  id: string;
  date: string;
  title: string;
  time: string;
}

export interface MonthlyAgendaGroup {
  id: string;
  month: string;
  events: MonthlyAgendaItem[];
}

export interface LibraryBook {
  id: string;
  title: string;
  author: string;
  category: string;
  coverUrl?: string;
  available: boolean;
}

export interface LibraryData {
  name: string;
  description: string;
  operationalHours: string;
  contact: string;
  featuredBooks: LibraryBook[];
}

export interface GalleryMedia {
  id: string;
  type: "IMAGE" | "VIDEO";
  url: string; // link foto/ embed youtube
  title: string;
  description?: string;
}

export interface CommitteeMember {
  id: string;
  name: string;
  position: string;
}

export interface KomiteSchoolData {
  members: CommitteeMember[];
  workPrograms: string[];
}

export interface SMAN1GantungData {
  welcomeHero: WelcomeHeroData;
  profilSekolah: ProfilSekolahData;
  visiMisi: VisiMisiData;
  spmb: SPMBData;
  staff: StaffData[];
  students: {
    counts: StudentCounts;
    list: StudentData[];
  };
  extracurriculars: EkstrakurikulerData[];
  achievements: SchoolAchievement[];
  news: NewsData[];
  monthlyAgenda: MonthlyAgendaGroup[];
  library: LibraryData;
  gallery: GalleryMedia[];
  komite: KomiteSchoolData;
}
