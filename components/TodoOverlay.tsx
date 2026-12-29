"use client";
import { useState } from "react";
import { TodoDay } from "@/data/todos";
import { TodoTask } from "@/data/todos";
import { TbEditFilled } from "react-icons/tb";
import { AiFillDelete } from "react-icons/ai";
import { TaskOverlay } from "./TaskOverlay";
import { AddTaskOverlay } from "./AddTaskOverlay";
import { FaRegSquarePlus } from "react-icons/fa6";
interface Items {
  day: TodoDay;
  selectedIndex: number;
  taskList: TodoTask[];
  onSave: (taskId: TodoTask["id"], content: string) => void;
  onToggleTask: (taskId: TodoTask["id"], isDone: boolean) => void;
  onDeleteTask: (taskId: TodoTask["id"]) => void;
  onAddTask: (dayId: TodoDay["id"], content: string) => Promise<string | null>;
  onDeleteDay: (dayId: TodoDay["id"]) => void;
}
export function TodoOverlay({
  day,
  selectedIndex,
  taskList,
  onSave,
  onToggleTask,
  onDeleteTask,
  onAddTask,
  onDeleteDay,
}: Items) {
  const date = day.date;
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<TodoTask | null>(null);
  const [isAddTask, setIsAddTask] = useState<boolean>(false);
  const [willDelete, setWillDelete] = useState<TodoTask | null>(null);
  const [willDeleteDay, setWillDeleteDay] = useState<TodoDay | null>(null);
  const [addTaskError, setAddTaskError] = useState<string | null>(null);
  console.log(day);
  return (
    <>
      {" "}
      <div>
        <div className="mx-auto w-full rounded-[5px] bg-[#FFA6B5] p-2 shadow-lg md:max-w-4xl">
          <div className="flex w-full flex-col gap-2">
            {/* Header Status dan Tanggal */}
            <div className="flex w-full items-center justify-center rounded-[5px] bg-[#FDEDED] p-2">
              <h1 className="text-[16px] font-bold text-[#FFA6B5] md:text-[30px]">
                <span>{date}</span> - {taskList.filter((t) => t.isDone).length}{" "}
                from {taskList.length} task already done
              </h1>
            </div>
            <div className="flex h-70 w-full flex-col justify-between bg-[#FDEDED] p-4">
              {/* Todo List */}
              <div className="flex max-h-72 flex-col flex-wrap gap-1 overflow-y-auto pr-2">
                {taskList &&
                  taskList.map((tasks) => (
                    <div key={tasks.content}>
                      <div className="flex gap-2">
                        <label className="relative flex items-center gap-1 select-none">
                          <input
                            type="checkbox"
                            checked={tasks.isDone}
                            onChange={(event) => {
                              onToggleTask(
                                tasks.id,
                                event.currentTarget.checked
                              );
                            }}
                            className="peer size-5 shrink-0 cursor-pointer appearance-none rounded-sm border-2 border-[#FFA6B5] bg-white transition-colors checked:bg-[#FFA6B5]"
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

                          <span className="cursor-pointer text-[20px] font-bold text-[#FFA6B5] peer-checked:line-through">
                            {tasks.content}
                          </span>
                        </label>
                        {/* Delete and Edit Button */}
                        {isEditing && (
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setWillDelete(tasks);
                              }}
                              className="cursor-pointer rounded-[5px] border-4 border-[#FFA6B5] px-2 select-none"
                            >
                              <AiFillDelete className="text-[#FFA6B5]" />
                            </button>
                            <div
                              onClick={() => setSelectedTask(tasks)}
                              className="cursor-pointer rounded-[5px] border-4 border-[#FFA6B5] px-2 select-none"
                            >
                              <TbEditFilled className="text-[#FFA6B5]" />
                            </div>
                          </div>
                        )}
                      </div>
                      {willDelete && (
                        <div
                          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
                        >
                          <div>
                            <div className="flex flex-col items-center justify-center gap-4 rounded-[5px] bg-[#FFA6B5] p-4">
                              <h1 className="text-[20px] font-bold text-[#ffff]">
                                Are you sure you want to delete this task?
                              </h1>
                              <div className="flex gap-4">
                                <button
                                  onClick={() => {
                                    onDeleteTask(willDelete.id);
                                    setWillDelete(null);
                                  }}
                                  className="cursor-pointer rounded-[5px] border-4 border-[#ffff] bg-[#ffff] px-6 py-2 text-[20px] font-bold text-[#FFA6B5]"
                                >
                                  sure
                                </button>
                                <button
                                  onClick={() => setWillDelete(null)}
                                  className="cursor-pointer rounded-[5px] border-4 border-[#ffff] bg-[#ffff] px-6 py-2 text-[20px] font-bold text-[#FFA6B5]"
                                >
                                  cancel
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedTask?.id === tasks.id && (
                        <div
                          onClick={() => setSelectedTask(null)}
                          className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
                        >
                          {selectedTask && (
                            <TaskOverlay
                              key={selectedTask.id}
                              task={selectedTask}
                              onSave={(taskId, content) => {
                                onSave(taskId, content);
                                setSelectedTask(null);
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                {isEditing && (
                  <FaRegSquarePlus
                    onClick={() => setIsAddTask(true)}
                    className="m-0 flex cursor-pointer p-0 text-[24px] font-bold text-[#FFA6B5]"
                  />
                )}
                {isAddTask && (
                  <div
                    onClick={() => setIsAddTask(false)}
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
                  >
                    <AddTaskOverlay
                      key={day.tasks.length}
                      dayId={day.id}
                      error={addTaskError}
                      onAddTask={async (taskId, content) => {
                        const error = await onAddTask(taskId, content);

                        if (error) {
                          setAddTaskError(error);
                          return;
                        }
                        setAddTaskError(null);
                        setIsAddTask(false);
                      }}
                    />
                  </div>
                )}
              </div>
              {/* Button Edit */}
              <div className="flex gap-2 self-end">
                <button
                  onClick={() => {
                    setWillDeleteDay(day);
                  }}
                  className="cursor-pointer self-end rounded-[5px] border-4 border-[#ffff] bg-[#FFA6B5] px-6 py-2 text-[20px] font-bold text-[#ffff]"
                >
                  Delete
                </button>
                <button
                  onClick={() => {
                    if (isEditing) {
                    }
                    setIsEditing((prev) => !prev);
                  }}
                  className="cursor-pointer self-end rounded-[5px] border-4 border-[#ffff] bg-[#FFA6B5] px-6 py-2 text-[20px] font-bold text-[#ffff]"
                >
                  {isEditing ? "Save" : "Edit"}
                </button>
              </div>

              {willDeleteDay && (
                <div
                  className={`fixed inset-0 z-50 flex items-center justify-center bg-[#ffffff3d] backdrop-blur-xs`}
                >
                  <div>
                    <div className="flex flex-col items-center justify-center gap-4 rounded-[5px] bg-[#FFA6B5] p-4">
                      <h1 className="text-[20px] font-bold text-[#ffff]">
                        Are you sure you want to delete this task?
                      </h1>
                      <div className="flex gap-4">
                        <button
                          onClick={() => {
                            onDeleteDay(willDeleteDay?.id);
                            setWillDeleteDay(null);
                          }}
                          className="cursor-pointer rounded-[5px] border-4 border-[#ffff] bg-[#ffff] px-6 py-2 text-[20px] font-bold text-[#FFA6B5]"
                        >
                          sure
                        </button>
                        <button
                          onClick={() => setWillDeleteDay(null)}
                          className="cursor-pointer rounded-[5px] border-4 border-[#ffff] bg-[#ffff] px-6 py-2 text-[20px] font-bold text-[#FFA6B5]"
                        >
                          cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
