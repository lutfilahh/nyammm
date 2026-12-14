import { useState } from "react";

/* ====== EDIT BAGIAN INI SAJA ====== */
const EMBED_SRC =
  "https://embed.figma.com/proto/N3c0ZsqkHc8SzHfVnrhy9S/NYAMMM_254311020_Lutfilah-Ahmad?node-id=203-842&starting-point-node-id=203-842&page-id=0%3A1&scaling=scale-down&content-scaling=fixed&embed-host=share";

const ALUR = [
  { label: "Alur utama", node: "203-842" },
  // { label: "Lacak pesanan", node: "12-345" },
];
/* ================================== */

function getEmbedUrl(node) {
  const url = new URL(EMBED_SRC);
  if (node) {
    url.searchParams.set("node-id", node);
    url.searchParams.set("starting-point-node-id", node);
  }
  return url.toString();
}

function getFigmaLink(node) {
  const url = new URL(EMBED_SRC.replace("embed.figma.com", "www.figma.com"));
  url.searchParams.delete("embed-host");
  if (node) {
    url.searchParams.set("node-id", node);
    url.searchParams.set("starting-point-node-id", node);
  }
  return url.toString();
}

export default function Prototype() {
  const [alur, setAlur] = useState(0);
  const [ulang, setUlang] = useState(0);
  const a = ALUR[alur];

  return (
    <section id="prototype" className="scroll-mt-24 bg-white px-5 py-16 md:px-10">
      <div className="mx-auto max-w-5xl text-center">
        {/* Header & Deskripsi terpusat */}
        <h2 className="font-heading text-4xl font-black text-a-800 md:text-5xl">
          Prototype
        </h2>
        <div className="mx-auto mt-3 h-1.5 w-16 rounded-full bg-p-500" />

        <p className="mx-auto mt-5 max-w-2xl leading-7 text-n-700">
          "Implementasi user flow dan UI Kit Nyammm dalam bentuk prototype interaktif. Dirancang untuk menjawab kebutuhan utama pengguna lewat tata letak beranda yang bersih, visual menu beresolusi tinggi, alur transaksi tanpa hambatan, serta pemantauan estimasi dan status pengantaran yang transparan."
        </p>

        {/* Tombol Pilihan Alur & Aksi */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {ALUR.length > 1 &&
            ALUR.map((x, i) => (
              <button
                key={x.label}
                onClick={() => {
                  setAlur(i);
                  setUlang(ulang + 1);
                }}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  alur === i
                    ? "bg-p-500 text-a-800 shadow-md"
                    : "bg-p-100/60 text-n-700 ring-1 ring-n-300 hover:bg-p-100"
                }`}
              >
                {x.label}
              </button>
            ))}

          <button
            onClick={() => setUlang(ulang + 1)}
            className="rounded-full bg-p-500 px-6 py-2.5 text-sm font-bold text-a-800 transition hover:bg-p-300"
          >
            ↺ Mulai ulang
          </button>
          <a
            href={getFigmaLink(a.node)}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-a-800 ring-1 ring-a-800/20 transition hover:bg-p-100/50"
          >
            Buka di Figma ↗
          </a>
        </div>

        {/* Showcase Embed Figma Penuh seperti referensi */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-n-200 bg-white shadow-xl">
          <iframe
            key={`${alur}-${ulang}`}
            title={`Prototype Nyammm: ${a.label}`}
            src={getEmbedUrl(a.node)}
            allowFullScreen
            className="block h-[560px] w-full border-0 sm:h-[640px]"
          />
        </div>

        <p className="mt-3 text-xs text-n-500">
          Klik bagian layar seperti di aplikasi sungguhan. Kalau prototype tidak muncul, buka lewat tombol <strong>Buka di Figma</strong> di atas.
        </p>
      </div>
    </section>
  );
}