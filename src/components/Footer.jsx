
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#292820] text-[#faf9f6] mt-auto">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#8b7355] flex items-center justify-center text-xl font-serif">
                T
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-[0.12em]">
                  TERRA
                </h2>
                <p className="text-[9px] tracking-[0.3em] text-[#bba78d]">
                  TILE GALLERY
                </p>
              </div>
            </Link>

            <p className="text-sm text-[#c5c0b5] leading-7 max-w-xs">
              Discover beautiful tiles, timeless textures, and
              inspiring designs for your dream spaces.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm tracking-[0.2em] uppercase mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-sm text-[#c5c0b5]">
              <Link href="/" className="hover:text-[#bba78d]">
                Home
              </Link>
              <Link href="/all-tiles" className="hover:text-[#bba78d]">
                All Tiles
              </Link>
              <Link href="/my-profile" className="hover:text-[#bba78d]">
                My Profile
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm tracking-[0.2em] uppercase mb-6">
              Contact Us
            </h3>

            <a
              href="mailto:hello@terratiles.example"
              className="flex items-center gap-3 text-sm text-[#c5c0b5] hover:text-[#bba78d] break-all"
            >
              <span>✉</span>
              hello@terratiles.example
            </a>

            <h4 className="text-xs tracking-[0.2em] uppercase mt-8 mb-4">
              Follow Us
            </h4>

            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 border border-[#655d4e] flex items-center justify-center hover:bg-[#8b7355] transition-colors"
              >
                ◎
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 border border-[#655d4e] flex items-center justify-center hover:bg-[#8b7355] transition-colors font-bold"
              >
                in
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-[#514b40] mt-14 pt-7 flex flex-col md:flex-row justify-between gap-4 text-xs text-[#aaa397]">
          <p>
            © {new Date().getFullYear()} TERRA Tile Gallery. All rights reserved.
          </p>
          <p>Designed with love for beautiful spaces.</p>
        </div>

      </div>
    </footer>
  );
}
