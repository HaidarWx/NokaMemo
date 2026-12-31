"use client";
import { useEffect, useState } from "react";
import { MemoCard } from "@/components/MemoCard";
import { PictureCard } from "@/components/PictureCard";
import { Calendar } from "@/components/Calendar";
import { Quotes } from "@/components/Quotes";
import { TodoListCard } from "@/components/TodoListCard";
import { AddMemo } from "@/components/AddMemo";
import { DateOverlay } from "@/components/DateOverlay";
import { TodoOverlay } from "./TodoOverlay";
/* import { todoLists } from "@/data/todos"; */
import { TodoTask } from "@/data/todos";
import { TodoDay } from "@/data/todos";
import { createClient } from "@/lib/supabase/client";
import { todo } from "node:test";
interface ImageData {
  alt: string;
  src: string;
}
interface ItemsTodo {
  items: TodoTask[];
  selectedIndex: number;
}
const ImageItem: ImageData[] = [
  { alt: "Madohomu", src: "madohomu_1.jpg" },
  { alt: "Madohomu", src: "madohomu.webp" },
];

export function HomeContent() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [todoDay, setTodoDay] = useState<TodoDay[]>([]);
  useEffect(() => {
    const supabase = createClient();

    async function loadUser() {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.log("Gagal mengambil user, ", error.message);
      }

      setUserEmail(user?.email ?? null);
    }
    async function loadTodo() {
      const { data, error } = await supabase
        .from("todo_days")
        .select(`id, date, todo_tasks (id, content, is_done)`)
        .order("date", { ascending: false })
        .limit(1);

      if (error) {
        console.log("Gagal mengambil todo, ", error.message);
      }
      const formattedDays: TodoDay[] = (data ?? []).map((day) => ({
        id: day.id,
        date: day.date,
        tasks: (day.todo_tasks ?? []).map((task) => ({
          id: task.id,
          content: task.content,
          isDone: task.is_done,
        })),
      }));

      setTodoDay(formattedDays);
    }
    loadUser();
    loadTodo();
  }, []);
  console.log(userEmail);
  console.log(todoDay);
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <MemoCard />
      <PictureCard ImageItem={ImageItem[1]} />
      <Calendar />
      <Quotes />
      <div
        onClick={() => setSelectedIndex(0)}
        className="flex flex-col justify-center"
      >
        {todoDay.length > 0 && <TodoListCard todoList={todoDay[0]} />}
      </div>
      <AddMemo />
      <DateOverlay />
      <div className="flex flex-col justify-center">
        {selectedIndex !== null && (
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
            onClick={() => setSelectedIndex(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full md:w-fit"
            >
              {selectedIndex !== null && (
                <div
                  className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
                  onClick={() => setSelectedIndex(null)}
                >
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="w-full md:w-fit"
                  >
                    {/*  <TodoOverlay
                      day={todoDay[selectedIndex]}
                      selectedIndex={selectedIndex}
                      taskList={todoDay[selectedIndex].tasks}
                      onSave={handleSaveTask}
                      onToggleTask={handleToggleTask}
                      onDeleteTask={handleDeleteTask}
                      onAddTask={handleAddTask}
                      onDeleteDay={handleDeleteDay}
                    /> */}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
