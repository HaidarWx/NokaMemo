import { useState, useEffect } from "react";
import { TodoDay } from "@/data/todos";
import { TodoTask } from "@/data/todos";
import { createClient } from "@/lib/supabase/client";
import { saveTask } from "../lib/todos";
import { deleteTask } from "../lib/todos";
import { toggleTask } from "../lib/todos";
import { addTask } from "../lib/todos";
import { deleteDay } from "../lib/todos";
export async function LoadTodo() {
  //for home content
  const supabase = createClient();
  const { data, error } = await supabase
    .from("todo_days")
    .select(`id, date, todo_tasks (id, content, is_done)`)
    .order("date", { ascending: false })
    .limit(1);

  if (error) {
    console.log("Gagal mengambil todo, ", error.message);
    return error.message;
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

  return formattedDays;
}

export function useTodos() {
  const [days, setDays] = useState<TodoDay[]>([]);
  useEffect(() => {
    async function load() {
      const data = await LoadTodo();

      if (typeof data === "string") {
        console.error(data);
        return;
      }
      setDays(data);
    }

    void load();
  }, []);
  const handleSaveTask = async (taskId: TodoTask["id"], content: string) => {
    const error = await saveTask(taskId, content);

    if (error) return error;

    setDays((currentDays) =>
      currentDays.map((day) => ({
        ...day,
        tasks: day.tasks.map((task) =>
          task.id === taskId ? { ...task, content } : task
        ),
      }))
    );

    return null;
  };
  const handleDeleteTask = async (taskId: TodoTask["id"]) => {
    const error = await deleteTask(taskId);
    if (error) return error;
    setDays((currentDays) =>
      currentDays.map((day) => ({
        ...day,
        tasks: day.tasks.filter((task) => task.id !== taskId),
      }))
    );
  };
  const handleToggleTask = async (taskId: TodoTask["id"], isDone: boolean) => {
    const error = await toggleTask(taskId, isDone);
    if (error) return error;
    setDays((currentDays) =>
      currentDays.map((day) => ({
        ...day,
        tasks: day.tasks.map((task) =>
          task.id === taskId ? { ...task, isDone } : task
        ),
      }))
    );
  };
  const handleAddTask = async (dayId: TodoDay["id"], content: string) => {
    if (!content.trim()) return "Tugas tidak boleh kosong";

    const newTask = await addTask(dayId, content);

    if (typeof newTask === "string") {
      return newTask;
    }
    setDays((currentDays) =>
      currentDays.map((day) =>
        day.id === dayId ? { ...day, tasks: [...day.tasks, newTask] } : day
      )
    );
    return null;
  };
  const handleDeleteDay = async (id: number) => {
    const error = await deleteDay(id);
    if (error) {
      console.log(error);
    }
    setDays((currentDays) => currentDays.filter((day) => day.id !== id));
  };
  return {
    days,
    handleSaveTask,
    handleDeleteTask,
    handleToggleTask,
    handleAddTask,
    handleDeleteDay,
  };
}
