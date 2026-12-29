import { TodoDay } from "@/data/todos";
import { useState } from "react";
interface Item {
  onAddToday: () => Promise<string | null>;
}

export function AddTodoDay({ onAddToday }: Item) {
  const [error, setError] = useState<string | null>(null);
  return (
    <>
      <button
        onClick={async () => {
          setError(null);
          const error = await onAddToday();

          if (error) {
            setError(error);
            return;
          }
          console.log("Hari Berhasil Ditambahkan!");
        }}
        className="h-full cursor-pointer rounded-[5px] bg-[#FFA6B5]"
      >
        <div className="m-1 flex flex-col items-center justify-center bg-[#FDEDED] md:h-40">
          <div className="">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              fill="currentColor"
              className="bi bi-plus-lg font-bold text-[#FFA6B5]"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
              />
            </svg>
          </div>

          {/* <div className="text-[24px] font-bold text-[#FFA6B5]">Add day...</div> */}
        </div>
      </button>
      {error && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
          onClick={() => setError(null)}
        >
          <div className="flex flex-col items-center justify-center gap-4 rounded-[5px] bg-[#FFA6B5] p-4">
            <h1 className="text-[20px] font-bold text-[#ffff]">
              Terjadi error atau hari sudah ditambahkan sebelumnya...
            </h1>
            <button
              onClick={() => setError(null)}
              className="cursor-pointer rounded-[5px] border-4 border-[#ffff] bg-[#ffff] px-6 py-2 text-[20px] font-bold text-[#FFA6B5]"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </>
  );
}
