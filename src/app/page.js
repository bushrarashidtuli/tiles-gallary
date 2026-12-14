
async function getTiles() {
  try {
    const response = await fetch("`${process.env.NEXT_PUBLIC_API_URL}/tiles`", {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch tiles");
    }

    return response.json();
  } catch (error) {
    console.error("Could not load tiles:", error);
    return [];
  }
}

export default async function Home() {
  const tiles = await getTiles();
  const featuredTiles = tiles.slice(0, 4);

  return (
    <main className="flex-1">
      {/* Hero Section */}
      <section className="px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-[#8b7355] mb-6">
              The Art of Beautiful Spaces
            </p>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-[#292820]">
              Discover Your
              <br />
              Perfect <span className="italic text-[#9b8060]">Aesthetic.</span>
            </h1>

            <p className="text-[#777166] text-base md:text-lg leading-8 max-w-lg mt-7">
              Explore our curated collection of beautiful tiles.
              Find the perfect textures, colors, and designs to
              bring your dream spaces to life.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="/all-tiles"
                className="bg-[#292820] text-white px-8 py-4 text-sm hover:bg-[#8b7355] transition-colors"
              >
                Browse Now ↗
              </a>

              <a
                href="#featured"
                className="border border-[#b9ad9b] text-[#292820] px-8 py-4 text-sm hover:bg-[#eee9df] transition-colors"
              >
                Explore Collection
              </a>
            </div>

            <div className="flex gap-10 mt-14">
              <div>
                <h3 className="text-3xl font-serif text-[#292820]">500+</h3>
                <p className="text-xs tracking-wider text-[#8b8173] mt-2">
                  TILE DESIGNS
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-[#292820]">50+</h3>
                <p className="text-xs tracking-wider text-[#8b8173] mt-2">
                  MATERIALS
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-[#292820]">100%</h3>
                <p className="text-xs tracking-wider text-[#8b8173] mt-2">
                  INSPIRATION
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
              alt="Elegant modern interior with warm natural textures"
              className="w-full h-[420px] md:h-[570px] object-cover"
            />

            <div className="absolute bottom-5 left-5 bg-[#faf9f6] p-5 max-w-[230px]">
              <p className="text-xs tracking-[0.2em] text-[#8b7355]">
                CURATED FOR YOU
              </p>
              <p className="font-serif text-xl mt-2 text-[#292820]">
                Spaces that inspire.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="bg-[#8b7355] text-white py-5 overflow-hidden">
        <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className="text-sm tracking-[0.2em]">
              NEW ARRIVALS ✦ WEEKLY FEATURE ✦ DESIGN YOUR DREAM SPACE ✦
              JOIN OUR COMMUNITY ✦
            </span>
          ))}
        </div>
      </section>

      {/* Featured Tiles */}
      <section id="featured" className="px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <p className="text-sm tracking-[0.25em] text-[#8b7355] uppercase mb-4">
                Handpicked for you
              </p>

              <h2 className="text-4xl md:text-5xl font-serif text-[#292820]">
                Featured Collections
              </h2>

              <p className="text-[#777166] mt-4">
                Discover designs that make every space special.
              </p>
            </div>

            <a
              href="/all-tiles"
              className="text-sm text-[#8b7355] border-b border-[#8b7355] pb-2 w-fit"
            >
              View All Tiles ↗
            </a>
          </div>

          {featuredTiles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {featuredTiles.map((tile) => (
                <article key={tile.id} className="group">
                  <a href={`/tile/${tile.id}`}>
                    <div className="overflow-hidden bg-[#eee9df]">
                      <img
                        src={tile.image}
                        alt={tile.title}
                        className="w-full h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="flex justify-between items-start gap-3 mt-5">
                      <div>
                        <h3 className="text-xl font-serif text-[#292820]">
                          {tile.title}
                        </h3>

                        <p className="text-sm text-[#8b8173] mt-2">
                          {tile.material} · {tile.style}
                        </p>
                      </div>

                      <span className="text-[#8b7355] text-lg">↗</span>
                    </div>

                    <p className="text-sm text-[#8b7355] mt-4">
                      View Details
                    </p>
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <p className="text-[#777166] py-10">
              No tiles available right now. Please make sure JSON Server is running.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
