import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './models/task.model';
import { TodoItemComponent } from './todo-item/todo-item.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TodoItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  tasks: Task[] = [];
  newTaskTitle = '';

  addTask(): void {
    const title = this.newTaskTitle.trim();
    if (!title) {
      return;
    }
    this.tasks.push({ title, completed: false });
    this.newTaskTitle = '';
  }

  toggleComplete(task: Task): void {
    task.completed = !task.completed;
  }

  deleteTask(task: Task): void {
    this.tasks = this.tasks.filter((t) => t !== task);
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedCount(): number {
    return this.tasks.filter((t) => t.completed).length;
  }
}
