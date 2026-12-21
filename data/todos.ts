export interface TodoTask {
  id: number;
  content: string;
  isDone: boolean;
}
export interface TodoDay {
  id: number;
  date: string;
  tasks: TodoTask[];
}
/* Data TodoList */
export const todoLists: TodoDay[] = [
  {
    id: 1,
    date: "Selasa, 20 Mei 2026",
    tasks: [
      {
        id: 1,
        content: "Belajar Bahasa Jepang",
        isDone: false,
      },
      {
        id: 2,
        content: "Lanjut Project NokaMemossss",
        isDone: false,
      },
    ],
  },
  {
    id: 2,
    date: "Selasa, 21 Mei 2026",
    tasks: [
      {
        id: 1,
        content: "On Bid Shoope",
        isDone: false,
      },
      {
        id: 2,
        content: "Lanjut Project NokaMemo [1]",
        isDone: false,
      },
    ],
  },
];
