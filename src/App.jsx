import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Beranda from "./Beranda";
import Research from "./Research";
import Hmw from "./Hmw";
import Concepts from "./Concepts";
import Prototype from "./Prototype";

// Menambah halaman baru = cukup ubah SATU baris di daftar ini.
// - Component kosong  : halaman masih berupa placeholder
// - inMenu: false     : tampil di halaman, tapi tidak ada di navbar
const SECTIONS = [
  { id: "beranda", label: "Beranda", Component: Beranda },
  { id: "research", label: "Research", Component: Research },
  { id: "hmw", label: "How Might You", Component: Hmw, inMenu: false },
  { id: "concepts", label: "Concepts", Component: Concepts },
  { id: "prototype", label: "Prototype", Component: Prototype },
  { id: "test", label: "Test" },
  { id: "creator", label: "Creator" },
];

const MENU = SECTIONS.filter((s) => s.inMenu !== false).map((s) => [s.id, s.label]);

export default function App() {
  const [active, setActive] = useState("beranda");

  // Tandai menu navbar sesuai bagian yang sedang terlihat saat scroll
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
      <Navbar menu={MENU} active={active} />
      <main>
        {SECTIONS.map(({ id, label, Component }, i) =>
          Component ? (
            <Component key={id} />
          ) : (
            <section
              key={id}
              id={id}
              className={`flex min-h-screen scroll-mt-24 items-center justify-center font-heading text-4xl font-black text-a-800/30 ${
                i % 2 ? "bg-white" : "bg-p-100/40"
              }`}
            >
              {label}
            </section>
          )
        )}
      </main>
    </div>
  );
}
