import Image from "next/image";

interface MemoCardProps {
  onClick?: () => void;
}
export function MemoCard({ onClick }: MemoCardProps) {
  return (
    <div
      onClick={onClick}
      className="h-full cursor-pointer rounded-[5px] bg-[#FFA6B5]"
    >
      <div className="flex h-full flex-col gap-1 p-1">
        <div className="flex justify-between rounded-[5px] bg-[#FDEDED] px-2 py-4">
          <h3 className="font-bold text-[#FFA6B5]">Introduce NokaMemo</h3>
          <span className="font-bold text-[#FFA6B5]">Selasa, 20 Mei 2026</span>
        </div>
        <div className="h-full rounded-[5px] bg-[#FDEDED] p-2 text-[#FFA6B5]">
          <h3 className="font-bold">New Project : NokaMemo</h3>
          <p>
            <b>NokaMemo</b> adalah website yang dapat menyimpan semacam diary,
            memo, kalender pribadi dan hal hal lainnya yang bersifat pribadi.
          </p>
          <div className="flex justify-center gap-5">
            <Image
              src="/images/LS.png"
              alt="Ls"
              width={100}
              height={119}
              className="size-20 object-contain object-center md:size-38"
            />

            <Image
              src="/images/SP.png"
              alt="Ls"
              width={100}
              height={119}
              className="size-20 object-contain object-center md:size-38"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
