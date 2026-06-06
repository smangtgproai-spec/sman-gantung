import React, { useState, useEffect } from "react";
import { Folder, File as FileIcon, ExternalLink, RefreshCw, Trash2, LogOut } from "lucide-react";
import { initAuth, googleSignIn, getAccessToken, logout } from "../lib/auth";

export default function DriveIntegration() {
  const [needsAuth, setNeedsAuth] = useState(true);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initAuth(
      (user, token) => {
        setNeedsAuth(false);
        fetchFiles(token);
      },
      () => setNeedsAuth(true)
    );
  }, []);

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setNeedsAuth(false);
        fetchFiles(result.accessToken);
      }
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const fetchFiles = async (token?: string) => {
    let authToken = token;
    if (!authToken) {
      authToken = await getAccessToken() || "";
    }
    if (!authToken) return;

    setLoading(true);
    try {
      const gres = await fetch("https://www.googleapis.com/drive/v3/files?pageSize=20&fields=files(id,name,mimeType,webViewLink)&q=trashed=false", {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      const data = await gres.json();
      if (data.files) {
        setFiles(data.files);
      }
    } catch (err) {
      console.error("Failed to fetch files:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePreview = () => {
    alert("Operasi Destruktif: Sebagai simulasi, konfirmasi ini wajib sebelum menghapus berkas siswa.");
  };

  if (needsAuth) {
    return (
      <div className="space-y-6">
        <div>
          <h3 className="font-sans text-xs font-black uppercase text-blue-900 tracking-wider">
            Integrasi Penyimpanan Awan (Google Drive)
          </h3>
          <div className="h-[1px] w-full bg-slate-100 mt-2 mb-4" />
          <p className="text-xs text-slate-600 mb-6">
            Hubungkan akun Google Workspace Anda untuk mengakses dan mengelola dokumen sekolah, silabus, dan arsip lainnya secara langsung dari panel ini.
          </p>
          <button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="flex items-center space-x-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-xl shadow-sm font-sans text-sm font-medium transition cursor-pointer"
          >
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5 block">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
              <path fill="none" d="M0 0h48v48H0z"></path>
            </svg>
            <span>{isLoggingIn ? "Menghubungkan..." : "Sign in with Google"}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 pb-4">
        <div>
          <h3 className="font-sans text-xs font-black uppercase text-blue-900 tracking-wider">
            Arsip & Berkas Institusi (Google Drive)
          </h3>
          <p className="text-[11px] text-slate-500 mt-1">Mengakses dokumen penyimpanan awan yang terhubung secara resmi.</p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => fetchFiles()}
            className="flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition cursor-pointer text-[11px] font-bold"
            disabled={loading}
          >
            <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
            <span>Muat Ulang</span>
          </button>
          <button
            onClick={logout}
            className="flex items-center space-x-1.5 px-3 py-1.5 border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 rounded-lg transition cursor-pointer text-[11px] font-bold"
          >
            <LogOut size={12} />
            <span>Putus Akses Google</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden min-h-[300px]">
        {loading ? (
          <div className="flex items-center justify-center p-12 text-slate-400">
            <RefreshCw size={20} className="animate-spin" />
            <span className="ml-2 font-mono text-xs">Menyelaraskan data Drive...</span>
          </div>
        ) : files.length === 0 ? (
          <div className="text-center p-12">
            <Folder size={32} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-sans text-xs">Drive awan kosong. Tambahkan dokumen terlebih dahulu di antarmuka Google Drive Anda.</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {files.map((file) => {
              const isFolder = file.mimeType === "application/vnd.google-apps.folder";
              return (
                <li key={file.id} className="p-4 hover:bg-white transition flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                  <div className="flex items-center space-x-3 truncate">
                    <div className="w-8 h-8 rounded bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                      {isFolder ? <Folder size={14} /> : <FileIcon size={14} />}
                    </div>
                    <div className="truncate">
                      <span className="block font-sans text-xs font-semibold text-slate-800 truncate" title={file.name}>
                        {file.name}
                      </span>
                      <span className="font-mono text-[9px] text-slate-400 capitalize">
                        {isFolder ? "Direktori" : "Berkas Dokumen"}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={handleDeletePreview} className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition cursor-pointer" title="Hapus Berkas (Simulasi)">
                      <Trash2 size={13} />
                    </button>
                    {file.webViewLink && (
                      <a
                        href={file.webViewLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center space-x-1.5 px-3 py-1 text-[10px] font-bold tracking-wider uppercase bg-slate-900 hover:bg-slate-800 text-white rounded-lg transition"
                      >
                        <ExternalLink size={10} />
                        <span>Buka via Drive</span>
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
