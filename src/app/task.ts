export interface Task {
  id?: number | string;
  title?: string;
  deadline?: string | Date;
  completed?: boolean;
  archived?: boolean;
}
