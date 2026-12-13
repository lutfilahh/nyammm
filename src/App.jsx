import { useEffect, useState } from "react";

const NAMA = "Nyammm";

const INFO = [
  { icon: "clock", label: "Timeline", value: "4 Weeks" },
  { icon: "figma", label: "Tools", value: "Figma" },
];

const HERO_SCREENS = ["screen-1.png", "screen-2.png"];

const PAIN_POINTS = [
  { text: "Beranda terlalu ramai", emoji: "😵‍💫", bg: "bg-p-100", rotate: "-rotate-2" },
  { text: "Visual menu kurang meyakinkan", emoji: "🖼️", bg: "bg-a-100", rotate: "rotate-1" },
  { text: "Alur pesan terlalu panjang", emoji: "⏳", bg: "bg-s-100", rotate: "-rotate-1" },
];

const GOALS = [
  { icon: "layout", t: "Beranda Rapi", d: "Tampilan terorganisir dengan foto berkualitas, cari makanan jadi gampang!" },
  { icon: "bolt", t: "Pesan Cepat", d: "Alur langsung ke tujuan, bayar praktis dalam beberapa klik." },
  { icon: "pin", t: "Pantau Pesanan", d: "Status driver & pesanan transparan dari dapur sampai depan pintu!" },
];
/* ================================== */

const MENU = [
  ["beranda", "Beranda"],
  ["empathize", "Empathize"],
  ["ideate", "Ideate"],
  ["prototype", "Prototype"],
  ["test", "Test"],
  ["creator", "Creator"],
];

const PATHS = {
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  figma: <><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" /><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" /><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" /><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" /><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" /></>,
  bolt: <path d="M13 2 3 14h9l-1 8 10-12h-9z" />,
  layout: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
};

function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {PATHS[name]}
    </svg>
  );
}

