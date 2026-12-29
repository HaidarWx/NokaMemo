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
