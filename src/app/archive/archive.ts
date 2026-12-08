import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';

@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  public tasks: Task[] = [];

  constructor(private tasksService: TasksService) {}

  public ngOnInit(): void {
    this.tasksService.index(true).subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (err: any) => {
        alert(err);
      },
    });
  }

  public delete(task: Task): void {
    this.tasksService.delete(task).subscribe({
      next: () => {
        this.ngOnInit();
      },
      error: (err: any) => {
        alert(err);
        this.ngOnInit();
      },
    });
  }
}
