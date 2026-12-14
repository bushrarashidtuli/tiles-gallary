
"use client";

import { useEffect, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";

export default function AllTiles() {
  const [tiles, setTiles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTiles() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tiles`);

        if (!response.ok) {
          throw new Error("Failed to fetch tiles");
        }

        const data = await response.json();
        setTiles(data);
      } catch (error) {
        console.error("Error fetching tiles:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchTiles();
  }, []);

  const filteredTiles = tiles.filter((tile) =>
    tile.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="flex-1">
      {/* Page Heading */}
      <section className="px-6 md:px-10 lg:px-16 pt-20 pb-14">
        <div className="max-w-[1440px] mx-auto text-center">
          <p className="text-sm tracking-[0.25em] text-[#8b7355] uppercase mb-5">
            Explore Our Collection
          </p>

          <h1 className="text-5xl md:text-6xl font-serif text-[#292820]">
            All Tiles
          </h1>

          <p className="text-[#777166] max-w-xl mx-auto mt-6 leading-7">
            Discover beautiful designs, unique textures, and timeless
            materials to transform your spaces.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="px-6 md:px-10 lg:px-16 pb-12">
        <div className="max-w-2xl mx-auto relative">
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8b8173]"
          />

          <input
            type="text"
            placeholder="Search tiles by name..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full bg-white border border-[#e5ded2] py-5 pl-14 pr-5 text-sm outline-none focus:border-[#8b7355] transition-colors"
          />
        </div>
      </section>

      {/* Tiles Grid */}
      <section className="px-6 md:px-10 lg:px-16 pb-24">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-center mb-8">
            <p className="text-sm text-[#777166]">
              {filteredTiles.length} designs found
            </p>

            <p className="text-xs tracking-wider text-[#8b7355] uppercase">
              Curated Collection
            </p>
          </div>

          {loading ? (
            <div className="text-center py-20 text-[#8b7355]">
              Loading tiles...
            </div>
          ) : filteredTiles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredTiles.map((tile) => (
                <article key={tile.id} className="group">
                  <a href={`/tile/${tile.id}`}>
                    <div className="overflow-hidden bg-[#eee9df]">
                      <img
                        src={tile.image}
                        alt={tile.title}
                        className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex justify-between items-start mt-5 gap-3">
                      <div>
                        <h2 className="text-xl font-serif text-[#292820]">
                          {tile.title}
                        </h2>

                        <p className="text-sm text-[#8b8173] mt-2">
                          {tile.material} · {tile.category}
                        </p>

                        <p className="text-sm text-[#8b7355] mt-4">
                          View Details
                        </p>
                      </div>

                      <ArrowUpRight
                        size={19}
                        className="text-[#8b7355] group-hover:translate-x-1 transition-transform"
                      />
                    </div>
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <h2 className="text-2xl font-serif text-[#292820]">
                No tiles found
              </h2>

              <p className="text-[#777166] mt-3">
                Try searching with a different tile name.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
