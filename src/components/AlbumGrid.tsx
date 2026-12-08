import type { Album, CategoryFilter } from "../data/albums";
import { AlbumCard } from "./AlbumCard";

export interface IndexedAlbum {
  album: Album;
  archiveIndex: number;
}

interface AlbumGridProps {
  albums: IndexedAlbum[];
  selectedCategory: CategoryFilter;
  searchQuery: string;
  onResetFilters: () => void;
}

export function AlbumGrid({
  albums,
  selectedCategory,
  searchQuery,
  onResetFilters,
}: AlbumGridProps) {
  if (albums.length === 0) {
    const trimmedQuery = searchQuery.trim();

    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center rounded-[3px] border border-[#CBBDA8] bg-[#F5EBDD] px-6 py-16 text-center"
      >
        <h3 className="font-display text-2xl uppercase tracking-[0.04em] text-[#A32020]">
          NO COLLECTIONS FOUND
        </h3>

        <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-[#292522]">
          {trimmedQuery
            ? `No albums matched "${trimmedQuery}"${
                selectedCategory !== "All"
                  ? ` under ${selectedCategory.toUpperCase()}`
                  : ""
              }.`
            : `There are currently no albums categorized under ${selectedCategory.toUpperCase()}.`}
        </p>

        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 border border-[#A32020] bg-transparent px-5 py-2.5 font-display text-xs uppercase tracking-[0.12em] text-[#A32020] transition-colors duration-200 hover:bg-[#A32020] hover:text-[#F3EBDD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] cursor-pointer"
        >
          VIEW ALL COLLECTIONS
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {albums.map(({ album, archiveIndex }, visibleIndex) => (
        <AlbumCard
          key={`${selectedCategory}-${album.url}`}
          album={album}
          archiveIndex={archiveIndex}
          animationDelayMs={Math.min(visibleIndex * 18, 140)}
        />
      ))}
    </div>
  );
}
