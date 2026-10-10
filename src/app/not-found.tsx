import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-cyan-400 mb-4 font-mono">404</h1>
      <h2 className="text-2xl font-semibold text-slate-100 mb-3">Halaman Tidak Ditemukan</h2>
      <p className="text-slate-400 max-w-md mb-8">
        Halaman yang Anda tuju mungkin telah dipindahkan, dihapus, atau tautan tidak valid.
      </p>
      <Link
        href="/"
        className="px-6 py-2.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 transition-colors font-medium text-sm"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
