import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import {MatButton} from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule, MatButton, MatCheckboxModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatCardModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit {
  public tasks: Task[] = [];
  public newTask: Task = {
    title: '',
    deadline: '',
    completed: false,
    archived: false,
  };

  constructor(private tasksService: TasksService) {}

  public ngOnInit(): void {
    this.tasksService.index(false).subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (err: any) => {
        alert(err);
      },
    });
  }

  public addTask(): void {
    if (!this.newTask.title || !this.newTask.title.trim()) {
      return;
    }

    let formattedDeadline: string | undefined = undefined;
    if (this.newTask.deadline) {
      const date = new Date(this.newTask.deadline);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      formattedDeadline = `${year}-${month}-${day}`;
    }

    const taskToCreate: Task = {
      title: this.newTask.title.trim(),
      deadline: formattedDeadline,
      completed: false,
      archived: false,
    };

    this.tasksService.post(taskToCreate).subscribe({
      next: () => {
        this.newTask = {
          title: '',
          deadline: '',
          completed: false,
          archived: false,
        };
        this.ngOnInit();
      },
      error: (err: any) => {
        alert(err);
      },
    });
  }

  public handleChange(task: Task): void {
    this.tasksService.put(task).subscribe({
      error: (err: any) => {
        alert(err);
        this.ngOnInit();
      },
    });
  }

  public canAddTask(): boolean {
    return Boolean(this.newTask.title && this.newTask.title.trim().length > 0);
  }

  public canArchiveCompleted(): boolean {
    return this.tasks.some((task) => Boolean(task.completed));
  }

  public archiveCompleted(): void {
    const observables: Observable<any>[] = [];

    for (const task of this.tasks) {
      if (!task.completed) {
        continue;
      }

      task.archived = true;
      observables.push(this.tasksService.put(task));
    }

    if (observables.length === 0) {
      return;
    }

    forkJoin(observables).subscribe(() => {
      this.ngOnInit();
    });
  }
}
