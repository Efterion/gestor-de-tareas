import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input({ required: true }) task!: Task;

  @Output() toggleStatus = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onToggleStatus(): void {
    this.toggleStatus.emit(this.task.id);
  }

  onDelete(): void {
    this.delete.emit(this.task.id);
  }
}
