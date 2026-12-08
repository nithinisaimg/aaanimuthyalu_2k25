import { ExternalLink } from "lucide-react";
import type { Album } from "../data/albums";
import { AlbumArtwork } from "./AlbumArtwork";

interface AlbumCardProps {
  album: Album;
  archiveIndex: number;
  animationDelayMs?: number;
}

export function AlbumCard({
  album,
  archiveIndex,
  animationDelayMs = 0,
}: AlbumCardProps) {
  const handleCardClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    window.open(album.url, "_blank", "noopener,noreferrer");
  };

  return (
    <a
      href={album.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleCardClick}
      aria-label={`View ${album.title} (${album.category}) on Google Drive`}
      style={{ animationDelay: `${animationDelayMs}ms` }}
      className="animate-card-in group flex h-full flex-col overflow-hidden rounded-[3px] border border-[#CBBDA8] bg-[#F5EBDD] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:border-[#A32020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A32020] focus-visible:ring-offset-2 focus-visible:ring-offset-[#E9DDC8]"
    >
      <AlbumArtwork index={archiveIndex} />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#292522]/75">
          {album.category}
        </span>

        <h3 className="mt-1.5 font-display text-xl uppercase leading-[1.06] tracking-[0.01em] text-[#A32020] transition-colors duration-200 group-hover:text-[#791717] sm:text-[22px]">
          {album.title}
        </h3>

        <div className="mt-auto flex items-center justify-between border-t border-[#CBBDA8] pt-3.5 transition-colors duration-200 group-hover:border-[#A32020]/50">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-[#292522]/70 transition-all duration-200 group-hover:text-[#791717] group-hover:underline group-hover:underline-offset-4 group-focus-visible:text-[#791717]">
            VIEW ALBUM
          </span>

          <ExternalLink
            className="h-3.5 w-3.5 text-[#A32020]/70 transition-colors duration-200 group-hover:text-[#791717]"
            aria-hidden="true"
          />
        </div>
      </div>
    </a>
  );
}
