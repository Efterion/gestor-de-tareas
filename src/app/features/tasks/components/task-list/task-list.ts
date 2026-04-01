import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Task } from '../../models/task.model';
import { TaskItem } from '../task-item/task-item';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  @Input({ required: true }) tasks: Task[] = [];

  @Output() toggleTaskStatus = new EventEmitter<string>();
  @Output() deleteTask = new EventEmitter<string>();

  onToggleTaskStatus(taskId: string): void {
    this.toggleTaskStatus.emit(taskId);
  }

  onDeleteTask(taskId: string): void {
    this.deleteTask.emit(taskId);
  }
}
