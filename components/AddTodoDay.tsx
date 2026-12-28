import { TodoDay } from "@/data/todos";
interface Item {
  onAddToday: () => Promise<string | null>;
}

export function AddTodoDay({ onAddToday }: Item) {
  return (
    <button
      onClick={async () => {
        const error = await onAddToday();

        if (error) {
          console.error(error);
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
  );
}
