import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { forkJoin, Observable } from 'rxjs';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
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

    const taskToCreate: Task = {
      title: this.newTask.title.trim(),
      deadline: this.newTask.deadline || undefined,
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
