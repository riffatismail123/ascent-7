import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-sky-400">
        Riffat-AI Solutions
      </h1>

      <div className="space-x-6">
        <Link
          href="/"
          className="hover:text-sky-400 transition"
        >
          Products
        </Link>
        <Link
          href="/services"
          className="hover:text-sky-400 transition"
        >
          Services
        </Link>
      </div>
    </nav>
  );
}
