import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../models/task.model';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.css',
})
export class TodoItemComponent {
  @Input({ required: true }) task!: Task;

  @Output() toggleComplete = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();

  onToggleComplete(): void {
    this.toggleComplete.emit();
  }

  onDelete(): void {
    this.delete.emit();
  }
}
