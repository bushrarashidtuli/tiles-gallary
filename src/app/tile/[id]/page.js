import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

async function getTile(id) {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/tiles/${id}`,
      {
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching tile:", error);
    return null;
  }
}

export default async function TileDetails({ params }) {
  const { id } = await params;
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }
  const tile = await getTile(id);

  if (!tile) {
    notFound();
  }

  return (
    <main className="flex-1 px-6 md:px-10 lg:px-16 py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto">
        <Link
          href="/all-tiles"
          className="text-sm text-[#8b7355] hover:underline"
        >
          ← Back to All Tiles
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 mt-10 items-start">
          {/* Tile Image */}
          <div className="bg-[#eee9df] overflow-hidden">
            <img
              src={tile.image}
              alt={tile.title}
              className="w-full h-[400px] md:h-[600px] object-cover"
            />
          </div>

          {/* Tile Information */}
          <div className="py-2">
            <p className="text-sm tracking-[0.25em] uppercase text-[#8b7355] mb-5">
              {tile.category} Collection
            </p>

            <h1 className="text-4xl md:text-5xl font-serif text-[#292820] leading-tight">
              {tile.title}
            </h1>

            <p className="text-[#777166] leading-8 mt-6">{tile.description}</p>

            <div className="border-y border-[#e5ded2] py-7 my-9 space-y-5">
              <div className="flex justify-between gap-4">
                <span className="text-sm text-[#8b8173]">Creator</span>
                <span className="text-sm text-[#292820]">
                  {tile.creator || "Tile Studio"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-[#8b8173]">Style</span>
                <span className="text-sm text-[#292820]">
                  {tile.style || "Contemporary"}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-[#8b8173]">Material</span>
                <span className="text-sm text-[#292820]">{tile.material}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-[#8b8173]">Dimensions</span>
                <span className="text-sm text-[#292820]">
                  {tile.dimensions}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-sm text-[#8b8173]">Availability</span>
                <span
                  className={`text-sm ${tile.inStock ? "text-green-700" : "text-red-600"}`}
                >
                  {tile.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>
            </div>

            <div>
              <p className="text-sm text-[#8b8173] mb-2">Price</p>
              <h2 className="text-3xl font-serif text-[#292820]">
                {tile.currency} {Number(tile.price).toFixed(2)}
              </h2>
            </div>

            {/* Tags */}
            <div className="mt-9">
              <h3 className="text-sm font-medium text-[#292820] mb-4">Tags</h3>

              <div className="flex flex-wrap gap-3">
                {(tile.tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#d8c8ad] text-[#8b7355] px-4 py-2 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/all-tiles"
              className="inline-block mt-10 bg-[#292820] text-white px-8 py-4 text-sm hover:bg-[#8b7355] transition-colors"
            >
              Explore More Tiles ↗
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
