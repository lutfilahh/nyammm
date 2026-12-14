import { useState } from "react";
import Lightbox from "./Lightbox";

/* ====== EDIT BAGIAN INI SAJA ====== */
const FIGMA = "N3c0ZsqkHc8SzHfVnrhy9S/254311020_Lutfilah-Ahmad_UI-UX-KIT";
const FIGMA_URL = `https://www.figma.com/design/${FIGMA}`;
const EMBED_URL = `https://embed.figma.com/design/${FIGMA}`;

// nodeId = id frame di Figma (klik kanan frame > Copy link, ambil angka setelah "node-id=", contoh "12-345").
// Jika diisi, website menampilkan frame itu LIVE dari Figma. Jika kosong, yang tampil gambar di "src".
const LANGKAH = [
  { id: "crazy8", judul: "Crazy 8's & Brainstorming", src: "crazy-8.webp", nodeId: "",
    isi: "Dari pertanyaan HMW, kami menuang ide secepat mungkin lalu memilih yang paling layak.",
    poin: ["Delapan ide dalam delapan menit", "Brainstorming di papan sticky note", "Seleksi lewat Prioritization Idea"] },
  { id: "flow", judul: "User Flow", src: "user-flow.webp", nodeId: "",
    isi: "Alur perpindahan antar layar disusun dari membuka aplikasi sampai pesanan diterima.",
    poin: ["Langkah pesan dibuat sesingkat mungkin", "Tidak ada jalan buntu atau berputar", "Menjadi peta untuk prototype"] },
  { id: "uikit", judul: "UI Kit & Design System", src: "ui-kit.webp", nodeId: "",
    isi: "Fondasi visual sebelum membuat layar, supaya semua halaman konsisten.",
    poin: ["Palet warna Primary, Neutral, Secondary, Accent", "Tipografi Lato dan Roboto", "Ikon dan komponen: tombol, search bar, bottom navbar"] },
];
/* ================================== */

export default function Concepts() {
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [gagal, setGagal] = useState({});
  const l = LANGKAH[idx];
  const gambar = `/images/${l.src}`;
  const figmaLink = `${FIGMA_URL}${l.nodeId ? `?node-id=${l.nodeId}` : ""}`;

  return (
    <section id="concepts" className="scroll-mt-24 bg-p-100/40 px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-heading text-4xl font-black text-a-800 md:text-5xl">Concepts</h2>
        <p className="mt-4 max-w-2xl leading-7 text-n-700">
          Dari ide menjadi rancangan: tiga langkah yang kami lalui sebelum prototype. Klik tiap langkah untuk melihat hasilnya langsung dari Figma.
        </p>

        {/* Bagan alur */}
        <ol style={{ "--n": LANGKAH.length }} className="mt-12 space-y-4 md:grid md:grid-cols-[repeat(var(--n),minmax(0,1fr))] md:space-y-0">
          {LANGKAH.map((s, i) => (
            <li key={s.id} className="relative">
              <button onClick={() => setIdx(i)} className="flex w-full items-center gap-4 text-left md:flex-col md:text-center">
                <span
                  className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-heading text-xl font-black ring-4 transition ${
                    i === idx ? "scale-110 bg-p-500 text-a-800 ring-p-100" : "bg-white text-n-700 ring-n-300 hover:ring-p-300"
                  }`}
                >
                  {i + 1}
                </span>
                <span className={`font-heading font-bold md:px-3 ${i === idx ? "text-a-800" : "text-n-700"}`}>{s.judul}</span>
              </button>
              {i < LANGKAH.length - 1 && (
                <>
                  <span className="absolute left-[27px] top-14 h-4 border-l-2 border-dashed border-a-800/30 md:hidden" />
                  <span className="absolute left-1/2 top-7 hidden h-0 w-full border-t-2 border-dashed border-a-800/30 md:block" />
                </>
              )}
            </li>
          ))}
        </ol>

        {/* Detail langkah */}
        <div className="mt-10 grid gap-8 rounded-3xl bg-white p-6 shadow-xl shadow-a-800/10 ring-1 ring-n-300 md:p-8 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="font-heading text-sm font-black text-a-800/70">Langkah {idx + 1} dari {LANGKAH.length}</p>
            <h3 className="mt-1 font-heading text-2xl font-black text-a-800">{l.judul}</h3>
            <p className="mt-3 leading-7 text-n-700">{l.isi}</p>
            <ul className="mt-4 space-y-2 text-sm text-n-700">
              {l.poin.map((p) => (
                <li key={p} className="flex gap-2"><span className="font-black text-a-500">✓</span>{p}</li>
              ))}
            </ul>
            <a href={figmaLink} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-p-500 px-6 py-2.5 text-sm font-bold text-a-800 transition hover:bg-p-300">
              Buka di Figma ↗
            </a>
          </div>

          <div key={l.id} className="overflow-hidden rounded-2xl bg-n-800 ring-1 ring-n-300">
            {l.nodeId ? (
              <iframe title={l.judul} src={`${EMBED_URL}?node-id=${l.nodeId}&embed-host=nyammm`} allowFullScreen className="h-[60vh] min-h-[360px] w-full" />
            ) : gagal[l.id] ? (
              <div className="flex h-full min-h-[240px] items-center justify-center p-6 text-center text-sm text-n-500">
                Gambar belum ada. Export dari Figma, simpan sebagai public/images/{l.src}
              </div>
            ) : (
              <div className="max-h-[60vh] overflow-auto">
                <img src={gambar} alt={l.judul} loading="lazy" onClick={() => setZoom(true)} onError={() => setGagal({ ...gagal, [l.id]: true })} className="w-full cursor-zoom-in" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="#prototype" className="inline-block rounded-full bg-a-800 px-7 py-3 text-sm font-bold text-p-500 transition hover:bg-n-800">Lanjut ke Prototype ↓</a>
        </div>
      </div>

      <Lightbox src={zoom ? gambar : null} alt={l.judul} onClose={() => setZoom(false)} />
    </section>
  );
}
