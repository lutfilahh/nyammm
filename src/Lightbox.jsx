// Pop-up perbesar gambar (dipakai Research, Hmw, dan Concepts)
export default function Lightbox({ src, alt, onClose }) {
  if (!src) return null;
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 cursor-zoom-out overflow-auto bg-black/85 p-4">
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="fixed right-4 top-4 z-10 rounded-full bg-p-500 px-4 py-2 text-sm font-bold text-a-800"
      >
        Buka ukuran penuh ↗
      </a>
      <img src={src} alt={alt} className="mx-auto mt-10 max-w-none rounded-lg bg-n-800 md:max-w-full" style={{ width: "min(1600px, 180%)" }} />
    </div>
  );
}
