"use client";
import { useState } from "react";
import { TbEditFilled } from "react-icons/tb";
import { AiFillDelete } from "react-icons/ai";
import { TodoTask } from "@/data/todos";

interface Props {
  task: TodoTask;
  onSave: (taskId: TodoTask["id"], content: string) => void;
}
export function TaskOverlay({ task, onSave }: Props) {
  const [content, setContent] = useState(task.content);
  console.log(task);
  return (
    <div onClick={(e) => e.stopPropagation()} className="w-full md:w-full">
      <div className="bg-[#FFA6B5] w-full md:max-w-4xl mx-auto shadow-lg rounded-[5px]">
        <div className="flex flex-col gap-1 p-2">
          <div className="bg-[#FDEDED] px-3">
            <input
              value={content}
              className="text-[rgb(255,166,181)] w-full font-bold text-[32px]"
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          {/* Delete and Edit Button */}
          <div className="bg-[#FDEDED] flex gap-1 justify-end items-center p-2">
            <div className="cursor-pointer border-4 border-[#FFA6B5] px-2 rounded-[5px] select-none">
              <AiFillDelete className="text-[#FFA6B5]" />
            </div>
            <div
              onClick={() => onSave(task.id, content)}
              className="cursor-pointer border-4 border-[#FFA6B5] px-2 rounded-[5px] select-none"
            >
              <TbEditFilled className="text-[#FFA6B5]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
