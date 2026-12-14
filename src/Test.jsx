import { useState } from "react";

const PENGUJI = [
  {
    nama: "Rafdy Zamil",
    info: "Mahasiswa, 21 tahun",
    foto: "penguji-1.webp",
    tabel: [
      { tugas: "Membuka App & Beranda", hasil: "ok", catatan: "Tampilan rapi & menarik" },
      { tugas: "Mencari & Memilih Menu", hasil: "ok", catatan: "Navigasi mudah dipahami." },
      { tugas: "Detail Pesanan & Checkout", hasil: "ok", catatan: "Informasi harga jelas." },
      { tugas: "Pantau Lokasi Driver", hasil: "ok", catatan: "Peta & rute mudah dibaca." },
    ],
    feedback: [
      { jenis: "Suka", teks: "Tampilan aplikasinya rapi, bersih, dan pemilihan warnanya menarik sehingga nyaman dilihat." },
      { jenis: "Saran", teks: "Di halaman Pantau Pesanan, bagian status dari Disiapkan ke Diantar sebaiknya diberi garis penghubung (progress bar) atau animasi perpindahan agar alur prosesnya lebih jelas terlihat." },
    ],
    kesimpulan:
      "Secara keseluruhan desain antarmuka sudah menarik dan mudah dipahami, namun visualisasi progres status pada halaman Pantau Pesanan perlu diperjelas dengan indikator garis atau transisi antar-tahap agar pengguna lebih mudah melacak posisi pesanan secara real-time.",
  },
];
/* ================================== */

const HASIL = {
  ok: { label: "Berhasil", ikon: "✓", kelas: "bg-p-100 text-a-800" },
  kendala: { label: "Ada kendala", ikon: "!", kelas: "bg-a-100 text-a-800" },
  gagal: { label: "Gagal", ikon: "✕", kelas: "bg-s-100 text-[#b81d15]" },
};

const WARNA_NOTE = { Suka: "bg-p-100", Saran: "bg-a-100" };

// Bingkai foto gaya polaroid; kalau foto belum ada, tampil inisial
function Foto({ src, nama }) {
  const [gagal, setGagal] = useState(false);
  return (
    <div className="relative mx-auto w-56 -rotate-2 rounded-3xl bg-white p-3 pb-12 shadow-xl shadow-a-800/15 ring-1 ring-n-300">
      <div className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2 rounded-sm bg-p-300/80 shadow-sm" />
      <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-p-100">
        {gagal ? (
          <div className="flex h-full items-center justify-center font-heading text-6xl font-black text-a-800/40">{nama[0]}</div>
        ) : (
          <img src={`/images/${src}`} alt={`Foto ${nama}`} loading="lazy" onError={() => setGagal(true)} className="h-full w-full object-cover" />
        )}
      </div>
    </div>
  );
}

export default function Test() {
  return (
    <section id="test" className="scroll-mt-24 bg-p-100/40 px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-4xl font-black text-a-800 md:text-5xl">Test</h2>
        <p className="mt-4 max-w-2xl leading-7 text-n-700">
          Prototype diuji langsung oleh pengguna. Ini hasil pengujiannya: tugas yang dicoba, tanggapan, dan kesimpulan dari penguji.
        </p>

        <div className="mt-12 space-y-10">
          {PENGUJI.map((p, n) => {
            const berhasil = p.tabel.filter((t) => t.hasil === "ok").length;
            return (
              <article key={p.nama} className="grid gap-10 rounded-3xl bg-white p-6 shadow-xl shadow-a-800/10 ring-1 ring-n-300 md:p-10 lg:grid-cols-[260px_1fr]">
                {/* Profil */}
                <div className="text-center">
                  <Foto src={p.foto} nama={p.nama} />
                  <h3 className="mt-8 font-heading text-2xl font-black text-a-800">{p.nama}</h3>
                  <p className="mt-2 inline-block rounded-full bg-p-100 px-4 py-1.5 text-sm font-bold text-a-800">{p.info}</p>
                  <p className="mt-4 text-sm text-n-700">{berhasil} dari {p.tabel.length} tugas berhasil</p>
                </div>

                <div className="min-w-0 space-y-10">
                  {/* Tabel pengujian */}
                  <div>
                    <h4 className="font-heading text-xl font-black text-a-800">Tabel pengujian</h4>
                    <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-n-300">
                      <table className="w-full min-w-[520px] bg-white text-left text-sm">
                        <thead className="bg-p-100 font-heading text-a-800">
                          <tr>
                            <th className="w-12 px-4 py-3">No</th>
                            <th className="px-4 py-3">Tugas</th>
                            <th className="px-4 py-3">Hasil</th>
                            <th className="px-4 py-3">Catatan</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-n-300">
                          {p.tabel.map((t, i) => {
                            const h = HASIL[t.hasil];
                            return (
                              <tr key={t.tugas}>
                                <td className="px-4 py-3 font-bold text-a-800">{i + 1}</td>
                                <td className="px-4 py-3 text-n-800">{t.tugas}</td>
                                <td className="px-4 py-3">
                                  <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${h.kelas}`}>
                                    {h.ikon} {h.label}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-n-700">{t.catatan}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Feedback pengguna */}
                  <div>
                    <h4 className="font-heading text-xl font-black text-a-800">Feedback pengguna</h4>
                    <div className="mt-5 grid gap-5 sm:grid-cols-2">
                      {p.feedback.map((f, i) => (
                        <div key={f.teks} className={`relative rounded-2xl p-5 pt-7 shadow-md ring-1 ring-a-800/10 ${WARNA_NOTE[f.jenis] ?? "bg-n-100"} ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
                          <div className="absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 rounded-sm bg-white/80 shadow-sm" />
                          <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-bold text-a-800">{f.jenis}</span>
                          <p className="mt-3 text-sm leading-6 text-n-800">“{f.teks}”</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Kesimpulan */}
                  <div className="rounded-2xl bg-p-500 p-6 shadow-lg shadow-p-500/30 md:p-8">
                    <p className="font-heading text-sm font-black text-a-800/70">Kesimpulan penguji</p>
                    <p className="mt-2 font-heading text-lg font-bold leading-snug text-a-800 md:text-xl">{p.kesimpulan}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
