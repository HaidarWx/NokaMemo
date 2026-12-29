"use client";
import { TodoListCard } from "./TodoListCard";
import { TodoDay } from "@/data/todos";
import { TodoOverlay } from "./TodoOverlay";
import { useState, useEffect } from "react";
import { TodoTask } from "@/data/todos";
import { AddTodoDay } from "./AddTodoDay";
import { createClient } from "@/lib/supabase/client";
interface TodoListCardProps {
  todoList: TodoDay[];
}
import { TbEditFilled } from "react-icons/tb";
import { AiFillDelete } from "react-icons/ai";

export function TodoContent() {
  const [days, setDays] = useState<TodoDay[]>([]); //Object semua todoLists dalam 1 hari

  useEffect(() => {
    async function loadTodoDays() {
      const supabase = createClient();

      const { data, error } = await supabase
        .from("todo_days")
        .select(
          `
        id,
        date,
        todo_tasks (
          id,
          todo_day_id,
          content,
          is_done
        )
      `
        )
        .order("date", { ascending: false });
      console.log(data);
      if (error) {
        console.error("Gagal mengambil todo:", error.message);
        return;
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
      setDays(formattedDays);
      console.log(formattedDays);
    }

    void loadTodoDays();
  }, []);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null); //index 1 card TodoListCard yg diklik user
  const handleSaveTask = async (taskId: TodoTask["id"], content: string) => {
    const supabase = createClient();

    const { error } = await supabase
      .from("todo_tasks")
      .update({ content })
      .eq("id", taskId);

    if (error) {
      console.error("Gagal save tugas", error.message);
      return;
    }
    if (selectedIndex === null) return;

    setDays((currentDays) =>
      currentDays.map((day, index) =>
        index !== selectedIndex
          ? day
          : {
              ...day,
              tasks: day.tasks.map((task) =>
                task.id === taskId ? { ...task, content } : task
              ),
            }
      )
    );
  };
  const handleToggleTask = async (taskId: TodoTask["id"], isDone: boolean) => {
    const supabase = createClient();

    const { error } = await supabase
      .from("todo_tasks")
      .update({ is_done: isDone })
      .eq("id", taskId);

    if (error) {
      console.error("Gagal mengubah status tugas:", error.message);
      return;
    }

    setDays((currentDays) =>
      currentDays.map((day) => ({
        ...day,
        tasks: day.tasks.map((task) =>
          task.id === taskId ? { ...task, isDone } : task
        ),
      }))
    );
  };
  const handleDeleteTask = async (taskId: TodoTask["id"]) => {
    const supabase = createClient();
    const { error } = await supabase
      .from("todo_tasks")
      .delete()
      .eq("id", taskId);
    if (error) {
      console.error("Gagal menghapus tugas:", error.message);
      return;
    }
    setDays((currentDays) =>
      currentDays.map((day) => ({
        ...day,
        tasks: day.tasks.filter((task) => task.id !== taskId),
      }))
    );
  };

  const handleDeleteDay = async (id: number) => {
    const supabase = createClient();
    const { error } = await supabase.from("todo_days").delete().eq("id", id);

    if (error) {
      console.error("Gagal Hapus Day", error.message);
      return;
    }
    setDays((currentDays) => currentDays.filter((day) => day.id !== id));
    setSelectedIndex(null);
  };

  const handleAddTask = async (dayId: TodoDay["id"], content: string) => {
    if (!content.trim()) return "Tugas tidak boleh kosong";

    const supabase = createClient();

    const { data, error } = await supabase
      .from("todo_tasks")
      .insert({
        todo_day_id: dayId,
        content: content.trim(),
        is_done: false,
      })
      .select("id, content, is_done")
      .single();

    if (error) {
      return error.message;
    }

    const newTask: TodoTask = {
      id: data.id,
      content: data.content,
      isDone: data.is_done,
    };

    setDays((currentDays) =>
      currentDays.map((day) =>
        day.id === dayId ? { ...day, tasks: [...day.tasks, newTask] } : day
      )
    );
    return null;
  };
  const handleAddDay = async (date: string): Promise<string | null> => {
    const supabase = createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return "User Belum Login!";
    }

    const { data, error } = await supabase
      .from("todo_days")
      .insert({
        date,
        user_id: user.id,
      })
      .select("id, date")
      .single();

    if (error) {
      return error.message;
    }

    const newDay: TodoDay = {
      id: data.id,
      date: data.date,
      tasks: [],
    };

    setDays((currentDays) =>
      [...currentDays, newDay].sort((a, b) => b.date.localeCompare(a.date))
    );
    return null;
  };
  const handleAddToday = async () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const date = `${year}-${month}-${day}`;
    console.log(date);
    return await handleAddDay(date);
  };
  console.log(days);
  return (
    <>
      <div className="mx-auto grid grid-cols-1 gap-6 px-4 py-4 md:grid-cols-3">
        {days.map((e, i) => (
          <div
            className="flex flex-col justify-center"
            key={i}
            onClick={() => setSelectedIndex(i)}
          >
            <TodoListCard todoList={e} />
          </div>
        ))}
        <AddTodoDay onAddToday={handleAddToday} />
      </div>
      <div>
        {selectedIndex !== null && (
          <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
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
                onToggleTask={handleToggleTask}
                onDeleteTask={handleDeleteTask}
                onAddTask={handleAddTask}
                onDeleteDay={handleDeleteDay}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
