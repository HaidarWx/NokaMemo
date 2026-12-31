import { useState } from "react";
import { TodoDay } from "@/data/todos";
import { TodoTask } from "@/data/todos";
import { createClient } from "@/lib/supabase/client";

export const saveTask = async (
  taskId: TodoTask["id"],
  content: string
): Promise<string | null> => {
  const supabase = createClient();

  const { error } = await supabase
    .from("todo_tasks")
    .update({ content })
    .eq("id", taskId);

  return error?.message ?? null;
};

export const deleteTask = async (taskId: TodoTask["id"]) => {
  const supabase = createClient();

  const { error } = await supabase.from("todo_tasks").delete().eq("id", taskId);

  if (error) {
    return error.message;
  }
  return null;
};

export const toggleTask = async (taskId: TodoTask["id"], isDone: boolean) => {
  const supabase = createClient();

  const { error } = await supabase
    .from("todo_tasks")
    .update({ is_done: isDone })
    .eq("id", taskId);

  if (error) {
    console.error("Gagal mengubah status tugas:", error.message);
  }
  return error?.message ?? null;
};

export const addTask = async (dayId: TodoDay["id"], content: string) => {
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
  return newTask;
};

export const deleteDay = async (id: number) => {
  const supabase = createClient();
  const { error } = await supabase.from("todo_days").delete().eq("id", id);

  if (error) {
    console.error("Gagal Hapus Day", error.message);
    return error.message;
  }
};
