import { useState } from "react";

const NAMA = "Nyammm";

export default function Navbar({ menu: MENU, active }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== HEADER ===== */}
      <header className="fixed inset-x-0 top-4 z-40 px-4 md:px-10">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full bg-white/90 px-4 shadow-lg shadow-a-800/5 ring-1 ring-n-300 backdrop-blur-md">
          <a href="#beranda" className="flex items-center gap-2 pl-5">
            <img src="/logo.svg" alt={NAMA} className="h-9 w-auto" />
          </a>

          <ul className="hidden items-center gap-7 pr-5 md:flex">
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
          </ul>
        )}
      </header>
    </>
  );
}
