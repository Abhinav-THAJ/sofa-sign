import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#050505] border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xl font-bold tracking-widest text-white">
          AISHWARYA.
        </div>
        <div className="flex gap-8 text-sm text-white/50">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/overview" className="hover:text-white transition-colors">Overview</Link>
          <Link href="/craftsmanship" className="hover:text-white transition-colors">Craftsmanship</Link>
          <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
          <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
        </div>
        <div className="text-sm text-white/30 text-right">
          © {new Date().getFullYear()} Pixiewebs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
