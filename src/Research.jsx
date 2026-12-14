import { useState } from "react";

/* ====== EDIT BAGIAN INI SAJA ====== */
const NARASUMBER = [
  { nama: "Fabio Giantlocca", info: "23 tahun, pegawai warung soto", warna: "#a5d8ff",
    butuh: "Makanan cepat dan hemat, terutama saat ada diskon atau voucher.",
    keluh: "Peta pelacakan driver kurang transparan dan aplikasi sering loading lama." },
  { nama: "Nabil Sunu", info: "20 tahun, mahasiswa & jaga stand kebab", warna: "#f5a0e1",
    butuh: "Memesan cepat dan to-the-point tanpa banyak langkah.",
    keluh: "Beranda terlalu ramai dan foto menu sering kurang jelas." },
  { nama: "Bapak Arif Cahyono", info: "44 tahun, pedagang", warna: "#8ff0b8",
    butuh: "Pesan praktis dengan estimasi waktu jelas dan tanpa biaya tambahan.",
    keluh: "Status pesanan sulit dipantau, jadi harus bolak-balik mengecek." },
];

const HASIL = [
  { id: "observation", label: "Observation", src: "observation.webp",
    desc: "Catatan hasil wawancara dan pengamatan, dikelompokkan per narasumber." },
  { id: "competitive", label: "Competitive Analysis", src: "competitive-analysis.webp",
    desc: "Perbandingan GoFood, AGP Food, dan GrabFood dari produk, layanan, harga, kualitas, keunggulan, dan kelemahan." },
  { id: "persona", label: "User Persona", src: "user-persona.webp",
    desc: "Profil tiga pengguna: tujuan, kendala, serta hal yang mereka suka dan tidak suka." },
  { id: "journey", label: "User Journey Map", src: "user-journey-map.webp", lebar: 1100,
    desc: "Perjalanan tiap narasumber dari Awareness sampai After Use: aktivitas, emosi, pain point, dan peluang solusi." },
  { id: "affinity", label: "Affinity Diagram", src: "affinity-diagram.webp",
    desc: "Hasil wawancara dikelompokkan untuk menemukan pola kebutuhan yang sama." },
  { id: "define", label: "Define: Problem Statement", src: "define-problem-statement.webp",
    desc: "Insight dan main problem dari observasi ketiga pengguna." },
];

const MAIN_PROBLEM =
  "Pengguna memerlukan tampilan beranda yang rapi dan terorganisir serta foto menu berkualitas tinggi agar proses mencari makanan lebih cepat dan tidak bikin pusing.";
/* ================================== */

export default function Research() {
  const [tab, setTab] = useState(0);
  const [zoom, setZoom] = useState(false);
  const h = HASIL[tab];
  const url = `/images/${h.src}`;

  return (
    <section id="research" className="scroll-mt-24 bg-p-100/40 px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-4xl font-black text-a-800 md:text-5xl">Research</h2>
        <p className="mt-4 max-w-2xl leading-7 text-n-700">
          Sebelum menggambar satu layar pun, kami mendengarkan dulu. Kami mewawancarai dan mengamati tiga orang yang sehari-hari memesan makanan lewat aplikasi.
        </p>

        {/* Narasumber */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {NARASUMBER.map((p) => (
            <article key={p.nama} className="rounded-3xl bg-white p-6 shadow-lg shadow-a-800/5 ring-1 ring-n-300">
              <div className="h-2 w-16 rounded-full" style={{ background: p.warna }} />
              <h3 className="mt-4 font-heading text-xl font-black text-a-800">{p.nama}</h3>
              <p className="text-sm text-n-500">{p.info}</p>
              <dl className="mt-5 space-y-4 text-sm leading-6">
                <div>
                  <dt className="font-heading font-bold text-a-800">Yang dibutuhkan</dt>
                  <dd className="text-n-700">{p.butuh}</dd>
                </div>
                <div>
                  <dt className="font-heading font-bold text-a-800">Yang dikeluhkan</dt>
                  <dd className="text-n-700">{p.keluh}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* Hasil riset (tab) */}
        <div className="mt-16">
          <h3 className="font-heading text-2xl font-black text-a-800">Hasil riset</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {HASIL.map((x, i) => (
              <button
                key={x.id}
                onClick={() => setTab(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  tab === i ? "bg-p-500 text-a-800 shadow-md" : "bg-white text-n-700 ring-1 ring-n-300 hover:bg-p-100"
                }`}
              >
                {x.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-3xl bg-white p-3 shadow-xl shadow-a-800/10 ring-1 ring-n-300">
            <div className="max-h-[70vh] overflow-auto rounded-2xl bg-n-100">
              <img
                key={h.id}
                src={url}
                alt={h.label}
                loading="lazy"
                onClick={() => setZoom(true)}
                className="w-full cursor-zoom-in"
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="max-w-xl text-n-700">{h.desc}</p>
            <a href={url} target="_blank" rel="noreferrer" className="font-bold text-a-800 underline underline-offset-4 hover:text-a-500">
              Buka ukuran penuh ↗
            </a>
          </div>
        </div>

        {/* Main problem */}
        <div className="relative mx-auto mt-20 max-w-3xl -rotate-1 rounded-2xl bg-p-500 p-8 shadow-xl shadow-a-800/20 md:p-10">
          <div className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 rounded-sm bg-white/70 shadow-sm" />
          <p className="font-heading text-sm font-black text-a-800/70">Main Problem</p>
          <p className="mt-3 font-heading text-xl font-bold leading-snug text-a-800 md:text-2xl">“{MAIN_PROBLEM}”</p>
        </div>
      </div>

      {/* Zoom */}
      {zoom && (
        <div onClick={() => setZoom(false)} className="fixed inset-0 z-50 cursor-zoom-out overflow-auto bg-black/85 p-4">
          <img src={url} alt={h.label} className="mx-auto max-w-none rounded-lg bg-white md:max-w-full" style={{ width: "min(1600px, 180%)" }} />
        </div>
      )}
    </section>
  );
}