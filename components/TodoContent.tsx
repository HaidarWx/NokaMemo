"use client";
import { TodoListCard } from "./TodoListCard";
import { TodoDay } from "@/data/todos";
import { TodoOverlay } from "./TodoOverlay";
import { useState } from "react";
import { TodoTask } from "@/data/todos";
interface TodoListCardProps {
  todoList: TodoDay[];
}
import { TbEditFilled } from "react-icons/tb";
import { AiFillDelete } from "react-icons/ai";
export function TodoContent({ todoList }: TodoListCardProps) {
  const [days, setDays] = useState<TodoDay[]>(todoList); //Object semua todoLists dalam 1 hari
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null); //index 1 card TodoListCard yg diklik user
  const handleSaveTask = (taskId: TodoTask["id"], content: string) => {
    if (selectedIndex === null) return;

    setDays((currentDays) =>
      currentDays.map((day, index) =>
        index !== selectedIndex
          ? day
          : {
              ...day,
              tasks: day.tasks.map((task) =>
                task.id === taskId ? { ...task, content } : task,
              ),
            },
      ),
    );
  };
  console.log(todoList);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6  mx-auto px-4 py-4">
        {days.map((e, i) => (
          <div
            className="flex flex-col justify-center"
            key={i}
            onClick={() => setSelectedIndex(i)}
          >
            <TodoListCard todoList={e} />
          </div>
        ))}
      </div>
      <div>
        {selectedIndex !== null && (
          <div
            className={`flex fixed inset-0 z-50 items-center justify-center backdrop-blur-xs bg-[#ffffff3d]`}
            onClick={() => setSelectedIndex(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full md:w-fit"
            >
              <TodoOverlay
                day={days[selectedIndex]}
                selectedIndex={selectedIndex}
                taskList={days[selectedIndex].tasks}
                onSave={handleSaveTask}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
