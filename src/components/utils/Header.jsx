import React from "react";
import { Mail, Search, Menu } from "lucide-react";

export default function Header() {
  return (
    <header className="w-full sticky top-2 z-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-4 lg:px-6">
        <nav
          className="flex items-center justify-between h-[100px] px-[74px] pr-[73.248px] py-[31px] rounded-[200px] border border-black bg-white/20 shadow-[0_0_10px_rgba(0,0,0,0.32)]"
          aria-label="Primary"
        >
          {/* Left: Brand */}
          <a href="/" className="flex items-center gap-2 shrink-0" aria-label="Hitam Edgelabs Home">
            <span className="grid place-items-center size-8 rounded-md bg-gradient-to-br from-emerald-500 to-yellow-400 text-white shadow">
              <span className="block size-3 rotate-45 border-2 border-white" />
            </span>
            <span className="text-xl sm:text-2xl font-semibold tracking-tight">
              <span className="text-emerald-600">Hitam</span>
              <span className="text-gray-900">Edge</span>
              <span className="text-yellow-500">labs</span>
            </span>
          </a>

          {/* Center: Nav links (desktop) */}
          <ul className="hidden md:flex items-center gap-10 lg:gap-16 text-[15px] lg:text-lg font-medium text-gray-900">
            {[
              { label: "What we do", href: "#what-we-do" },
              { label: "Who we are", href: "#who-we-are" },
              { label: "Resources", href: "#resources" },
              { label: "Company", href: "#company" },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="relative outline-none transition"
                >
                  <span className="hover:opacity-90">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href="mailto:info@hitamedgelabs.com"
              className="hidden md:inline-flex p-2 rounded-xl hover:bg-black/5 transition"
              aria-label="Email"
            >
              <Mail className="size-5" />
            </a>
            <button
              type="button"
              aria-label="Search"
              className="hidden md:inline-flex p-2 rounded-xl hover:bg-black/5 transition"
            >
              <Search className="size-5" />
            </button>

            <button
              type="button"
              className="inline-flex md:hidden p-2 rounded-xl hover:bg-black/5 transition"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
