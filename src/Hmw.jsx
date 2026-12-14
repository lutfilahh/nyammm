import { useState } from "react";

/* ====== EDIT BAGIAN INI SAJA ====== */
// Pertanyaan HMW diambil dari vision statement di tiap papan ide
const HMW = [
  { n: 1, tag: "Beranda", src: "hmw-1.webp",
    q: "How might we menyederhanakan tampilan beranda aplikasi agar tidak terasa padat (cluttered) dan mempermudah pengguna mencari makanan dengan cepat?" },
  { n: 2, tag: "Pelacakan", src: "hmw-2.webp",
    q: "How might we meningkatkan transparansi pelacakan posisi driver dan status pesanan secara real-time sejak dari awal pemesanan hingga makanan diterima?" },
  { n: 3, tag: "Estimasi & katalog", src: "hmw-3.webp",
    q: "How might we memberikan kepastian estimasi waktu penyiapan makanan serta katalog visual yang praktis untuk transaksi warung/pedagang lokal?" },
  { n: 4, tag: "Voucher & bayar", src: "hmw-4.webp",
    q: "How might we mempermudah alur klaim voucher promo, fleksibilitas pembayaran, serta penyederhanaan ulasan pasca-transaksi?" },
  { n: 5, tag: "Komunikasi", src: "hmw-5.webp",
    q: "How might we meningkatkan kualitas komunikasi antara pengguna dan driver serta membangun rasa aman dan percaya selama proses pengantaran makanan?" },
  { n: 6, tag: "Anggaran & re-order", src: "hmw-6.webp",
    q: "How might we membantu pengguna mengontrol anggaran belanja makanan mereka serta mempermudah proses pemesanan ulang (re-order) menu favorit secara praktis?" },
  { n: 7, tag: "Harga & promo", src: "hmw-7.webp",
    q: "How might we menonjolkan besaran potongan harga secara transparan dan meyakinkan pengguna bahwa aplikasi kita memberikan nilai/harga terbaik dibandingkan aplikasi kompetitor?" },
];

const PRIORITAS = "prioritization-idea.webp";
/* ================================== */

const TINTS = ["bg-p-100", "bg-a-100", "bg-s-100", "bg-n-100", "bg-p-100", "bg-a-100"];
const TILTS = ["-rotate-1", "rotate-1", "-rotate-1", "rotate-1", "-rotate-1", "rotate-1"];

export default function Hmw() {
  const [zoom, setZoom] = useState(null); // { src, alt }
  const open = (src, alt) => setZoom({ src: `/images/${src}`, alt });
  const [fokus, ...lainnya] = HMW;

  return (
    <section id="hmw" className="scroll-mt-24 bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-4xl font-black text-a-800 md:text-5xl">How Might You</h2>
        <p className="mt-4 max-w-2xl leading-7 text-n-700">
          Temuan riset kami ubah menjadi tujuh pertanyaan <b className="text-a-800">How Might We</b>. Tiap pertanyaan lalu dibrainstorm di papan sticky note untuk mencari ide solusi. Klik kartu untuk melihat papan idenya.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* HMW 1: fokus utama */}
          <button
            onClick={() => open(fokus.src, `Papan ide HMW ${fokus.n}`)}
            className="group rounded-3xl bg-p-500 p-8 text-left shadow-xl shadow-p-500/30 transition hover:-translate-y-1 sm:col-span-2 lg:col-span-3 md:p-10"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-heading text-sm font-black text-a-800">HMW {fokus.n}</span>
              <span className="rounded-full bg-a-800 px-3 py-1 text-xs font-bold text-p-500">Fokus utama</span>
              <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-bold text-a-800">{fokus.tag}</span>
            </div>
            <p className="mt-4 max-w-3xl font-heading text-xl font-bold leading-snug text-a-800 md:text-3xl">{fokus.q}</p>
            <span className="mt-5 inline-block text-sm font-bold text-a-800 underline underline-offset-4 group-hover:text-n-800">Lihat papan ide →</span>
          </button>

          {/* HMW 2–7 */}
          {lainnya.map((h, i) => (
            <button
              key={h.n}
              onClick={() => open(h.src, `Papan ide HMW ${h.n}`)}
              className={`group relative rounded-2xl p-6 pt-8 text-left shadow-md ring-1 ring-a-800/10 transition hover:rotate-0 hover:scale-[1.03] ${TINTS[i]} ${TILTS[i]}`}
            >
              <div className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-sm bg-white/80 shadow-sm" />
              <div className="flex items-center gap-2">
                <span className="font-heading text-sm font-black text-a-800">HMW {h.n}</span>
                <span className="rounded-full bg-white/70 px-2.5 py-0.5 text-xs font-bold text-a-800">{h.tag}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-n-800">{h.q}</p>
              <span className="mt-4 inline-block text-xs font-bold text-a-800 group-hover:underline">Lihat papan ide →</span>
            </button>
          ))}
        </div>

        {/* Prioritas */}
        <div className="mt-16 grid items-center gap-8 rounded-3xl bg-p-100/50 p-6 ring-1 ring-a-800/10 md:grid-cols-[320px_1fr] md:p-8">
          <button onClick={() => open(PRIORITAS, "Prioritization Idea")} className="overflow-hidden rounded-2xl bg-white p-2 shadow-lg ring-1 ring-n-300 transition hover:scale-[1.02]">
            <img src={`/images/${PRIORITAS}`} alt="Prioritization Idea" loading="lazy" className="w-full cursor-zoom-in rounded-xl" />
          </button>
          <div>
            <h3 className="font-heading text-2xl font-black text-a-800">Memilih ide yang paling layak</h3>
            <p className="mt-3 leading-7 text-n-700">
              Semua ide dari tujuh HMW dipetakan berdasarkan <b className="text-a-800">impact</b> dan <b className="text-a-800">effort</b>, supaya kami tahu mana yang dikerjakan lebih dulu di prototype.
            </p>
            <a href="#prototype" className="mt-6 inline-block rounded-full bg-a-800 px-6 py-2.5 text-sm font-bold text-p-500 transition hover:bg-n-800">
              Lanjut ke Prototype ↓
            </a>
          </div>
        </div>
      </div>

      {/* Zoom */}
      {zoom && (
        <div onClick={() => setZoom(null)} className="fixed inset-0 z-50 cursor-zoom-out overflow-auto bg-black/85 p-4">
          <a
            href={zoom.src}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="fixed right-4 top-4 z-10 rounded-full bg-p-500 px-4 py-2 text-sm font-bold text-a-800"
          >
            Buka ukuran penuh ↗
          </a>
          <img src={zoom.src} alt={zoom.alt} className="mx-auto mt-10 max-w-none rounded-lg bg-white md:max-w-full" style={{ width: "min(1600px, 180%)" }} />
        </div>
      )}
    </section>
  );
}