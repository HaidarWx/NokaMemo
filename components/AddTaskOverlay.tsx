"use client";
import { useState } from "react";
import { TbEditFilled } from "react-icons/tb";
import { AiFillDelete } from "react-icons/ai";
import { TodoTask } from "@/data/todos";

interface Props {
  dayId: TodoTask["id"];
  onAddTask: (taskId: TodoTask["id"], content: string) => void;
  error: string | null;
}
export function AddTaskOverlay({ dayId, onAddTask, error }: Props) {
  const [content, setContent] = useState("");
  console.log(dayId);
  return (
    <div onClick={(e) => e.stopPropagation()} className="w-full md:w-full">
      <div className="mx-auto w-full rounded-[5px] bg-[#FFA6B5] shadow-lg md:max-w-4xl">
        <div className="flex flex-col gap-1 p-2">
          <div className="bg-[#FDEDED] px-3">
            <input
              value={content}
              className="w-full text-[32px] font-bold text-[rgb(255,166,181)]"
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          {/* Delete and Edit Button */}

          <div className="flex justify-between bg-[#FDEDED] p-2">
            {
              <div className="flex rounded-[2px] px-4 py-1">
                {" "}
                <p
                  className={`text-[20px] font-bold text-[#${error ? "FF0000" : "FFA6B5"}]`}
                >
                  {error ? error : "I'll always be me"}
                </p>
              </div>
            }

            <div className="flex items-center justify-end gap-1 bg-[#FDEDED]">
              <div className="cursor-pointer rounded-[5px] border-4 border-[#FFA6B5] px-2 select-none">
                <AiFillDelete className="text-[#FFA6B5]" />
              </div>
              <div
                onClick={() => onAddTask(dayId, content)}
                className="cursor-pointer rounded-[5px] border-4 border-[#FFA6B5] px-2 select-none"
              >
                <TbEditFilled className="text-[#FFA6B5]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
