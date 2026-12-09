import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { Tasks as TasksService } from '../tasks';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-archive',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    FormsModule,
    MatCardModule,
    MatCheckboxModule,
    MatButtonModule,
  ],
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

  public handleChange(task: Task): void {
    this.tasksService.put(task).subscribe({
      error: (err: any) => {
        alert(err);
        this.ngOnInit();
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