// Komponen Mockup HP untuk Prototype
function PhoneMockup({ src, index, className = "" }) {
  const [setErr] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-[34px] border-[6px] border-n-800 bg-white shadow-2xl ${className}`}>
      <div className="aspect-[9/19.5] w-full bg-p-100/50">
        <img
            src={`/images/${src}`}
            alt={`Tampilan aplikasi ${index + 1}`}
            onError={() => setErr(true)}
            className="h-full w-full object-cover"
          />
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    MENU.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-n-100 text-n-800 selection:bg-p-500 selection:text-a-800">
      {/* ===== HEADER ===== */}
      <header className="fixed inset-x-0 top-4 z-40 px-4 md:px-10">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full bg-white/90 px-4 shadow-lg shadow-a-800/5 ring-1 ring-n-300 backdrop-blur-md">
          <a href="#beranda" className="flex items-center gap-2 pl-2">
            {/* Menggunakan logo.svg jika tersedia, atau fallback teks Nyammm bergaya sticker */}
            <img
              src="/logo.svg"
              alt={NAMA}
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextSibling.style.display = "inline-block";
              }}
              className="h-9 w-auto"
            />
            <span
              style={{ display: "none" }}
              className="rounded-xl bg-a-800 px-3 py-1 font-heading text-xl font-black tracking-tight text-p-500 shadow-sm"
            >
              {NAMA}
            </span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {MENU.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`relative py-1 text-sm font-medium transition ${
                    active === id
                      ? "font-bold text-a-800 after:absolute after:inset-x-0 after:-bottom-1 after:h-1 after:rounded-full after:bg-p-500"
                      : "text-n-700 hover:text-a-800"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#creator"
            className="hidden rounded-full bg-p-500 px-6 py-2.5 text-sm font-bold text-a-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-p-300 md:inline-block"
          >
            Contact Me
          </a>

          <button
            onClick={() => setOpen(!open)}
            className="mr-1 flex h-10 w-10 items-center justify-center rounded-full bg-p-100 text-lg font-bold text-a-800 md:hidden"
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </nav>

        {open && (
          <ul className="mx-auto mt-2 max-w-6xl rounded-3xl bg-white p-3 shadow-xl ring-1 ring-n-300 md:hidden">
            {MENU.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-2xl px-4 py-3 font-medium ${
                    active === id ? "bg-p-100 font-bold text-a-800" : "text-n-700"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="p-1 pt-2">
              <a
                href="#creator"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-p-500 py-3 text-center font-bold text-a-800"
              >
                Contact Me
              </a>
            </li>
          </ul>
        )}
      </header>

      <main>
        {/* ===== BERANDA 1: HERO CERIA ===== */}
        <section
          id="beranda"
          className="relative scroll-mt-24 overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-25"
          style={{
            background: "linear-gradient(180deg, #FFF8DC 0%, #FFF0B3 65%, #FFFFFF 100%)",
          }}
        >
          {/* Dekorasi lingkaran lembut di background */}
          <div className="pointer-events-none absolute -left-20 top-24 h-72 w-72 rounded-full bg-p-300/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-a-500/15 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
            {/* Kolom Kiri: Logo, Judul & CTA */}
            <div className="text-center lg:col-span-6 lg:text-left">
              <img
                src="/logo.svg"
                alt="Nyammm Logo"
                onError={(e) => (e.currentTarget.style.display = "none")}
                className="mx-auto w-56 drop-shadow-md md:w-72 lg:mx-0"
              />

              <h1 className="mt-5 font-heading text-4xl font-black leading-tight text-a-800 md:text-5xl lg:text-[52px]">
                Pesan Makanan Jadi Lebih Praktis!
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-n-700 md:text-lg lg:mx-0">
                Beranda rapi, foto menu menggugah selera, dan alur pesan langsung ke tujuan tanpa ribet.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3.5 lg:justify-start">
                <a
                  href="#prototype"
                  className="inline-flex items-center gap-2 rounded-full bg-p-500 px-7 py-3.5 font-heading text-sm font-black text-a-800 shadow-md shadow-p-500/30 transition hover:-translate-y-0.5 hover:bg-p-300"
                >
                  Coba Prototype 🚀
                </a>
                <a
                  href="#empathize"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-heading text-sm font-bold text-a-800 shadow-sm ring-1 ring-a-800/15 transition hover:-translate-y-0.5 hover:bg-p-100/50"
                >
                  Lihat Proses Desain 🎨
                </a>
              </div>
            </div>

            {/* Kolom Kanan: Badge Info + 2 Mockup HP */}
            <div className="relative flex flex-col items-center lg:col-span-6">
              {/* Badge Timeline & Tools melayang */}
              <div className="mb-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-full border-2 border-dashed border-a-800/30 bg-p-100/90 px-5 py-2 text-xs font-bold text-a-800 shadow-sm sm:text-sm lg:self-end">
                {INFO.map((item, idx) => (
                  <span key={item.label} className="inline-flex items-center gap-1.5">
                    <Icon name={item.icon} className="h-4 w-4 text-a-800" />
                    <span>{item.value}</span>
                    {idx < INFO.length - 1 && <span className="ml-1.5 text-a-800/40">•</span>}
                  </span>
                ))}
              </div>

              {/* Dua HP bersandingan */}
              <div className="relative flex items-center justify-center">
                {/* HP Utama (Depan) */}
                <PhoneMockup
                  src={HERO_SCREENS[0]}
                  index={0}
                  className="z-20 w-52 sm:w-50"
                />

                {/* HP Kedua (Agak miring di belakang kanan) */}
                <PhoneMockup
                  src={HERO_SCREENS[1]}
                  index={1}
                  className="z-10 -ml-8 mt-10 w-44 rotate-6 opacity-95 sm:w-45"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===== BERANDA 2 ===== */}
        <section className="bg-white px-5 py-24 md:px-10">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
            {/* Kolom Kiri: Teks & Sticky Notes Pain Points */}
            <div className="lg:col-span-7">
              <h2 className="font-heading text-4xl font-black text-a-500 md:text-5xl">
                Why <span className="text-a-800">Nyammm?</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-n-700">
                Aplikasi pesan makan seharusnya mempermudah, bukan menambah beban pikiran. Lewat sesi wawancara dan observasi bersama tiga pengguna, kami menemukan tiga hambatan utama yang merusak pengalaman mereka:
              </p>

              {/* Kartu Sticky Notes */}
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {PAIN_POINTS.map((item) => (
                  <div
                    key={item.text}
                    className={`relative rounded-2xl ${item.bg} ${item.rotate} p-5 shadow-md transition hover:rotate-0 hover:scale-105`}
                  >
                    {/* Efek selotip kecil di atas sticky note */}
                    <div className="mx-auto -mt-7 mb-3 h-3 w-12 rounded-sm bg-white/70 shadow-xs" />
                    <p className="text-center font-heading text-base font-bold leading-snug text-a-800">
                      {item.text} <span className="ml-1">{item.emoji}</span>
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm leading-7 text-n-700 md:text-base">
                Coba intip nota di samping—di sanalah tiga <b className="text-a-800">prinsip desain</b> yang kami racik untuk membereskan semua masalah tadi.
              </p>
            </div>

            {/* Kolom Kanan: Nota Design Goals */}
            <div className="mx-auto w-full max-w-md lg:col-span-5 lg:rotate-2">
              <div className="rounded-t-2xl border-x border-t border-a-800/10 bg-p-100/70 px-7 pt-8 text-n-800 shadow-xl shadow-a-800/10">
                <div className="text-center">
                  <p className="font-heading text-2xl font-black text-a-800">Nota Design Goals</p>
                  <p className="mt-1 text-xs font-medium text-n-700">Ringkasan Solusi UX Nyammm</p>
                </div>

                <ul className="mt-6 divide-y divide-dashed divide-a-800/20 border-y-2 border-dashed border-a-800/25">
                  {GOALS.map((g) => (
                    <li key={g.t} className="flex items-start gap-3.5 py-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-p-500 text-a-800 shadow-xs">
                        <Icon name={g.icon} className="h-5 w-5" />
                      </span>
                      <div className="flex-1">
                        <p className="font-heading text-base font-black text-a-800">{g.t}</p>
                        <p className="mt-1 text-xs leading-5 text-n-700">{g.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between py-4 font-heading text-sm font-black text-a-800">
                  <span>Total Design Goals</span>
                  <span className="rounded-full bg-p-500 px-3 py-0.5 text-xs">{GOALS.length}</span>
                </div>
                <p className="pb-6 text-center text-xs font-medium text-n-700">
                  Terima kasih sudah mampir ke Nyammm! ❤️
                </p>
              </div>

              {/* Tepi nota bergerigi */}
              <div
                className="h-3.5 bg-repeat-x drop-shadow-sm"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='14'%3E%3Cpath d='M0 0h28L14 14z' fill='%23fff5cc'/%3E%3C/svg%3E\")",
                }}
              />
            </div>
          </div>
        </section>

        {/* ===== BAGIAN SEMENTARA (diisi di tahap berikutnya) ===== */}
        {MENU.slice(1).map(([id, label], i) => (
          <section
            key={id}
            id={id}
            className={`flex min-h-screen scroll-mt-24 items-center justify-center font-heading text-4xl font-black text-a-800/30 ${
              i % 2 ? "bg-white" : "bg-p-100/40"
            }`}
          >
            {label}
          </section>
        ))}
      </main>
    </div>
  );
}