import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tasks } from './tasks';
import { Task } from './task';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet, MatButtonModule, MatToolbarModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  tasks: Task[] = [];
  archivedTasks: Task[] = [];

  constructor(private tasksService: Tasks) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.tasksService.index(false).subscribe({
      next: (data) => (this.tasks = data),
      error: (err) => console.error('Błąd pobierania aktywnych zadań:', err),
    });

    this.tasksService.index(true).subscribe({
      next: (data) => (this.archivedTasks = data),
      error: (err) => console.error('Błąd pobierania zarchiwizowanych zadań:', err),
    });
  }

  addTask(): void {
    const newTask: Task = {
      title: 'Nowe zadanie z Angulara',
      deadline: '2030-01-01',
      completed: false,
      archived: false,
    };

    this.tasksService.post(newTask).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Błąd dodawania zadania:', err),
    });
  }

  toggleCompleted(task: Task): void {
    const updatedTask: Task = {
      ...task,
      completed: !task.completed,
    };

    this.tasksService.put(updatedTask).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Błąd aktualizacji completed:', err),
    });
  }

  archiveTask(task: Task): void {
    const updatedTask: Task = {
      ...task,
      archived: true,
    };

    this.tasksService.put(updatedTask).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Błąd archiwizacji zadania:', err),
    });
  }

  removeTask(task: Task): void {
    this.tasksService.delete(task).subscribe({
      next: () => this.loadTasks(),
      error: (err) => console.error('Błąd usuwania zadania:', err),
    });
  }
}
