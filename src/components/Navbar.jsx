
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, ArrowUpRight, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "All Tiles", href: "/all-tiles" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const isLoggedIn = !!session?.user;

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await authClient.signOut();

      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e9e4da]">
      <nav className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 h-[82px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#8b7355] text-white flex items-center justify-center rounded-sm text-xl font-serif">
            T
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-[0.12em] text-[#292820]">
              TERRA
            </h1>
            <p className="text-[9px] tracking-[0.3em] text-[#8b7355]">
              TILE GALLERY
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#625e54] hover:text-[#a17c52] transition-colors"
            >
              {link.name}
            </Link>
          ))}

          {isLoggedIn && (
            <Link
              href="/my-profile"
              className="text-sm font-medium text-[#625e54] hover:text-[#a17c52] transition-colors"
            >
              My Profile
            </Link>
          )}
        </div>

        {/* Desktop Authentication */}
        <div className="hidden md:flex items-center gap-4">
          {!isPending && (
            isLoggedIn ? (
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="flex items-center gap-2 bg-[#292820] text-white px-6 py-3 text-sm hover:bg-[#8b7355] transition-colors disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Logout"}
                <LogOut size={16} />
              </button>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 bg-[#292820] text-white px-6 py-3 text-sm hover:bg-[#8b7355] transition-colors"
              >
                Login
                <ArrowUpRight size={16} />
              </Link>
            )
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#292820] p-2"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-[#faf9f6] border-t border-[#e9e4da] px-6 py-6 space-y-5">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-[#625e54] hover:text-[#a17c52]"
            >
              {link.name}
            </Link>
          ))}

          {isLoggedIn && (
            <Link
              href="/my-profile"
              onClick={() => setMenuOpen(false)}
              className="block text-sm font-medium text-[#625e54] hover:text-[#a17c52]"
            >
              My Profile
            </Link>
          )}

          {!isPending && (
            isLoggedIn ? (
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full flex items-center justify-center gap-2 bg-[#292820] text-white px-5 py-3 text-sm disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Logout"}
                <LogOut size={16} />
              </button>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#292820] text-white px-5 py-3 text-sm"
              >
                Login <ArrowUpRight size={16} />
              </Link>
            )
          )}
        </div>
      )}
    </header>
  );
}
