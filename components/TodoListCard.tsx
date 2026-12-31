"use client";
import { TodoDay } from "@/data/todos";
interface TodoListCardProps {
  todoList: TodoDay;
}

export function TodoListCard({ todoList }: TodoListCardProps) {
  console.log(todoList);
  const formattedDate = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${todoList.date}T00:00:00`));

  return (
    <div className="h-full cursor-pointer rounded-[5px] bg-[#FFA6B5]">
      {/* Head */}
      <div className="m-1 flex items-center justify-between rounded-[5px] bg-[#FDEDED] p-2">
        <h1 className="text-[20px] font-bold text-[#FFA6B5]">Daily Task</h1>
        <span className="text-[14px] font-bold text-[#FFA6B5]">
          {formattedDate}
        </span>
      </div>
      {/* Content */}
      <div className="relative m-1 flex flex-col justify-between gap-2 rounded-[5px] bg-[#FDEDED] p-2">
        {todoList.tasks.map((tasks, i) => (
          <label
            className="relative flex cursor-pointer items-center gap-1"
            key={i}
          >
            <input
              type="checkbox"
              checked={tasks.isDone}
              readOnly
              className="peer pointer-events-none size-5 shrink-0 appearance-none rounded-sm border-2 border-[#FFA6B5] bg-white checked:bg-[#FFA6B5]"
            />
            <svg
              className="pointer-events-none absolute left-0.75 size-3.5 items-center text-[#ffffff] opacity-0 transition-opacity peer-checked:opacity-100"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M3 7.5L5.5 10L11 4"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="cursor-pointer text-[16px] font-bold text-[#FFA6B5]">
              {tasks.content}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
