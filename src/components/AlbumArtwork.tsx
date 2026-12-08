interface AlbumArtworkProps {
  index: number;
}

export function AlbumArtwork({ index }: AlbumArtworkProps) {
  const plateNumber = String(index + 1).padStart(2, "0");
  const variant = index % 6;

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#CBBDA8] bg-[#EFE3D0] transition-colors duration-200 group-hover:border-[#A32020]/50"
      aria-hidden="true"
    >
      {/* Coordinated CSS editorial composition variants */}
      {variant === 0 && (
        <div className="flex h-full w-full flex-col justify-between p-3.5">
          <div className="flex items-center justify-between border-b border-[#CBBDA8] pb-2">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#292522]/65">
              PLATE {plateNumber}
            </span>
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#A32020]">
              ARCHIVE
            </span>
          </div>
          <div className="my-auto grid grid-cols-3 gap-2 py-2">
            <div className="col-span-2 h-14 border border-[#CBBDA8] bg-[#F5EBDD]" />
            <div className="h-14 border border-[#A32020]/30 bg-[#E9DDC8]" />
          </div>
          <div className="h-[1px] w-full bg-[#A32020]/35" />
        </div>
      )}

      {variant === 1 && (
        <div className="grid h-full w-full grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col justify-between border-r border-[#CBBDA8] bg-[#E9DDC8]/70 p-3.5">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#292522]/65">
              PLATE {plateNumber}
            </span>
            <span className="font-display text-4xl leading-none tracking-[0.04em] text-[#A32020]/20 transition-colors duration-200 group-hover:text-[#A32020]/35">
              {plateNumber}
            </span>
          </div>
          <div className="flex flex-col justify-between bg-[#F5EBDD] p-3.5">
            <div className="h-full border border-[#CBBDA8] bg-[#EFE3D0]/70" />
          </div>
        </div>
      )}

      {variant === 2 && (
        <div className="flex h-full w-full items-center justify-center p-4">
          <div className="flex h-full w-full flex-col justify-between border border-[#CBBDA8] bg-[#F5EBDD] p-3 transition-colors duration-200 group-hover:border-[#A32020]/45">
            <div className="flex items-center justify-between">
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#292522]/65">
                PLATE {plateNumber}
              </span>
              <span className="h-[1px] w-8 bg-[#A32020]/50" />
            </div>
            <div className="h-10 border-y border-[#CBBDA8] bg-[#E9DDC8]/55" />
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#A32020]/75">
              EDITION 2K25
            </span>
          </div>
        </div>
      )}

      {variant === 3 && (
        <div className="flex h-full w-full flex-col justify-between p-3.5">
          <div className="flex items-baseline justify-between">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#292522]/65">
              PLATE {plateNumber}
            </span>
            <span className="font-display text-2xl leading-none text-[#A32020]/25 transition-colors duration-200 group-hover:text-[#A32020]/45">
              {plateNumber}
            </span>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full border border-[#CBBDA8] bg-[#F5EBDD]" />
            <div className="h-3 w-4/5 border border-[#CBBDA8] bg-[#E9DDC8]" />
            <div className="h-3 w-3/5 border border-[#A32020]/30 bg-[#F5EBDD]" />
          </div>
        </div>
      )}

      {variant === 4 && (
        <div className="grid h-full w-full grid-cols-2 gap-3 p-3.5">
          <div className="flex flex-col justify-between border border-[#CBBDA8] bg-[#F5EBDD] p-2.5">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#292522]/65">
              {plateNumber}
            </span>
            <div className="h-px w-full bg-[#A32020]/35" />
          </div>
          <div className="flex flex-col justify-end border border-[#CBBDA8] bg-[#E4D5BE]/70 p-2.5">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#A32020]/80">
              INDEX
            </span>
          </div>
        </div>
      )}

      {variant === 5 && (
        <div className="flex h-full w-full flex-col justify-between bg-[#E7D8C1] p-3.5">
          <div className="flex items-center justify-between border-b border-[#A32020]/25 pb-2">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#A32020]">
              PLATE {plateNumber}
            </span>
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#292522]/60">
              FOLIO
            </span>
          </div>
          <div className="h-14 border border-[#CBBDA8] bg-[#F5EBDD] p-2">
            <div className="h-full w-full border border-[#CBBDA8]/70 bg-[#EFE3D0]" />
          </div>
        </div>
      )}
    </div>
  );
}
